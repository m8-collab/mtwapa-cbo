"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Newspaper, Images, Clapperboard, Layers, Search, MessageCircle, UserCog } from "lucide-react";

// Add a row here when you add a new admin page.
export const adminItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, keywords: "home overview summary", superAdmin: false },
  { href: "/admin/news", label: "News", icon: Newspaper, keywords: "posts articles updates", superAdmin: false },
  { href: "/admin/gallery", label: "Gallery", icon: Images, keywords: "photos videos albums media", superAdmin: false },
  { href: "/admin/film-and-arts", label: "Film and Arts", icon: Clapperboard, keywords: "stories video social", superAdmin: false },
  { href: "/admin/program-media", label: "What We Do", icon: Layers, keywords: "programs sports scholarship media", superAdmin: false },
  { href: "/admin/messages", label: "Messages", icon: MessageCircle, keywords: "contact enquiries inbox unread", superAdmin: false },
  { href: "/admin/access", label: "Admin access", icon: UserCog, keywords: "super admin team approve users", superAdmin: true },
];

export default function AdminNavigation({ unreadMessages = 0, pendingAccess = 0, isSuperAdmin = false }: {
  unreadMessages?: number;
  pendingAccess?: number;
  isSuperAdmin?: boolean;
}) {
  const pathname = usePathname();
  return (
    <nav className="adm-nav" aria-label="Admin sections">
      {adminItems.filter((item) => !item.superAdmin || isSuperAdmin).map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        const count = href === "/admin/messages" ? unreadMessages : href === "/admin/access" ? pendingAccess : 0;
        return (
          <Link key={href} href={href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
            {count > 0 && <b className="adm-nav-badge">{count}</b>}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminSearch({ isSuperAdmin = false }: { isSuperAdmin?: boolean }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const term = q.trim().toLowerCase();
  const matches = term ? adminItems.filter((i) => (!i.superAdmin || isSuperAdmin) && `${i.label} ${i.keywords}`.toLowerCase().includes(term)) : [];
  return (
    <form
      role="search"
      className="adm-search"
      onSubmit={(e) => { e.preventDefault(); if (matches[0]) { router.push(matches[0].href); setQ(""); } }}
    >
      <Search size={19} aria-hidden="true" />
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to news, gallery, programs..." aria-label="Jump to a section" autoComplete="off" />
      {matches.length > 0 && (
        <ul className="adm-search-results">
          {matches.map(({ href, label, icon: Icon }) => (
            <li key={href}><Link href={href} onClick={() => setQ("")}><Icon size={18} aria-hidden="true" />{label}</Link></li>
          ))}
        </ul>
      )}
    </form>
  );
}
