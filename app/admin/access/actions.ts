"use server";

import { revalidatePath } from "next/cache";
import { requireSuperAdmin } from "@/lib/admin-auth";
import { findAuthUserByEmail } from "@/lib/admin-users";
import { createAdminClient } from "@/lib/supabase/admin";
import { sanitizeText } from "@/lib/security";

export async function grantAdminAccess(formData: FormData) {
  await requireSuperAdmin();
  const email = sanitizeText(formData.get("email"), 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Enter a valid email address.");
  }

  const user = await findAuthUserByEmail(email);
  if (!user) throw new Error("No account with that email was found.");
  const admin = createAdminClient();
  if (!admin) throw new Error("The service role key is not configured.");

  const { error } = await admin
    .from("admin_profiles")
    .upsert({ id: user.id, email, role: "admin" }, { onConflict: "id", ignoreDuplicates: true });
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath("/admin/access");
}
