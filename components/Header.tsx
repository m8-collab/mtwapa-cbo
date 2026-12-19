"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, programs } from "@/lib/site";
import Photo from "@/components/Photo";

function NavigationLinks({ label, onNavigate }: { label: string; onNavigate: () => void }) {
  // "closed" hides the dropdown after a click, until the mouse leaves it
  const [closed, setClosed] = useState(false);

  const pick = () => {
    setClosed(true);
    (document.activeElement as HTMLElement | null)?.blur();
    onNavigate();
  };

  return (
    <nav aria-label={label}>
      <Link href="/about" onClick={pick}>About</Link>
      <div
        className={`has-sub${closed ? " is-closed" : ""}`}
        onMouseLeave={() => setClosed(false)}
        onFocus={() => setClosed(false)}
      >
        <Link href="/programs" onClick={pick}>What we do</Link>
        <ul className="sub">
          {programs.map((p) => (
            <li key={p.slug}><Link href={`/programs/${p.slug}`} onClick={pick}>{p.title}</Link></li>
          ))}
        </ul>
      </div>
      <Link href="/events" onClick={pick}>Events</Link>
      <a href={site.leagueUrl} target="_blank" rel="noopener noreferrer" onClick={pick}>Premier League</a>
      <Link href="/news" onClick={pick}>News</Link>
      <Link href="/gallery" onClick={pick}>Gallery</Link>
      <Link href="/contact" onClick={pick}>Contact</Link>
      <Link href="/donate" className="btn nav-btn" onClick={pick}>Donate</Link>
    </nav>
  );
}

export default function Header() {
  const pathname = usePathname();
  // The mobile menu is open only for the page it was opened on, so any
  // navigation (link click, back button) closes it automatically.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenAt(null); };
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpenAt(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          <Photo className="brand-logo" src="/images/cbo-logo.jpeg" alt="" w={48} h={48} />
          <span>{site.name}</span>
        </Link>
        <div className="desktop-nav"><NavigationLinks label="Main" onNavigate={() => setOpenAt(null)} /></div>
        <div className="mobile-nav" ref={box}>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close site menu" : "Open site menu"}
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            {open ? "Close" : "Menu"}
          </button>
          {open && (
            <div id="mobile-menu"><NavigationLinks label="Mobile" onNavigate={() => setOpenAt(null)} /></div>
          )}
        </div>
      </div>
    </header>
  );
}
