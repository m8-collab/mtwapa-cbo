import type { Metadata } from "next";
import { getGalleryPhotos } from "@/lib/cms";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";

export const metadata: Metadata = { title: "Gallery", description: "Photos from the Mtwapa Premier League and our community programs." };
export const dynamic = "force-dynamic";

export default async function Gallery() {
  const gallery = await getGalleryPhotos();
  return (
    <>
      <PageHead title="Gallery" intro="Moments from the league and our community." />
      <section className="section"><div className="wrap"><div className="photos">{gallery.map((g) => {
        const photoUrl = /^https?:\/\//i.test(g.src) ? g.src : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${g.src}`;
        return (<figure key={g.src}><a href={photoUrl} target="_blank" rel="noreferrer" aria-label={`Open photo: ${g.caption}`}><Photo src={g.src} alt={g.alt} w={330} h={200} /></a><figcaption>{g.caption}</figcaption></figure>);
      })}</div></div></section>
    </>
  );
}
