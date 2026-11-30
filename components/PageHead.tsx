import Link from "next/link";
import { site } from "@/lib/site";

export default function PageHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol><li><Link href="/">Home</Link></li><li aria-current="page">{title}</li></ol>
        </nav>
        <p className="eyebrow">{site.tagline}</p>
        <h1>{title}</h1>
        {intro && <p className="page-head-intro">{intro}</p>}
      </div>
    </section>
  );
}
