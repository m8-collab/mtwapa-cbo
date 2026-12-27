import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/AdminShell";
import { getAdminAccessOverview } from "@/lib/admin-users";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("id,email,role")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) redirect("/auth/login");

  const isSuperAdmin = profile.role === "super_admin";
  const [{ count: unreadMessages }, accessOverview] = await Promise.all([
    supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("is_read", false),
    isSuperAdmin ? getAdminAccessOverview() : Promise.resolve(null),
  ]);

  return (
    <AdminShell
      email={profile.email || user.email || "Administrator"}
      unreadMessages={unreadMessages ?? 0}
      pendingAccess={accessOverview?.pending.length ?? 0}
      isSuperAdmin={isSuperAdmin}
    >
      {children}
    </AdminShell>
  );
}
