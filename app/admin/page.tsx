import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const [news, photos, videos, filmAndArts, programMedia] = await Promise.all([
    supabase.from("news_posts").select("*", { count: "exact", head: true }),
    supabase.from("gallery_photos").select("*", { count: "exact", head: true }),
    supabase.from("gallery_videos").select("*", { count: "exact", head: true }),
    supabase.from("film_art_items").select("*", { count: "exact", head: true }),
    supabase.from("program_media").select("*", { count: "exact", head: true }),
  ]);

  const counts = {
    news: news.count ?? 0,
    gallery: (photos.count ?? 0) + (videos.count ?? 0),
    filmAndArts: filmAndArts.count ?? 0,
    programMedia: programMedia.count ?? 0,
  };

  return (
    <section className="admin-dashboard">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">Website overview</p>
          <h1>Dashboard</h1>
          <p>Manage the website content and community media from one place.</p>
        </div>
        <span className="admin-status-pill"><span aria-hidden="true">●</span> Admin online</span>
      </div>

      <div className="admin-dashboard-grid">
        <article className="admin-stat-card admin-stat-news">
          <span className="admin-stat-icon" aria-hidden="true">◫</span>
          <div><p>News posts</p><strong>{counts.news}</strong></div>
          <Link href="/admin/news">Manage news →</Link>
        </article>
        <article className="admin-stat-card admin-stat-gallery">
          <span className="admin-stat-icon" aria-hidden="true">▧</span>
          <div><p>Gallery media</p><strong>{counts.gallery}</strong></div>
          <Link href="/admin/gallery">Manage gallery →</Link>
        </article>
        <article className="admin-stat-card admin-stat-arts">
          <span className="admin-stat-icon" aria-hidden="true">▷</span>
          <div><p>Film and Arts</p><strong>{counts.filmAndArts}</strong></div>
          <Link href="/admin/film-and-arts">Manage stories →</Link>
        </article>
        <article className="admin-stat-card admin-stat-program">
          <span className="admin-stat-icon" aria-hidden="true">◇</span>
          <div><p>What We Do media</p><strong>{counts.programMedia}</strong></div>
          <Link href="/admin/program-media">Manage media →</Link>
        </article>
      </div>

      <div className="admin-dashboard-panels">
        <section className="admin-panel admin-quick-actions">
          <div className="admin-panel-heading">
            <div><p className="admin-eyebrow">Quick actions</p><h2>What would you like to do?</h2></div>
          </div>
          <div className="admin-action-grid">
            <Link href="/admin/news" className="admin-action-card">
              <span aria-hidden="true">＋</span>
              <strong>Create news post</strong>
              <p>Upload an image and publish an update.</p>
            </Link>
            <Link href="/admin/gallery" className="admin-action-card">
              <span aria-hidden="true">＋</span>
              <strong>Upload gallery media</strong>
              <p>Add photos or videos to a sports album.</p>
            </Link>
            <Link href="/admin/film-and-arts" className="admin-action-card">
              <span aria-hidden="true">＋</span>
              <strong>Add Film and Arts story</strong>
              <p>Pair a photo with a social media link.</p>
            </Link>
            <Link href="/admin/program-media" className="admin-action-card">
              <span aria-hidden="true">＋</span>
              <strong>Add What We Do media</strong>
              <p>Upload photos or add video links to every category.</p>
            </Link>
          </div>
        </section>

        <section className="admin-panel admin-content-summary">
          <p className="admin-eyebrow">Content summary</p>
          <h2>Website content</h2>
          <div className="admin-summary-row"><span>News</span><strong>{counts.news}</strong></div>
          <div className="admin-summary-row"><span>Gallery media</span><strong>{counts.gallery}</strong></div>
          <div className="admin-summary-row"><span>Film and Arts</span><strong>{counts.filmAndArts}</strong></div>
          <div className="admin-summary-row"><span>What We Do media</span><strong>{counts.programMedia}</strong></div>
          <Link href="/" className="btn ghost">View website</Link>
        </section>
      </div>
    </section>
  );
}
