import Link from "next/link";
import { BellRing, CalendarDays, ClipboardCheck, Map as MapIcon } from "lucide-react";
import { CAT_2026_UPDATES, SECTIONS, chapterCount, fmtDate } from "@/lib/cat";

export default function Home() {
  const latest = CAT_2026_UPDATES.slice(0, 3);
  return (
    <div className="py-8">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-800 to-violet-600 p-8 text-white sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-200">Starting with CAT</p>
        <h1 className="headline mt-2 max-w-3xl text-3xl font-bold sm:text-5xl">Prepare for CAT with a plan, one chapter at a time.</h1>
        <p className="mt-4 max-w-2xl text-indigo-100">
          An original topic map for all three sections, short notes for every chapter, practice tests chapter by chapter,
          and CAT dates linked straight to the official notices.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/cat/topic-map" className="rounded-full bg-white px-5 py-2.5 font-semibold text-brand-dark hover:bg-indigo-50">See the topic map</Link>
          <Link href="/cat/updates" className="rounded-full border border-white/40 px-5 py-2.5 font-semibold hover:bg-white/10">CAT 2026 updates</Link>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {SECTIONS.map((s) => (
          <Link key={s.slug} href={`/cat/topic-map#${s.slug}`} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line hover:ring-brand">
            <p className="text-sm font-bold text-brand">{s.code}</p>
            <h2 className="mt-1 text-lg font-bold">{s.name}</h2>
            <p className="mt-2 text-sm text-muted">{s.blurb}</p>
            <p className="mt-3 text-sm font-semibold">{chapterCount(s)} chapters · {s.questions} questions · {s.minutes} minutes</p>
          </Link>
        ))}
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line md:col-span-2">
          <h2 className="flex items-center gap-2 text-xl font-bold"><BellRing size={20} className="text-accent" /> Stay updated: CAT 2026</h2>
          <ul className="mt-4 divide-y divide-line">
            {latest.map((u) => (
              <li key={u.date + u.title} className="py-3">
                <p className="text-xs font-semibold uppercase text-muted">{fmtDate(u.date)} · {u.status === "next" ? "Coming up" : "Done"}</p>
                <p className="font-semibold">{u.title}</p>
              </li>
            ))}
          </ul>
          <Link href="/cat/updates" className="mt-3 inline-block font-semibold text-brand hover:underline">All CAT 2026 updates →</Link>
        </div>
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-line">
          <h2 className="text-xl font-bold">How it will work</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3"><MapIcon className="shrink-0 text-brand" size={20} /><span><strong>Topic map.</strong> Every section broken into chapters. Live now.</span></li>
            <li className="flex gap-3"><ClipboardCheck className="shrink-0 text-brand" size={20} /><span><strong>7 practice sets per chapter.</strong> Easy to CAT level, timed, with worked solutions. First chapter live: <Link href="/cat/qa/percentages/test" className="text-brand underline">Percentages</Link>.</span></li>
            <li className="flex gap-3"><CalendarDays className="shrink-0 text-brand" size={20} /><span><strong>Study calendar.</strong> Plan each day of the week and schedule your tests. Coming soon.</span></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
