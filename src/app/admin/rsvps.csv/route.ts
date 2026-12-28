import { isAdmin } from "@/lib/admin-auth";
import { formatReceived, LANGUAGE_NAMES, listRsvps } from "@/lib/rsvps";

/** GET /admin/rsvps.csv: every RSVP as a spreadsheet file. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Not signed in", { status: 401 });

  const result = await listRsvps();
  if ("error" in result) return new Response(result.error, { status: 500 });

  const lines = [
    ["Name", "Reply", "Other guests", "Dietary needs", "Language", "Received (Athens time)"],
    ...result.rows.map((r) => [
      r.full_name,
      r.attending ? "Coming" : "Not coming",
      r.other_guests ?? "",
      r.dietary ?? "",
      r.locale ? (LANGUAGE_NAMES[r.locale] ?? r.locale) : "",
      formatReceived(r.created_at),
    ]),
  ].map((cells) => cells.map(csvCell).join(","));

  // The BOM makes Excel read the file as UTF-8 (accents, Lithuanian letters)
  return new Response("﻿" + lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rsvps.csv"',
      "Cache-Control": "no-store",
    },
  });
}

function csvCell(value: string) {
  // Guests typed these: stop a spreadsheet from running "=..." as a formula
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}
