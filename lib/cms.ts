import { news as fallbackNews, gallery as fallbackGallery } from "@/lib/site";
import { sportsAlbumIdFromPublicId } from "@/lib/sports";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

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
  category?: string;
  cloudinary_public_id?: string | null;
};

export type CmsGalleryVideo = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  storage_path: string;
};

export type CmsFilmAndArtsItem = {
  id: string;
  src: string | null;
  alt: string;
  caption: string;
  link_url: string | null;
  link_label: string;
};

export type CmsProgramMedia = {
  id: string;
  category: string;
  media_type: "photo" | "video_link";
  title: string;
  src: string | null;
  alt: string;
  link_url: string | null;
  link_label: string | null;
};

function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createSupabaseClient(url, key, { auth: { persistSession: false } });
}

export async function getPublishedNews(): Promise<CmsNews[]> {
  const supabase = createPublicClient();
  if (!supabase) return fallbackNews;

  const { data, error } = await supabase
    .from("news_posts")
    .select("id,slug,title,excerpt,date,body,image_url,published")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) throw new Error(`Could not load news: ${error.message}`);
  const posts = data ?? [];
  const currentSlugs = new Set(posts.map((post) => post.slug));
  return [...posts, ...fallbackNews.filter((post) => !currentSlugs.has(post.slug))];
}

export async function getPublishedNewsPost(slug: string): Promise<CmsNews | null> {
  const supabase = createPublicClient();
  if (!supabase) {
    return fallbackNews.find((item) => item.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("news_posts")
    .select("id,slug,title,excerpt,date,body,image_url,published")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) throw new Error(`Could not load news post: ${error.message}`);
  return data ?? fallbackNews.find((item) => item.slug === slug) ?? null;
}

export async function getGalleryPhotos(): Promise<CmsGallery[]> {
  const supabase = createPublicClient();
  if (!supabase) return fallbackGallery;

  const { data, error } = await supabase
    .from("gallery_photos")
    .select("id,src,alt,caption,cloudinary_public_id")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Could not load gallery: ${error.message}`);
  return [
    ...fallbackGallery,
    ...(data ?? []).map((photo) => ({
      ...photo,
      category: sportsAlbumIdFromPublicId(photo.cloudinary_public_id) ?? "community",
    })),
  ];
}

export async function getGalleryVideos(): Promise<CmsGalleryVideo[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("gallery_videos")
    .select("id,src,alt,caption,category,storage_path")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Could not load gallery videos: ${error.message}`);
  return data ?? [];
}

export async function getFilmAndArtsItems(): Promise<CmsFilmAndArtsItem[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("film_art_items")
    .select("id,src,alt,caption,link_url,link_label")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    if (error.code === "PGRST205" || error.code === "42501") {
      console.warn("Film and Arts table is not available or lacks public read access.");
      return [];
    }
    throw new Error(`Could not load Film and Arts items: ${error.message}`);
  }
  return data ?? [];
}

export async function getProgramMedia(category: string): Promise<CmsProgramMedia[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("program_media")
    .select("id,category,media_type,title,src,alt,link_url,link_label")
    .eq("category", category)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    if (error.code === "PGRST205" || error.code === "42501") {
      console.warn("Program media table is not available or lacks public read access.");
      return [];
    }
    throw new Error(`Could not load What We Do media: ${error.message}`);
  }
  return data ?? [];
}
