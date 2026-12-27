import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteUrl, programs, editions, fields, sponsorship, site, waLink } from "@/lib/site";
import { getFilmAndArtsItems, getProgramMedia } from "@/lib/cms";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import Icon from "@/components/Icon";
import SportsCategoryRail from "@/components/SportsCategoryRail";

export const dynamicParams = false;
export function generateStaticParams() { return programs.map((p) => ({ slug: p.slug })); }
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  return { title: p ? `${p.title} in Mtwapa` : "Program", description: p ? `${p.short} ${site.name} serves Mtwapa and Kilifi County.` : undefined };
}

export default async function Program({ params }: Props) {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  if (!p) notFound();
  const filmAndArtsItems = p.slug === "film-and-arts" ? await getFilmAndArtsItems() : [];
  const programMedia = await getProgramMedia(p.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Service", name: p.title, description: p.short, areaServed: { "@type": "AdministrativeArea", name: "Mtwapa, Kilifi County, Kenya" }, provider: { "@type": "NGO", name: site.name, url: siteUrl } }) }} />
      <PageHead title={p.title} intro={p.short} />
      <section className="section">
        <div className="wrap two">
          <div className="card program-overview">
            <h2>Overview</h2>
            <p>{p.intro}</p>
            <h2>What this includes</h2>
            <ul className="plain">{p.activities.map((a) => (<li key={a}>{a}</li>))}</ul>
          </div>
          {p.image ? <Photo className="side-photo" src={p.image} alt={p.alt ?? ""} w={400} h={240} /> : <div className="side-photo ph" role="img" aria-label="Photo coming soon"><Icon kind={p.icon} size={96} /></div>}
        </div>
      </section>

      {p.slug === "sports" && (
        <section className="section tint">
          <div className="wrap">
            <h2>Mtwapa Premier League</h2>
            <p>The senior league for players aged 18 and over is called the Mtwapa Premier League. It has grown from a single ground in 2022 to a multi-venue competition in 2026.</p>
            <ol className="timeline">{editions.map((e) => (<li key={e.year}><strong>{e.year} <span>{e.name}</span></strong><p><b>{e.champion}</b>. {e.note}</p></li>))}</ol>
            <h3>2026 match grounds</h3>
            <ul className="values">{fields.map((f) => (<li key={f}>{f}</li>))}</ul>
            <div className="btns">
              <Link href="/events" className="btn ghost">Latest results and calendar</Link>
              <a href={site.leagueUrl} target="_blank" rel="noopener noreferrer" className="btn">Visit the Premier League website</a>
            </div>
          </div>
        </section>
      )}

      {p.slug === "sports" && (
        <section className="section">
          <div className="wrap">
            <h2>Explore our sports categories</h2>
            <p>Each category has its own details, photos and videos. Scroll sideways to find the one you want.</p>
            <SportsCategoryRail />
            <div className="btns">
              <Link href="/gallery#sports-albums" className="btn ghost">View all gallery media</Link>
              <Link href="/admin/gallery" className="btn ghost">Upload sports media</Link>
            </div>
          </div>
        </section>
      )}

      {p.slug === "advertising" && (
        <section className="section tint">
          <div className="wrap">
            <h2>Sponsorship opportunities for 2026</h2>
            <ul className="plain">{sponsorship.map((s) => (<li key={s.item}><strong>{s.item}.</strong> {s.detail}</li>))}</ul>
            <p>For banners, kit branding and other partnership options, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
            <h3>Featured community advertisement</h3>
            <Photo
              className="advertisement-poster"
              src="/images/pillars/advertising/WhatsApp Image 2026-12-02 at 3.51.40 PM.jpeg"
              alt="Ufuo Entertainment feature and Mtwapa Secondary School admissions advertisement"
              w={720}
              h={1080}
            />
          </div>
        </section>
      )}

      {p.slug === "film-and-arts" && (
        <section className="section tint">
          <div className="wrap">
            <h2>Film and Arts stories</h2>
            {!filmAndArtsItems.length ? <p>New Film and Arts stories are coming soon.</p> : (
              <div className="grid">
                {filmAndArtsItems.map((item) => (
                  <article className="card" key={item.id}>
                    {item.src ? (
                      <Photo src={item.src} alt={item.alt} w={720} h={420} />
                    ) : (
                      <div className="program-media-link-icon" aria-hidden="true">▶</div>
                    )}
                    <h3>{item.caption}</h3>
                    {item.link_url && (
                      <a className="more" href={item.link_url} target="_blank" rel="noopener noreferrer">
                        {item.link_label} &rarr;
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}

          </div>
        </section>
      )}

      {programMedia.length > 0 && (
        <section className="section">
          <div className="wrap">
            <h2>Photos and videos</h2>
            <div className="grid">
              {programMedia.map((item) => (
                <article className="card program-media-card" key={item.id}>
                  {item.media_type === "photo" && item.src ? (
                    <Photo src={item.src} alt={item.alt} w={720} h={420} />
                  ) : (
                    <div className="program-media-link-icon" aria-hidden="true">▶</div>
                  )}
                  <h3>{item.title}</h3>
                  {item.media_type === "video_link" && item.link_url && (
                    <a className="more" href={item.link_url} target="_blank" rel="noopener noreferrer">
                      {item.link_label || "View video"} &rarr;
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="give">
        <div className="wrap">
          <h2>Get involved with {p.title.toLowerCase()}</h2>
          <p>Volunteer, partner with us or support this work.</p>
          <div className="btns">
            <a className="btn" href={waLink(`Hello, I would like to know more about ${p.title} at ${site.name}`)}>Message us on WhatsApp</a>
            <Link href="/donate" className="btn ghost">Donate</Link>
          </div>
        </div>
      </section>
    </>
  );
}
