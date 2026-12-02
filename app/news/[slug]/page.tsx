import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedNews, getPublishedNewsPost } from "@/lib/cms";
import PageHead from "@/components/PageHead";

export const dynamicParams = false;
export async function generateStaticParams() { return (await getPublishedNews()).map((n) => ({ slug: n.slug })); }
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const n = await getPublishedNewsPost(slug);
  return { title: n?.title ?? "News", description: n?.excerpt };
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const n = await getPublishedNewsPost(slug);
  if (!n) notFound();
  return (
    <>
      <PageHead title={n.title} intro={n.date} />
      <section className="section"><article className="wrap article-body">{n.body.map((t, i) => (<p key={i}>{t}</p>))}<Link href="/news" className="more">&larr; All news</Link></article></section>
    </>
  );
}
