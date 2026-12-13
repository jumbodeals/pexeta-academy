import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TestRunner, { type PublicQuestion } from "@/components/TestRunner";
import { CONTENT, chapterUrl, getChapterInfo, getContent, getSet, setUrl } from "@/lib/content";
import { NEXT_SET_AT, SET_PLAN } from "@/lib/content/types";
import { isSetReviewed, NOINDEX } from "@/lib/content/reviewed";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTENT.flatMap((c) => (c.sets ?? []).map((s) => ({ section: c.section, chapter: c.chapter, set: String(s.n) })));
}

type P = { params: Promise<{ section: string; chapter: string; set: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { section, chapter, set } = await params;
  const info = getChapterInfo(section, chapter);
  const plan = SET_PLAN.find((p) => p.n === Number(set));
  if (!info || !plan) return {};
  return {
    title: `${info.chapter.name} for CAT: Set ${plan.n} (${plan.label})`,
    description: `Set ${plan.n} of 7 in ${info.chapter.name.toLowerCase()} for CAT ${info.section.code}: 10 original ${plan.label.toLowerCase()} questions, ${plan.minutes} minutes, CAT marking and worked solutions.`,
    alternates: { canonical: setUrl(section, chapter, plan.n) },
    ...(isSetReviewed(section, chapter, plan.n) ? {} : NOINDEX),
  };
}

export default async function SetPage({ params }: P) {
  const { section, chapter, set } = await params;
  const n = Number(set);
  const info = getChapterInfo(section, chapter);
  const content = getContent(section, chapter);
  const s = getSet(section, chapter, n);
  const plan = SET_PLAN.find((p) => p.n === n);
  if (!info || !content || !s || !plan) notFound();
  // Strip the internal creation log before sending questions to the browser.
  const questions: PublicQuestion[] = s.questions.map((q) =>
    q.type === "mcq"
      ? { id: q.id, type: "mcq", difficulty: q.difficulty, stem: q.stem, options: q.options, answer: q.answer, solution: q.solution }
      : { id: q.id, type: "tita", difficulty: q.difficulty, stem: q.stem, answer: q.answer, unit: q.unit, plain: q.plain, solution: q.solution },
  );
  const nextPlan = SET_PLAN.find((p) => p.n === n + 1);
  const next = nextPlan ? { href: setUrl(section, chapter, nextPlan.n), label: `Set ${nextPlan.n} (${nextPlan.label})`, ready: !!getSet(section, chapter, nextPlan.n) } : undefined;
  const hub = `${chapterUrl(section, chapter)}/test`;
  return (
    <div className="mx-auto my-6 max-w-3xl">
      <p className="text-sm font-semibold text-brand print:hidden">
        <Link href="/cat/topic-map">CAT topic map</Link> › {info.section.code} › {content.note ? <Link href={chapterUrl(section, chapter)}>{info.chapter.name}</Link> : info.chapter.name} › <Link href={hub}>Sets</Link>
      </p>
      <h1 className="headline mt-1 text-3xl font-bold sm:text-4xl">{info.chapter.name}: Set {plan.n}</h1>
      <p className="mt-2 mb-5 text-muted print:hidden">{plan.label} · {plan.aim}. Original questions written for Pexeta Academy.</p>
      <TestRunner
        key={n}
        questions={questions}
        minutes={plan.minutes}
        title={`CAT ${info.section.code} · ${info.chapter.name} · Set ${plan.n} (${plan.label})`}
        storageKey={`${section}/${chapter}/${n}`}
        next={next}
        nextAt={NEXT_SET_AT}
        hubHref={hub}
      />
    </div>
  );
}
