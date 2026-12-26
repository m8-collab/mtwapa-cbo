"use server";

import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isCloudinaryUrl,
  isSafeCloudinaryPublicId,
  isValidHttpUrl,
  isValidUuid,
  sanitizeText,
} from "@/lib/security";

type FilmAndArtsInput = {
  src?: string | null;
  publicId?: string | null;
  caption: string;
  linkUrl?: string | null;
  linkLabel: string;
};

export async function saveFilmAndArtsItem(input: FilmAndArtsInput) {
  if (!input || typeof input !== "object") throw new Error("Invalid Film and Arts item.");
  const caption = sanitizeText(input.caption, 160);
  const linkUrl = sanitizeText(input.linkUrl || "", 2000);
  const linkLabel = sanitizeText(input.linkLabel, 80);
  const hasImage = Boolean(input.src || input.publicId);
  if (hasImage && (!input.src || !input.publicId || !isCloudinaryUrl(input.src) || !isSafeCloudinaryPublicId(input.publicId))) {
    throw new Error("A valid Cloudinary image is required.");
  }
  if (!caption || (!hasImage && !linkUrl)) {
    throw new Error("Add a photo or a YouTube or social media URL.");
  }
  if (linkUrl && !isValidHttpUrl(linkUrl)) {
    throw new Error("Enter a valid YouTube or social media URL.");
  }

  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("film_art_items").insert({
    src: input.src || null,
    alt: caption,
    caption,
    link_url: linkUrl || null,
    link_label: linkLabel || "View content",
    cloudinary_public_id: input.publicId || null,
  });
  if (error) throw new Error(error.message);
  revalidatePath("/programs/film-and-arts");
}

export async function deleteFilmAndArtsItem(id: string) {
  if (!isValidUuid(id)) throw new Error("Missing Film and Arts item.");
  const { supabase } = await requireAdmin();
  const { data: item, error: lookupError } = await supabase
    .from("film_art_items")
    .select("cloudinary_public_id")
    .eq("id", id)
    .maybeSingle();
  if (lookupError) throw new Error(lookupError.message);
  if (!item) throw new Error("Film and Arts item not found.");

  if (item.cloudinary_public_id) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    const result = await cloudinary.uploader.destroy(item.cloudinary_public_id);
    if (result.result !== "ok" && result.result !== "not found") {
      throw new Error("The image could not be removed from Cloudinary.");
    }
  }

  const { error } = await supabase.from("film_art_items").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/programs/film-and-arts");
}
