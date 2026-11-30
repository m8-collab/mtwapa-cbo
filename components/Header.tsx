import Link from "next/link";
import { site, programs } from "@/lib/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand">{site.name}</Link>
        <nav aria-label="Main">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <div className="has-sub">
            <Link href="/programs">What we do</Link>
            <ul className="sub">{programs.map((p) => (<li key={p.slug}><Link href={`/programs/${p.slug}`}>{p.title}</Link></li>))}</ul>
          </div>
          <Link href="/events">Events</Link>
          <Link href="/news">News</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/donate" className="btn nav-btn">Donate</Link>
        </nav>
      </div>
    </header>
  );
}
