import Link from "next/link";
import { site, programs } from "@/lib/site";
import Photo from "@/components/Photo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <Photo className="footer-logo" src="/images/cbo-logo.jpeg" alt="" w={64} h={64} />
          <h2>{site.name}</h2>
          <p>{site.tagline}. A youth-led community organization in {site.location}.</p>
          <p>{site.facebookUrl ? <a href={site.facebookUrl}>Facebook: {site.facebookName}</a> : <>Facebook: {site.facebookName}</>}</p>
        </div>
        <div>
          <h2>What we do</h2>
          <ul>{programs.map((p) => (<li key={p.slug}><Link href={`/programs/${p.slug}`}>{p.title}</Link></li>))}</ul>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li><Link href="/about">About us</Link></li><li><Link href="/events">Events and results</Link></li><li><Link href="/news">News</Link></li>
            <li><Link href="/gallery">Gallery</Link></li><li><Link href="/get-involved">Get involved</Link></li><li><Link href="/donate">Donate</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>{site.location}</li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.phones.map((p) => (<li key={p}><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>))}
          </ul>
        </div>
      </div>
      <div className="wrap"><p className="small">&copy; {new Date().getFullYear()} {site.name}. All rights reserved. &nbsp; <Link href="/privacy">Privacy and terms</Link> &nbsp; #SportsNaUpendo #TalantaYetu</p></div>
    </footer>
  );
}
