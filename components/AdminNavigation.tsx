"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: "▦" },
  { href: "/admin/news", label: "News", icon: "◫" },
  { href: "/admin/gallery", label: "Gallery", icon: "▧" },
  { href: "/admin/film-and-arts", label: "Film and Arts", icon: "▷" },
  { href: "/admin/program-media", label: "What We Do", icon: "◇" },
];

export default function AdminNavigation() {
  const pathname = usePathname();

  return (
    <nav className="admin-nav" aria-label="Admin navigation">
      {links.map((link) => {
        const active = link.href === "/admin"
          ? pathname === "/admin"
          : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`admin-nav-link${active ? " admin-nav-link-active" : ""}`}
          >
            <span aria-hidden="true">{link.icon}</span> {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
