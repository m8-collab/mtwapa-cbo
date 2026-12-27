import type { ReactNode } from "react";
import Link from "next/link";
import { Bell, Globe, LogOut, UserPlus } from "lucide-react";
import Photo from "@/components/Photo";
import AdminNavigation, { AdminSearch } from "@/components/AdminNavigation";
import "./admin.css";

export default function AdminShell({ email, children, unreadMessages, pendingAccess, isSuperAdmin }: {
  email: string;
  children: ReactNode;
  unreadMessages: number;
  pendingAccess: number;
  isSuperAdmin: boolean;
}) {
  const initial = email.charAt(0).toUpperCase();
  return (
    <div className="adm-shell">
      <aside className="adm-sidebar">
        <Link href="/admin" className="adm-brand">
          <Photo src="/images/cbo-logo.jpeg" alt="" w={44} h={44} />
          <span><strong>Mtwapa Premier</strong><small>Website manager</small></span>
        </Link>
        <AdminNavigation unreadMessages={unreadMessages} pendingAccess={pendingAccess} isSuperAdmin={isSuperAdmin} />
        <div className="adm-side-foot">
          <Link href="/" className="adm-side-link"><Globe size={19} aria-hidden="true" />View website</Link>
          <div className="adm-me">
            <span className="adm-avatar" aria-hidden="true">{initial}</span>
            <span><strong>Administrator</strong><small><i className="adm-dot" aria-hidden="true" />Signed in</small></span>
          </div>
          <form action="/admin/logout" method="post">
            <button className="adm-logout" type="submit"><LogOut size={19} aria-hidden="true" />Sign out</button>
          </form>
        </div>
      </aside>
      <div className="adm-main">
        <header className="adm-topbar">
          <div>
            <p className="adm-topbar-title">Content Management</p>
            <p className="adm-topbar-sub">Manage your website content, media and community updates</p>
          </div>
          <AdminSearch isSuperAdmin={isSuperAdmin} />
          {unreadMessages > 0 && (
            <Link href="/admin/messages" className="adm-notification" aria-label={`${unreadMessages} unread message${unreadMessages === 1 ? "" : "s"}`}>
              <Bell size={20} aria-hidden="true" /><b>{unreadMessages}</b>
            </Link>
          )}
          {isSuperAdmin && pendingAccess > 0 && (
            <Link href="/admin/access" className="adm-notification" aria-label={`${pendingAccess} account${pendingAccess === 1 ? "" : "s"} waiting for approval`}>
              <UserPlus size={20} aria-hidden="true" /><b>{pendingAccess}</b>
            </Link>
          )}
          <div className="adm-profile">
            <span className="adm-avatar" aria-hidden="true">{initial}</span>
            <span className="adm-profile-text"><strong>{email}</strong><small>Administrator</small></span>
          </div>
        </header>
        <div className="adm-content admin-content">{children}</div>
      </div>
    </div>
  );
}
