import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedNews } from "@/lib/cms";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";

export const metadata: Metadata = { title: "News", description: "News and updates from Mtwapa Premier CBO." };
export const dynamic = "force-dynamic";

export default async function News() {
  const news = await getPublishedNews();
  return (
    <>
      <PageHead title="News" intro="Updates from the league and our programs." />
      <section className="section"><div className="wrap"><div className="grid">{news.map((n) => (<article key={n.slug} className="card news-card">{n.image_url && <Photo src={n.image_url} alt={n.title} w={720} h={420} />}<p className="small">{n.date}</p><h3><Link href={`/news/${n.slug}`}>{n.title}</Link></h3><p>{n.excerpt}</p><Link href={`/news/${n.slug}`} className="more">Read more &rarr;</Link></article>))}</div></div></section>
    </>
  );
}
