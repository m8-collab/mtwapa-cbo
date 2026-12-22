"use server";

import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import { requireAdmin } from "@/lib/admin-auth";
import { programs } from "@/lib/site";
import {
  isCloudinaryUrl,
  isSafeCloudinaryPublicId,
  isValidHttpUrl,
  isValidUuid,
  sanitizeText,
} from "@/lib/security";

type ProgramMediaInput = {
  category: string;
  mediaType: "photo" | "video_link";
  title: string;
  src: string;
  publicId: string;
  linkUrl: string;
  linkLabel: string;
};

const categories = new Set(programs.map((program) => program.slug));

export async function saveProgramMedia(input: ProgramMediaInput) {
  if (!input || typeof input !== "object") throw new Error("Invalid media item.");
  const title = sanitizeText(input.title, 160);
  if (typeof input.category !== "string" || !categories.has(input.category)) {
    throw new Error("Invalid What We Do category.");
  }
  if (!title) throw new Error("Enter a title or caption.");

  if (input.mediaType === "photo") {
    if (!isCloudinaryUrl(input.src) || !isSafeCloudinaryPublicId(input.publicId)) {
      throw new Error("A valid Cloudinary photo is required.");
    }
  } else if (input.mediaType === "video_link") {
    if (!isValidHttpUrl(input.linkUrl)) {
      throw new Error("Enter a valid YouTube or social media URL.");
    }
  } else {
    throw new Error("Invalid media type.");
  }

  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("program_media").insert({
    category: input.category,
    media_type: input.mediaType,
    title,
    src: input.mediaType === "photo" ? input.src : null,
    alt: title,
    cloudinary_public_id: input.mediaType === "photo" ? input.publicId : null,
    link_url: input.mediaType === "video_link" ? sanitizeText(input.linkUrl, 2000) : null,
    link_label: input.mediaType === "video_link" ? (sanitizeText(input.linkLabel, 80) || "View video") : null,
  });
  if (error) throw new Error(error.message);
  revalidatePath(`/programs/${input.category}`);
}

export async function deleteProgramMedia(id: string) {
  if (!isValidUuid(id)) throw new Error("Missing media item.");
  const { supabase } = await requireAdmin();
  const { data: item, error: lookupError } = await supabase
    .from("program_media")
    .select("category,cloudinary_public_id")
    .eq("id", id)
    .maybeSingle();
  if (lookupError) throw new Error(lookupError.message);
  if (!item) throw new Error("Media item not found.");

  if (item.cloudinary_public_id) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    const result = await cloudinary.uploader.destroy(item.cloudinary_public_id);
    if (result.result !== "ok" && result.result !== "not found") {
      throw new Error("The photo could not be removed from Cloudinary.");
    }
  }

  const { error } = await supabase.from("program_media").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/programs/${item.category}`);
}
