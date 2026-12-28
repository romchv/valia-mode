"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { checkPassword, endAdminSession, isAdmin, startAdminSession } from "@/lib/admin-auth";
import { getSupabase } from "@/lib/supabase-server";

export type LoginState = { error: boolean };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const input = form.get("password");
  if (typeof input !== "string" || !checkPassword(input)) {
    // Slows down password guessing
    await new Promise((r) => setTimeout(r, 1000));
    return { error: true };
  }
  await startAdminSession();
  redirect("/admin");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin");
}

export async function deleteRsvp(form: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const id = z.uuid().safeParse(form.get("id"));
  const supabase = getSupabase();
  if (!id.success || !supabase) return;
  const { error } = await supabase.from("rsvps").delete().eq("id", id.data);
  if (error) console.error("[admin] delete failed:", error.message);
  refresh();
}
