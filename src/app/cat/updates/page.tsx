import type { Metadata } from "next";
import Link from "next/link";
import EditorBox from "@/components/EditorBox";
import Sources from "@/components/Sources";
import { CAT_2026_UPDATES, CAT_CHECKED, CAT_SOURCES, OFFICIAL_SITE, fmtDate } from "@/lib/cat";

export const metadata: Metadata = {
  title: "CAT 2026 updates: dates, answer key and result",
  description: "Every CAT 2026 milestone in one place, from registration to the answer key and result, each linked to the official notice or the report it came from.",
  alternates: { canonical: "/cat/updates" },
};

export default function CatUpdates() {
  const keys = Array.from(new Set(CAT_2026_UPDATES.map((u) => u.source)));
  const next = CAT_2026_UPDATES.filter((u) => u.status === "next");
  const done = CAT_2026_UPDATES.filter((u) => u.status === "done");
  return (
    <article className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <p className="text-sm font-semibold text-brand">Stay updated</p>
      <h1 className="headline text-3xl font-bold sm:text-4xl">CAT 2026 updates</h1>
      <EditorBox date={CAT_CHECKED} />
      <p>
        This page lists each CAT 2026 milestone with the notice or report it comes from. Results, answer keys and admit cards are
        released only on <a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">iimcat.ac.in</a>; we link there rather than copy them.
        For the exam in brief, see <Link href="/cat">CAT 2026 at a glance</Link>.
      </p>

      <h2 id="next">What comes next</h2>
      {next.map((u) => (
        <div key={u.title} className="my-4 rounded-xl border-l-4 border-accent bg-orange-50 p-4">
          <p className="text-xs font-semibold uppercase text-muted">Updated {fmtDate(u.date)}</p>
          <p className="mt-1 font-bold">{u.title}</p>
          <p className="mt-1" style={{ margin: "0.25rem 0 0" }}>{u.detail}</p>
        </div>
      ))}
      <p>The CAT 2026 result was declared on 23 December 2026. Scorecards are available in each candidate&apos;s login on the official CAT website.</p>

      <h2 id="timeline">Timeline so far</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th>Date</th><th>What happened</th></tr></thead>
          <tbody>
            {done.map((u) => (
              <tr key={u.title}>
                <td className="whitespace-nowrap">{fmtDate(u.date)}</td>
                <td><strong>{u.title}.</strong> {u.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Sources items={keys.map((k) => CAT_SOURCES[k])} checked={fmtDate(CAT_CHECKED)} />
    </article>
  );
}
