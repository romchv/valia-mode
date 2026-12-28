import Link from "next/link";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { formatReceived, LANGUAGE_NAMES, listRsvps } from "@/lib/rsvps";
import { logout } from "./actions";
import { DeleteButton } from "./DeleteButton";
import { LoginForm } from "./LoginForm";

const FILTERS = { all: "All", coming: "Coming", declined: "Not coming" } as const;
type Filter = keyof typeof FILTERS;

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <main className="mx-auto max-w-[1200px] px-[clamp(16px,4vw,40px)] py-12">
      <p className="eyebrow">Valia &amp; Modestas</p>
      <h1 className="heading-md mt-1 mb-8">RSVPs</h1>
      {/* The session and the answers are read on every request */}
      <Suspense fallback={<p className="text-moss">Loading…</p>}>
        <Admin searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Admin({ searchParams }: Pick<PageProps<"/admin">, "searchParams">) {
  // Read ADMIN_PASSWORD at request time, never at build time
  await connection();
  if (!adminConfigured()) {
    return (
      <Notice>
        Set <code>ADMIN_PASSWORD</code> in <code>.env.local</code> (and on the host), then restart the server.
      </Notice>
    );
  }

  if (!(await isAdmin())) {
    return (
      <div className="max-w-[400px]">
        <LoginForm />
      </div>
    );
  }

  const result = await listRsvps();
  if ("error" in result) return <Notice>Couldn’t load the RSVPs: {result.error}</Notice>;

  const { show } = await searchParams;
  const filter: Filter = show === "coming" || show === "declined" ? show : "all";
  const all = result.rows;
  const coming = all.filter((r) => r.attending).length;
  const rows = filter === "all" ? all : all.filter((r) => r.attending === (filter === "coming"));

  return (
    <>
      <div className="mb-8 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
        <Stat label="Replies" value={all.length} />
        <Stat label="Coming" value={coming} />
        <Stat label="Not coming" value={all.length - coming} />
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <nav aria-label="Filter by reply" className="flex flex-wrap gap-2">
          {(Object.keys(FILTERS) as Filter[]).map((key) => (
            <Link
              key={key}
              href={key === "all" ? "/admin" : `/admin?show=${key}`}
              aria-current={filter === key ? "page" : undefined}
              className={`rounded-full border px-4 py-1.5 text-[14px] no-underline ${
                filter === key ? "border-olive bg-selected text-ink" : "border-line-strong bg-paper text-moss"
              }`}
            >
              {FILTERS[key]}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <a href="/admin/rsvps.csv" download className="btn-pill px-5 py-2.5 text-[12px]">
            Download CSV
          </a>
          <form action={logout}>
            <button type="submit" className="cursor-pointer border-0 bg-transparent p-2 text-[14px] text-olive underline">
              Sign out
            </button>
          </form>
        </div>
      </div>

      {rows.length === 0 ? (
        <Notice>{all.length === 0 ? "No RSVPs yet." : "No RSVPs match this filter."}</Notice>
      ) : (
        <div className="overflow-x-auto border border-line bg-paper">
          <table className="w-full min-w-[860px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b border-line-strong text-[12px] tracking-[0.14em] uppercase">
                <Th>Name</Th>
                <Th>Reply</Th>
                <Th>Other guests</Th>
                <Th>Dietary needs</Th>
                <Th>Language</Th>
                <Th>Received</Th>
                <Th>
                  <span className="sr-only">Actions</span>
                </Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-line align-top last:border-b-0">
                  <td className="px-4 py-3 font-normal">{r.full_name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[13px] ${
                        r.attending ? "bg-selected text-olive" : "bg-[#fbeee6] text-[#8a3b1e]"
                      }`}
                    >
                      {r.attending ? "Coming" : "Not coming"}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-pre-wrap">{r.other_guests ?? <Empty />}</td>
                  <td className="px-4 py-3 whitespace-pre-wrap">{r.dietary ?? <Empty />}</td>
                  <td className="px-4 py-3">{r.locale ? (LANGUAGE_NAMES[r.locale] ?? r.locale) : <Empty />}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-moss">{formatReceived(r.created_at)}</td>
                  <td className="px-4 py-3 text-right">
                    <DeleteButton id={r.id} name={r.full_name} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-[13px] text-moss">Times are Athens time.</p>
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-line bg-paper px-5 py-4">
      <p className="eyebrow text-[12px]">{label}</p>
      <p className="m-0 font-names text-[44px] leading-[1.1]">{value}</p>
    </div>
  );
}

const Th = ({ children }: { children: ReactNode }) => <th className="px-4 py-3 font-normal">{children}</th>;
const Empty = () => <span className="text-line-strong">—</span>;
const Notice = ({ children }: { children: ReactNode }) => (
  <p className="m-0 border border-line bg-paper px-5 py-4">{children}</p>
);
