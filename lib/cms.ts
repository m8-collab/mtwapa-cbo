import { news as fallbackNews, gallery as fallbackGallery } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export type CmsNews = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  body: string[];
  image_url?: string | null;
  published?: boolean;
};

export type CmsGallery = {
  id?: string;
  src: string;
  alt: string;
  caption: string;
  cloudinary_public_id?: string | null;
};

export async function getPublishedNews(): Promise<CmsNews[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return fallbackNews;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news_posts")
    .select("id,slug,title,excerpt,date,body,image_url,published")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error || !data?.length) return fallbackNews;
  return data;
}

export async function getPublishedNewsPost(slug: string): Promise<CmsNews | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return fallbackNews.find((item) => item.slug === slug) ?? null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news_posts")
    .select("id,slug,title,excerpt,date,body,image_url,published")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) return fallbackNews.find((item) => item.slug === slug) ?? null;
  return data ?? fallbackNews.find((item) => item.slug === slug) ?? null;
}

export async function getGalleryPhotos(): Promise<CmsGallery[]> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return fallbackGallery;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("gallery_photos")
    .select("id,src,alt,caption,cloudinary_public_id")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data?.length) return fallbackGallery;
  return data;
}
