import type { Metadata } from "next";
import Link from "next/link";
import EditorBox from "@/components/EditorBox";
import Sources from "@/components/Sources";
import { CAT_2026_FACTS, CAT_CHECKED, CAT_SOURCES, OFFICIAL_SITE, SECTIONS, chapterCount, fmtDate } from "@/lib/cat";

export const metadata: Metadata = {
  title: "CAT 2026: exam facts, pattern and how to prepare",
  description: "CAT 2026 at a glance from the official information bulletin: test date, eligibility, fee, result timeline and score validity, plus the three sections and our chapter-wise topic map.",
  alternates: { canonical: "/cat" },
};

export default function CatHub() {
  const used = ["bulletin", "convener", "pattern", "sectionTime", "order", "questionTypes", "official"] as const;
  return (
    <article className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <p className="text-sm font-semibold text-brand">CAT</p>
      <h1 className="headline text-3xl font-bold sm:text-4xl">CAT 2026: the exam at a glance</h1>
      <EditorBox date={CAT_CHECKED} />
      <p>
        The Common Admission Test (CAT) is the computer-based test the Indian Institutes of Management use for admission to their
        management programmes. Many other business schools also use CAT scores; the official website lists them. This page sums up
        the official facts for CAT 2026 and how the paper is built, so you can plan your preparation.
      </p>

      <h2 id="facts">CAT 2026 facts</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th>Item</th><th>Detail</th></tr></thead>
          <tbody>{CAT_2026_FACTS.map((f) => <tr key={f.item}><td>{f.item}</td><td>{f.detail}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Dates and day-to-day notices are on our <Link href="/cat/updates">CAT 2026 updates</Link> page.</p>

      <h2 id="pattern">How the paper is built</h2>
      <p>
        The information bulletin does not set out the section names or question counts. Published analyses of the CAT 2026 sessions
        report three sections, each with its own time limit, taken in a fixed order:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th>Section</th><th>Questions</th><th>Time</th><th>Chapters in our map</th></tr></thead>
          <tbody>
            {SECTIONS.map((s) => (
              <tr key={s.slug}>
                <td><Link href={`/cat/topic-map#${s.slug}`}>{s.code}: {s.name}</Link></td>
                <td>{s.questions}</td>
                <td>{s.minutes} minutes</td>
                <td>{chapterCount(s)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        That makes 68 questions in 120 minutes. Questions are either multiple choice or &ldquo;type in the answer&rdquo;, where you key in a number or
        sequence. You cannot move back to a section once its 40 minutes end.
      </p>

      <h2 id="prepare">How to use this site</h2>
      <ol>
        <li>Open the <Link href="/cat/topic-map">topic map</Link> and mark the chapters you are weakest in.</li>
        <li>Read the short note for a chapter, then take its chapter-wise test (tests are being added chapter by chapter).</li>
        <li>Plan the week in the study calendar so each section gets regular practice, not just your favourite one.</li>
      </ol>
      <p>
        For anything official, such as registration, admit cards, answer keys and results, go to <a href={OFFICIAL_SITE} target="_blank" rel="noopener noreferrer">iimcat.ac.in</a>.
        Pexeta Academy is not connected to the IIMs.
      </p>

      <Sources items={used.map((k) => CAT_SOURCES[k])} checked={fmtDate(CAT_CHECKED)} />
    </article>
  );
}
