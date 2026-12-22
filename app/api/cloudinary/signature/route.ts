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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  if (
    typeof body !== "object"
    || body === null
    || !("category" in body)
    || typeof body.category !== "string"
  ) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const category = body.category;
  if (!standaloneFolders.has(category) && !isSportsAlbumId(category)) {
    return NextResponse.json({ error: "Invalid photo album" }, { status: 400 });
  }
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json({ error: "Upload is unavailable" }, { status: 503 });
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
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
    apiSecret,
  );

  return NextResponse.json({
    timestamp,
    folder,
    signature,
    cloudName,
    apiKey,
  });
}
