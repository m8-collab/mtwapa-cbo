import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { createClient } from "@/lib/supabase/server";
import { sportsAlbumIdFromPublicId } from "@/lib/sports";

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, authorized: false };
  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  return { supabase, authorized: Boolean(profile) };
}

export async function GET() {
  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { data, error } = await supabase
    .from("gallery_photos")
    .select("id,src,alt,caption,cloudinary_public_id")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json((data ?? []).map((photo) => ({
    ...photo,
    category: sportsAlbumIdFromPublicId(photo.cloudinary_public_id) ?? "community",
  })));
}

export async function POST(request: Request) {
  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json();
  if (!body.src || !body.caption) return NextResponse.json({ error: "Missing photo details" }, { status: 400 });

  const { error } = await supabase.from("gallery_photos").insert({
    src: body.src,
    alt: body.alt || body.caption,
    caption: body.caption,
    cloudinary_public_id: body.publicId || null,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: "Missing photo id" }, { status: 400 });

  if (body.publicId) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    await cloudinary.uploader.destroy(body.publicId);
  }

  const { error } = await supabase.from("gallery_photos").delete().eq("id", body.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
