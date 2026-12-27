import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("Unauthorized");

  const { data: profile, error: profileError } = await supabase
    .from("admin_profiles")
    .select("id,role")
    .eq("id", user.id)
    .maybeSingle();
  if (profileError || !profile) throw new Error("Forbidden");

  return { supabase, user, role: profile.role };
}

export async function requireSuperAdmin() {
  const result = await requireAdmin();
  if (result.role !== "super_admin") throw new Error("Forbidden");
  return result;
}
