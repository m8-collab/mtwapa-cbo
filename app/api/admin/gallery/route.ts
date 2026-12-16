import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { createClient } from "@/lib/supabase/server";
import { isSportsAlbumId, sportsAlbumIdFromPublicId } from "@/lib/sports";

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
  const [{ data: photos, error: photosError }, { data: videos, error: videosError }] = await Promise.all([
    supabase
    .from("gallery_photos")
    .select("id,src,alt,caption,cloudinary_public_id")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false }),
    supabase
      .from("gallery_videos")
      .select("id,src,alt,caption,storage_path,category")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
  ]);
  if (photosError) return NextResponse.json({ error: photosError.message }, { status: 400 });
  if (videosError) return NextResponse.json({ error: videosError.message }, { status: 400 });
  return NextResponse.json({
    photos: (photos ?? []).map((photo) => ({
      ...photo,
      category: sportsAlbumIdFromPublicId(photo.cloudinary_public_id) ?? "community",
    })),
    videos: videos ?? [],
  });
}

export async function POST(request: Request) {
  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json();

  if (typeof body.caption !== "string" || !body.caption.trim()) {
    return NextResponse.json({ error: "A caption is required" }, { status: 400 });
  }
  const category = typeof body.category === "string" ? body.category : "community";
  if (category !== "community" && !isSportsAlbumId(category)) {
    return NextResponse.json({ error: "Invalid gallery album" }, { status: 400 });
  }

  if (body.mediaType === "video") {
    if (typeof body.storagePath !== "string" || !/^[-\w.]+\/[-\w.]+$/.test(body.storagePath)) {
      return NextResponse.json({ error: "Invalid video storage path" }, { status: 400 });
    }
    const src = supabase.storage.from("gallery-videos").getPublicUrl(body.storagePath).data.publicUrl;
    const { error } = await supabase.from("gallery_videos").insert({
      src,
      storage_path: body.storagePath,
      alt: typeof body.alt === "string" && body.alt.trim() ? body.alt.trim() : body.caption.trim(),
      caption: body.caption.trim(),
      category,
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true });
  }

  if (body.mediaType !== "image" || typeof body.src !== "string" || !body.src || !body.publicId) {
    return NextResponse.json({ error: "Missing image details" }, { status: 400 });
  }
  const { error } = await supabase.from("gallery_photos").insert({
    src: body.src,
    alt: typeof body.alt === "string" && body.alt.trim() ? body.alt.trim() : body.caption.trim(),
    caption: body.caption.trim(),
    cloudinary_public_id: body.publicId,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { supabase, authorized } = await requireAdmin();
  if (!authorized) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json();
  if (!body.id) return NextResponse.json({ error: "Missing photo id" }, { status: 400 });

  if (body.mediaType === "video") {
    const { data: video, error: lookupError } = await supabase
      .from("gallery_videos")
      .select("storage_path")
      .eq("id", body.id)
      .maybeSingle();
    if (lookupError) return NextResponse.json({ error: lookupError.message }, { status: 400 });
    if (!video) return NextResponse.json({ error: "Video not found" }, { status: 404 });

    const { error: storageError } = await supabase.storage
      .from("gallery-videos")
      .remove([video.storage_path]);
    if (storageError) return NextResponse.json({ error: storageError.message }, { status: 400 });

    const { error } = await supabase.from("gallery_videos").delete().eq("id", body.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true });
  }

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
