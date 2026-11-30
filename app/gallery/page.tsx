import type { Metadata } from "next";
import { gallery } from "@/lib/site";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";

export const metadata: Metadata = { title: "Gallery", description: "Photos from the Mtwapa Premier League and our community programs." };

export default function Gallery() {
  return (
    <>
      <PageHead title="Gallery" intro="Moments from the league and our community." />
      <section className="section"><div className="wrap"><div className="photos">{gallery.map((g) => (<figure key={g.src}><a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${g.src}`} target="_blank" rel="noreferrer" aria-label={`Open photo: ${g.caption}`}><Photo src={g.src} alt={g.alt} w={330} h={200} /></a><figcaption>{g.caption}</figcaption></figure>))}</div></div></section>
    </>
  );
}
