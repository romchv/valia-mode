import "server-only";
import { getSupabase } from "@/lib/supabase-server";

export type RsvpRow = {
  id: string;
  created_at: string;
  full_name: string;
  attending: boolean;
  other_guests: string | null;
  dietary: string | null;
  locale: string | null;
};

/** Every RSVP, newest first. Callers must check isAdmin() first. */
export async function listRsvps(): Promise<{ rows: RsvpRow[] } | { error: string }> {
  const supabase = getSupabase();
  if (!supabase) return { error: "Supabase is not configured (SUPABASE_URL / SUPABASE_SECRET_KEY)." };
  const { data, error } = await supabase
    .from("rsvps")
    .select("id, created_at, full_name, attending, other_guests, dietary, locale")
    .order("created_at", { ascending: false });
  if (error) return { error: error.message };
  return { rows: data as RsvpRow[] };
}

export const LANGUAGE_NAMES: Record<string, string> = { en: "English", es: "Spanish", lt: "Lithuanian" };

/** Dates are shown in the wedding's time zone. */
export const formatReceived = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Athens",
  }).format(new Date(iso));
