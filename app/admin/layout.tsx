import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Photo from "@/components/Photo";
import AdminNavigation from "@/components/AdminNavigation";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id,email")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) redirect("/auth/login");

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/admin" className="admin-brand">
          <Photo src="/images/cbo-logo.jpeg" alt="" w={42} h={42} />
          <span>Mtwapa CBO</span>
        </Link>
        <AdminNavigation />
        <form action="/admin/logout" method="post" className="admin-signout">
          <button className="btn ghost" type="submit">Sign out</button>
        </form>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-welcome">Content Management System</p>
            <p className="admin-topbar-title">Manage your website content, media and community updates</p>
          </div>
          <div className="admin-profile">
            <span className="admin-avatar" aria-hidden="true">{(profile.email || user.email || "A").charAt(0).toUpperCase()}</span>
            <span>{profile.email || user.email || "Administrator"}</span>
          </div>
        </header>
        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
