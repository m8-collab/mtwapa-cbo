import Link from "next/link";
import { site, programs } from "@/lib/site";
import Photo from "@/components/Photo";

function NavigationLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <Link href="/about">About</Link>
      <div className="has-sub">
        <Link href="/programs">What we do</Link>
        <ul className="sub">{programs.map((p) => (<li key={p.slug}><Link href={`/programs/${p.slug}`}>{p.title}</Link></li>))}</ul>
      </div>
      <Link href="/events">Events</Link>
      <a href={site.leagueUrl} target="_blank" rel="noopener noreferrer">Premier League</a>
      <Link href="/news">News</Link>
      <Link href="/gallery">Gallery</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/donate" className="btn nav-btn">Donate</Link>
    </nav>
  );
}

export default function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          <Photo className="brand-logo" src="/images/cbo-logo.jpeg" alt="" w={48} h={48} />
          <span>{site.name}</span>
        </Link>
        <div className="desktop-nav"><NavigationLinks label="Main" /></div>
        <details className="mobile-nav">
          <summary aria-label="Open site menu">Menu</summary>
          <NavigationLinks label="Mobile" />
        </details>
      </div>
    </header>
  );
}
