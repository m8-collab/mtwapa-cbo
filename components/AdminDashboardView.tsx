import Link from "next/link";
import { Newspaper, Images, Clapperboard, Layers, TrendingUp, ArrowRight, CircleCheck, TriangleAlert, FilePlus2, ImagePlus, Film, LayoutGrid, Database, Clock } from "lucide-react";

export type Kind = "news" | "gallery-photo" | "gallery-video" | "film" | "program";
export type Activity = { id: string; title: string; kind: Kind; href: string; createdAt: string };
type Counts = { news: number; gallery: number; film: number; program: number };

const kinds = {
  news: { label: "News", icon: Newspaper, tone: "sky" },
  "gallery-photo": { label: "Gallery photo", icon: Images, tone: "amber" },
  "gallery-video": { label: "Gallery video", icon: Images, tone: "amber" },
  film: { label: "Film and Arts", icon: Clapperboard, tone: "navy" },
  program: { label: "What We Do", icon: Layers, tone: "ice" },
} as const;

const cards = [
  { id: "news", label: "News posts", icon: Newspaper, tone: "sky", href: "/admin/news", cta: "Manage news" },
  { id: "gallery", label: "Gallery media", icon: Images, tone: "amber", href: "/admin/gallery", cta: "Manage gallery" },
  { id: "film", label: "Film and Arts", icon: Clapperboard, tone: "navy", href: "/admin/film-and-arts", cta: "Manage stories" },
  { id: "program", label: "What We Do media", icon: Layers, tone: "ice", href: "/admin/program-media", cta: "Manage media" },
] as const;

const actions = [
  { href: "/admin/news", icon: FilePlus2, title: "Create a news post", text: "Add a photo and publish an update." },
  { href: "/admin/gallery", icon: ImagePlus, title: "Upload gallery media", text: "Add photos or videos to an album." },
  { href: "/admin/film-and-arts", icon: Film, title: "Add a Film and Arts story", text: "Pair a photo with a social media link." },
  { href: "/admin/program-media", icon: LayoutGrid, title: "Add What We Do media", text: "Photos or video links for every area." },
];

function timeAgo(iso: string, now: number) {
  const m = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"} ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? "" : "s"} ago`;
  const d = Math.round(h / 24);
  return d < 30 ? `${d} day${d === 1 ? "" : "s"} ago` : new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(new Date(iso));
}

export default function DashboardView({ greeting, dateLabel, counts, month, activity, hasError, checkedAt, now }: {
  greeting: string; dateLabel: string; counts: Counts; month: Counts; activity: Activity[]; hasError: boolean; checkedAt: string; now: number;
}) {
  return (
    <section className="adm-dash">
      <div className="adm-heading">
        <div>
          <p className="adm-eyebrow">{dateLabel}</p>
          <h1>{greeting}</h1>
          <p>Here is what is happening on your website today.</p>
        </div>
        <span className={`adm-pill${hasError ? " is-warn" : ""}`}>
          {hasError ? <TriangleAlert size={18} aria-hidden="true" /> : <CircleCheck size={18} aria-hidden="true" />}
          {hasError ? "Database needs attention" : "Live and in sync"}
        </span>
      </div>

      <div className="adm-stats">
        {cards.map(({ id, label, icon: Icon, tone, href, cta }) => {
          const added = month[id];
          return (
            <article key={id} className="adm-stat">
              <div className="adm-stat-top"><span className={`adm-chip tone-${tone}`}><Icon size={22} aria-hidden="true" /></span><p>{label}</p></div>
              <strong className="adm-number">{counts[id].toLocaleString("en-GB")}</strong>
              <p className="adm-trend">{added > 0 ? <><TrendingUp size={17} aria-hidden="true" /> {added} added in the last 30 days</> : "Nothing new in the last 30 days"}</p>
              <Link href={href} className="adm-link">{cta} <ArrowRight size={17} aria-hidden="true" /></Link>
            </article>
          );
        })}
      </div>

      <div className="adm-cols">
        <section className="adm-card">
          <h2>What would you like to do?</h2>
          <div className="adm-actions">
            {actions.map(({ href, icon: Icon, title, text }) => (
              <Link key={href} href={href} className="adm-action">
                <span className="adm-chip tone-soft"><Icon size={21} aria-hidden="true" /></span>
                <strong>{title}</strong>
                <span>{text}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="adm-card">
          <h2>Recent activity</h2>
          {activity.length ? (
            <ul className="adm-activity">
              {activity.map((item) => {
                const k = kinds[item.kind];
                return (
                  <li key={`${item.kind}-${item.id}`}>
                    <Link href={item.href}>
                      <span className={`adm-chip small tone-${k.tone}`}><k.icon size={18} aria-hidden="true" /></span>
                      <span className="adm-activity-copy"><strong>{item.title}</strong><small>{k.label} · {timeAgo(item.createdAt, now)}</small></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="adm-empty">Nothing has been added yet. Your first post or photo will show up here.</p>
          )}
          <div className="adm-status">
            <p><Database size={18} aria-hidden="true" /> Database: {hasError ? "needs attention" : "connected"}</p>
            <p><Clock size={18} aria-hidden="true" /> Last checked {checkedAt}</p>
          </div>
        </section>
      </div>
    </section>
  );
}
