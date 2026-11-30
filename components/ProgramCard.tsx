import Link from "next/link";
import type { Program } from "@/lib/site";
import Photo from "./Photo";
import Icon from "./Icon";

export default function ProgramCard({ p }: { p: Program }) {
  return (
    <article className="card">
      {p.image ? <Photo className="thumb" src={p.image} alt={p.alt ?? ""} w={330} h={190} /> : <div className="thumb ph" role="img" aria-label={`${p.title} (photo coming soon)`}><Icon kind={p.icon} /></div>}
      <h3>{p.title}</h3>
      <p>{p.short}</p>
      <Link href={`/programs/${p.slug}`} className="more" aria-label={`Learn more about ${p.title}`}>Learn more &rarr;</Link>
    </article>
  );
}
