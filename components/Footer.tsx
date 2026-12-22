import Link from "next/link";
import { site, programs } from "@/lib/site";
import Photo from "@/components/Photo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="footer-brand">
          <Photo className="footer-logo" src="/images/cbo-logo.jpeg" alt="" w={64} h={64} />
          <h2>{site.name}</h2>
          <p>{site.tagline}. A youth-led community organization creating opportunities for young people in {site.location}.</p>
          <Link href="/get-involved" className="footer-cta">Get involved &rarr;</Link>
        </div>
        <div className="footer-nav">
          <h2>Explore</h2>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/events">Events and results</Link></li>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/get-involved">Get involved</Link></li>
            <li><Link href="/donate">Donate</Link></li>
          </ul>
        </div>
        <div className="footer-nav">
          <h2>Our pillars</h2>
          <ul>{programs.map((p) => (<li key={p.slug}><Link href={`/programs/${p.slug}`}>{p.title}</Link></li>))}</ul>
        </div>
        <div className="footer-contact">
          <h2>Contact</h2>
          <ul>
            <li>{site.location}</li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.phones.map((p) => (<li key={p}><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>))}
          </ul>
          <div className="footer-social">
            {site.facebookUrl ? <a href={site.facebookUrl} target="_blank" rel="noreferrer">{site.facebookName}</a> : <span>{site.facebookName}</span>}
            <a href={`mailto:${site.email}`}>Email us</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <p className="small">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div>
            <Link href="/privacy">Privacy and terms</Link>
            <span>#SportsNaUpendo</span>
            <span>#TalantaYetu</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
