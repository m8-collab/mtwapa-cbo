"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { isValidUuid } from "@/lib/security";

export async function markMessageRead(id: string) {
  if (!isValidUuid(id)) throw new Error("Missing message.");
  const { supabase, user } = await requireAdmin();
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: true, read_at: new Date().toISOString(), read_by: user.id })
    .eq("id", id)
    .eq("is_read", false);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}

export async function markAllMessagesRead() {
  const { supabase, user } = await requireAdmin();
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: true, read_at: new Date().toISOString(), read_by: user.id })
    .eq("is_read", false);
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}
