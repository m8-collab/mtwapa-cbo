import type { Metadata } from "next";
import Link from "next/link";
import { news } from "@/lib/site";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "News", description: "News and updates from Mtwapa Premier CBO." };

export default function News() {
  return (
    <>
      <PageHead title="News" intro="Updates from the league and our programs." />
      <section className="section"><div className="wrap"><div className="grid">{news.map((n) => (<article key={n.slug} className="card news-card"><p className="small">{n.date}</p><h3><Link href={`/news/${n.slug}`}>{n.title}</Link></h3><p>{n.excerpt}</p><Link href={`/news/${n.slug}`} className="more">Read more &rarr;</Link></article>))}</div></div></section>
    </>
  );
}
