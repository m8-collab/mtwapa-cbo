import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { createClient } from "@/lib/supabase/server";
import { isSportsAlbumId } from "@/lib/sports";

const standaloneFolders = new Set(["community", "news", "film-and-arts", "program-media"]);

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json();
  const category = typeof body.category === "string" ? body.category : "community";
  if (!standaloneFolders.has(category) && !isSportsAlbumId(category)) {
    return NextResponse.json({ error: "Invalid photo album" }, { status: 400 });
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  const timestamp = Math.round(Date.now() / 1000);
  const folder = category === "community"
    ? "mtwapa-cbo/gallery"
    : category === "news"
      ? "mtwapa-cbo/news"
      : category === "film-and-arts"
        ? "mtwapa-cbo/gallery/film-and-arts"
        : category === "program-media"
          ? "mtwapa-cbo/program-media"
          : `mtwapa-cbo/gallery/sports/${category}`;
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUDINARY_API_SECRET!,
  );

  return NextResponse.json({
    timestamp,
    folder,
    signature,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
  });
}
