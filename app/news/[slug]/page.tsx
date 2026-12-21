import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedNewsPost } from "@/lib/cms";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";

export const dynamic = "force-dynamic";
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
      <section className="section"><article className="wrap article-body">{n.image_url && <Photo src={n.image_url} alt={n.title} w={900} h={560} />}{n.body.map((t, i) => (<p key={i}>{t}</p>))}<Link href="/news" className="more">&larr; All news</Link></article></section>
    </>
  );
}
