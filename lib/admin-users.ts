import { createAdminClient } from "@/lib/supabase/admin";

export type AdminAccessOverview = {
  pending: { id: string; email: string; createdAt: string }[];
  approved: { id: string; email: string; role: "admin" | "super_admin" }[];
};

export async function getAdminAccessOverview(): Promise<AdminAccessOverview | null> {
  const admin = createAdminClient();
  if (!admin) return null;

  const users = [];
  let page = 1;
  while (true) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 100 });
    if (error) return null;
    users.push(...data.users);
    if (data.users.length < 100) break;
    page += 1;
  }

  const { data: profiles, error } = await admin
    .from("admin_profiles")
    .select("id,email,role")
    .order("email", { ascending: true });
  if (error) return null;

  const approvedIds = new Set((profiles ?? []).map((profile) => profile.id));
  return {
    pending: users
      .filter((user) => Boolean(user.email) && !approvedIds.has(user.id))
      .map((user) => ({
        id: user.id,
        email: user.email ?? "",
        createdAt: user.created_at,
      })),
    approved: (profiles ?? []).map((profile) => ({
      id: profile.id,
      email: profile.email,
      role: profile.role === "super_admin" ? "super_admin" : "admin",
    })),
  };
}

export async function findAuthUserByEmail(email: string) {
  const admin = createAdminClient();
  if (!admin) return null;

  let page = 1;
  while (true) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 100 });
    if (error) return null;
    const user = data.users.find((candidate) => candidate.email?.toLowerCase() === email.toLowerCase());
    if (user) return user;
    if (data.users.length < 100) return null;
    page += 1;
  }
}
