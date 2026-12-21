"use server";

import { revalidatePath } from "next/cache";
import { v2 as cloudinary } from "cloudinary";
import { createClient } from "@/lib/supabase/server";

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

function validHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function saveNews(input: NewsInput) {
  const title = input.title.trim();
  const slug = input.slug.trim();
  const excerpt = input.excerpt.trim();
  const date = input.date.trim();
  const body = input.body.map((paragraph) => paragraph.trim()).filter(Boolean);
  if (!title || !slug || !excerpt || !date || !body.length) {
    throw new Error("Please complete all required news fields.");
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("The slug can only contain lowercase letters, numbers and hyphens.");
  }
  if (!validHttpUrl(input.imageUrl) || !input.imagePublicId.trim()) {
    throw new Error("A valid Cloudinary image is required.");
  }

  const supabase = await createClient();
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
  if (!id) throw new Error("Missing news post.");
  const supabase = await createClient();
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
