import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) redirect("/auth/login");

  return (
    <div className="wrap" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
      <header style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", marginBottom: "2rem" }}>
        <h1>Website Admin</h1>
        <nav>
          <Link href="/admin">Dashboard</Link>
          <Link href="/admin/news">News</Link>
          <Link href="/admin/gallery">Gallery</Link>
          <Link href="/admin/film-and-arts">Film and Arts</Link>
          <form action="/admin/logout" method="post"><button className="btn ghost" type="submit">Sign out</button></form>
        </nav>
      </header>
      {children}
    </div>
  );
}
