"use server";

import { z } from "zod";
import { isLocale } from "@/i18n/config";
import { getSupabase } from "@/lib/supabase-server";

export type RsvpValues = { name: string; attend: "yes" | "no"; guests: string; diet: string };

export type RsvpState =
  | { status: "idle" }
  | { status: "success"; attending: boolean }
  | {
      status: "error";
      fields: { name?: boolean; attend?: boolean };
      failed?: boolean;
      values: Partial<RsvpValues>;
    };

const schema = z.object({
  name: z.string().trim().min(1).max(200),
  attend: z.enum(["yes", "no"]),
  guests: z.string().trim().max(2000),
  diet: z.string().trim().max(2000),
});

const text = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === "string" ? v : "";
};

export async function submitRsvp(_prev: RsvpState, form: FormData): Promise<RsvpState> {
  const raw = {
    name: text(form, "name"),
    attend: text(form, "attend"),
    guests: text(form, "guests"),
    diet: text(form, "diet"),
  };
  const values = { ...raw, attend: raw.attend === "no" ? "no" : "yes" } as RsvpValues;

  // Hidden field only bots fill in: pretend it worked
  if (text(form, "website")) return { status: "success", attending: values.attend === "yes" };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const bad = new Set(parsed.error.issues.map((i) => i.path[0]));
    return { status: "error", fields: { name: bad.has("name"), attend: bad.has("attend") }, values };
  }

  const data = parsed.data;
  const locale = text(form, "locale");
  const row = {
    full_name: data.name,
    attending: data.attend === "yes",
    other_guests: data.guests || null,
    // The dietary field is hidden for "no": drop anything typed before switching
    dietary: data.attend === "yes" ? data.diet || null : null,
    locale: isLocale(locale) ? locale : null,
  };

  const supabase = getSupabase();
  if (!supabase) {
    if (process.env.NODE_ENV === "development") {
      console.info("[rsvp] Supabase is not configured yet, RSVP not saved:", row);
      return { status: "success", attending: row.attending };
    }
    console.error("[rsvp] SUPABASE_URL / SUPABASE_SECRET_KEY are missing");
    return { status: "error", fields: {}, failed: true, values };
  }

  const { error } = await supabase.from("rsvps").insert(row);
  if (error) {
    console.error("[rsvp] insert failed:", error.message);
    return { status: "error", fields: {}, failed: true, values };
  }

  return { status: "success", attending: row.attending };
}
