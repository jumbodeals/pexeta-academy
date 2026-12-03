import type { Metadata } from "next";
import Link from "next/link";
import EditorBox from "@/components/EditorBox";
import Sources from "@/components/Sources";
import { CAT_CHECKED, CAT_SOURCES, SECTIONS, chapterCount, fmtDate } from "@/lib/cat";
import { chapterUrl, getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "CAT topic map: every chapter in VARC, DILR and QA",
  description: "A chapter-by-chapter map of what CAT tests in Verbal Ability and Reading Comprehension, Data Interpretation and Logical Reasoning, and Quantitative Ability.",
  alternates: { canonical: "/cat/topic-map" },
};

export default function TopicMap() {
  const total = SECTIONS.reduce((n, s) => n + chapterCount(s), 0);
  return (
    <article className="prose-academy mx-auto my-6 max-w-4xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <p className="text-sm font-semibold text-brand">CAT</p>
      <h1 className="headline text-3xl font-bold sm:text-4xl">CAT topic map</h1>
      <EditorBox date={CAT_CHECKED} />
      <p>
        The IIMs do not publish a chapter-wise CAT syllabus, and the CAT 2026 information bulletin makes no statement about one.
        This map is our own way of breaking the three sections into {total} chapters, so you can see the whole exam on one page and
        tick chapters off as you go. Each chapter gets a short note and a chapter-wise practice test; chapters with a link are ready, and more are added every week.
      </p>
      <nav className="not-prose my-4 flex flex-wrap gap-2 text-sm">
        {SECTIONS.map((s) => (
          <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-line px-4 py-1.5 font-semibold text-brand no-underline hover:border-brand" style={{ textDecoration: "none" }}>
            {s.code} · {chapterCount(s)} chapters
          </a>
        ))}
      </nav>

      {SECTIONS.map((s) => (
        <section key={s.slug}>
          <h2 id={s.slug} className="scroll-mt-6">{s.code}: {s.name}</h2>
          <p>{s.blurb} <span className="text-muted">{s.questions} questions in {s.minutes} minutes, as reported in CAT 2026 paper analyses.</span></p>
          {s.groups.map((g) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              <div className="overflow-x-auto">
                <table>
                  <thead><tr><th style={{ width: "34%" }}>Chapter</th><th>What it covers</th></tr></thead>
                  <tbody>
                    {g.chapters.map((c) => {
                      const ct = getContent(s.slug, c.slug);
                      const url = chapterUrl(s.slug, c.slug);
                      return (
                        <tr key={c.slug} id={`${s.slug}-${c.slug}`}>
                          <td>
                            <strong>{ct?.note ? <Link href={url}>{c.name}</Link> : c.name}</strong>
                            {ct && (
                              <span className="mt-1 block text-sm">
                                {ct.note && <Link href={url}>Note</Link>}
                                {ct.note && ct.sets?.length && " · "}
                                {ct.sets?.length ? <Link href={`${url}/test`}>Practice sets ({ct.sets.length} of 7 ready)</Link> : null}
                              </span>
                            )}
                          </td>
                          <td>{c.covers}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      ))}

      <h2 id="how-to-use">How to use the map</h2>
      <ul>
        <li>Start with the chapters you find hardest in each section rather than finishing one section first; all three are timed separately.</li>
        <li>In DILR, practise choosing sets as well as solving them, since each set carries several questions.</li>
        <li>Come back to this page as notes and tests are added; each chapter will link to them.</li>
      </ul>
      <p>For dates and official notices, see <Link href="/cat/updates">CAT 2026 updates</Link>.</p>

      <Sources items={[CAT_SOURCES.bulletin, CAT_SOURCES.pattern, CAT_SOURCES.sectionTime]} checked={fmtDate(CAT_CHECKED)} />
    </article>
  );
}
