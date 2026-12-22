"use server";

import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import { requireAdmin } from "@/lib/admin-auth";
import {
  isCloudinaryUrl,
  isSafeCloudinaryPublicId,
  isValidUuid,
  sanitizeText,
} from "@/lib/security";

type NewsInput = {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  body: string[];
  imageUrl: string;
  imagePublicId: string;
  published: boolean;
};

export async function saveNews(input: NewsInput) {
  if (!input || typeof input !== "object") throw new Error("Invalid news post.");
  if (!Array.isArray(input.body)) throw new Error("Invalid news paragraphs.");
  if (typeof input.published !== "boolean") throw new Error("Invalid publish status.");
  const title = sanitizeText(input.title, 160);
  const slug = sanitizeText(input.slug, 160);
  const excerpt = sanitizeText(input.excerpt, 500);
  const date = sanitizeText(input.date, 80);
  const body = input.body.map((paragraph) => sanitizeText(paragraph, 5000)).filter(Boolean);
  if (!title || !slug || !excerpt || !date || !body.length) {
    throw new Error("Please complete all required news fields.");
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("The slug can only contain lowercase letters, numbers and hyphens.");
  }
  if (!isCloudinaryUrl(input.imageUrl) || !isSafeCloudinaryPublicId(input.imagePublicId)) {
    throw new Error("A valid Cloudinary image is required.");
  }

  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("news_posts").insert({
    title,
    slug,
    excerpt,
    date,
    body,
    image_url: input.imageUrl,
    image_public_id: input.imagePublicId,
    published: input.published,
    published_at: input.published ? new Date().toISOString() : null,
  });
  if (error) throw new Error(error.message);

  revalidatePath("/news");
  revalidatePath(`/news/${slug}`);
}

export async function deleteNews(id: string) {
  if (!isValidUuid(id)) throw new Error("Missing news post.");
  const { supabase } = await requireAdmin();
  const { data: post, error: lookupError } = await supabase
    .from("news_posts")
    .select("slug,image_public_id")
    .eq("id", id)
    .maybeSingle();
  if (lookupError) throw new Error(lookupError.message);
  if (!post) throw new Error("News post not found.");

  if (post.image_public_id) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    const result = await cloudinary.uploader.destroy(post.image_public_id);
    if (result.result !== "ok" && result.result !== "not found") {
      throw new Error("The news image could not be removed from Cloudinary.");
    }
  }

  const { error } = await supabase.from("news_posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/news");
  revalidatePath(`/news/${post.slug}`);
}
