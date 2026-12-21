"use server";

import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import { createClient } from "@/lib/supabase/server";

type FilmAndArtsInput = {
  src: string;
  publicId: string;
  caption: string;
  linkUrl: string;
  linkLabel: string;
};

function validHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function saveFilmAndArtsItem(input: FilmAndArtsInput) {
  const caption = input.caption.trim();
  const linkUrl = input.linkUrl.trim();
  const linkLabel = input.linkLabel.trim();
  if (!validHttpUrl(input.src) || !input.publicId.trim()) {
    throw new Error("A valid Cloudinary image is required.");
  }
  if (!caption || !validHttpUrl(linkUrl)) {
    throw new Error("Enter a caption and a valid YouTube or social media URL.");
  }

  const supabase = await createClient();
  const { error } = await supabase.from("film_art_items").insert({
    src: input.src,
    alt: caption,
    caption,
    link_url: linkUrl,
    link_label: linkLabel || "View content",
    cloudinary_public_id: input.publicId,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/programs/film-and-arts");
}

export async function deleteFilmAndArtsItem(id: string) {
  if (!id) throw new Error("Missing Film and Arts item.");
  const supabase = await createClient();
  const { data: item, error: lookupError } = await supabase
    .from("film_art_items")
    .select("cloudinary_public_id")
    .eq("id", id)
    .maybeSingle();
  if (lookupError) throw new Error(lookupError.message);
  if (!item) throw new Error("Film and Arts item not found.");

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  const result = await cloudinary.uploader.destroy(item.cloudinary_public_id);
  if (result.result !== "ok" && result.result !== "not found") {
    throw new Error("The image could not be removed from Cloudinary.");
  }

  const { error } = await supabase.from("film_art_items").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/programs/film-and-arts");
}
