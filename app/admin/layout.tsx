import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/AdminShell";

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

  return <AdminShell email={profile.email || user.email || "Administrator"}>{children}</AdminShell>;
}
