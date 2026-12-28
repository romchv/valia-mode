import { getSupabase } from "@/lib/supabase-server";

/**
 * Called once a day by the Vercel Schedule "keep-alive" (vercel.json). One small read keeps the
 * free Supabase project from being paused for inactivity.
 * Vercel sends "Authorization: Bearer <CRON_SECRET>"; anything else is refused.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) return new Response("Supabase is not configured", { status: 500 });

  // Counts the rows without downloading them
  const { count, error } = await supabase.from("rsvps").select("id", { count: "exact", head: true });
  if (error) {
    console.error("[keep-alive] Supabase query failed:", error.message);
    return new Response("Supabase query failed", { status: 502 });
  }
  return Response.json({ ok: true, rsvps: count });
}
