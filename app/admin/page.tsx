import { createClient } from "@/lib/supabase/server";
import DashboardView, { type Activity } from "@/components/AdminDashboardView";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const now = Date.now();
  const since = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString();
  const count = () => ({ count: "exact" as const, head: true });

  const [news, photos, videos, film, program, mNews, mPhotos, mVideos, mFilm, mProgram, lNews, lPhotos, lVideos, lFilm, lProgram] = await Promise.all([
    supabase.from("news_posts").select("*", count()),
    supabase.from("gallery_photos").select("*", count()),
    supabase.from("gallery_videos").select("*", count()),
    supabase.from("film_art_items").select("*", count()),
    supabase.from("program_media").select("*", count()),
    supabase.from("news_posts").select("*", count()).gte("created_at", since),
    supabase.from("gallery_photos").select("*", count()).gte("created_at", since),
    supabase.from("gallery_videos").select("*", count()).gte("created_at", since),
    supabase.from("film_art_items").select("*", count()).gte("created_at", since),
    supabase.from("program_media").select("*", count()).gte("created_at", since),
    supabase.from("news_posts").select("id,title,created_at").order("created_at", { ascending: false }).limit(3),
    supabase.from("gallery_photos").select("id,caption,created_at").order("created_at", { ascending: false }).limit(3),
    supabase.from("gallery_videos").select("id,caption,created_at").order("created_at", { ascending: false }).limit(3),
    supabase.from("film_art_items").select("id,caption,created_at").order("created_at", { ascending: false }).limit(3),
    supabase.from("program_media").select("id,title,created_at").order("created_at", { ascending: false }).limit(3),
  ]);

  const hasError = [news, photos, videos, film, program, mNews, mPhotos, mVideos, mFilm, mProgram, lNews, lPhotos, lVideos, lFilm, lProgram].some((r) => r.error);

  const activity: Activity[] = [
    ...(lNews.data ?? []).map((i) => ({ id: i.id, title: i.title, kind: "news" as const, href: "/admin/news", createdAt: i.created_at })),
    ...(lPhotos.data ?? []).map((i) => ({ id: i.id, title: i.caption, kind: "gallery-photo" as const, href: "/admin/gallery", createdAt: i.created_at })),
    ...(lVideos.data ?? []).map((i) => ({ id: i.id, title: i.caption, kind: "gallery-video" as const, href: "/admin/gallery", createdAt: i.created_at })),
    ...(lFilm.data ?? []).map((i) => ({ id: i.id, title: i.caption, kind: "film" as const, href: "/admin/film-and-arts", createdAt: i.created_at })),
    ...(lProgram.data ?? []).map((i) => ({ id: i.id, title: i.title, kind: "program" as const, href: "/admin/program-media", createdAt: i.created_at })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);

  const tz = "Africa/Nairobi";
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: tz }).format(now)) % 24;
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <DashboardView
      greeting={greeting}
      dateLabel={new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: tz }).format(now)}
      counts={{ news: news.count ?? 0, gallery: (photos.count ?? 0) + (videos.count ?? 0), film: film.count ?? 0, program: program.count ?? 0 }}
      month={{ news: mNews.count ?? 0, gallery: (mPhotos.count ?? 0) + (mVideos.count ?? 0), film: mFilm.count ?? 0, program: mProgram.count ?? 0 }}
      activity={activity}
      hasError={hasError}
      checkedAt={new Intl.DateTimeFormat("en-GB", { timeStyle: "short", timeZone: tz }).format(now)}
      now={now}
    />
  );
}
