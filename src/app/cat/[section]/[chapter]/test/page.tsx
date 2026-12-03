import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TestRunner, { type PublicQuestion } from "@/components/TestRunner";
import { CONTENT, chapterUrl, getChapterInfo, getContent } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTENT.filter((c) => c.test).map((c) => ({ section: c.section, chapter: c.chapter }));
}

type P = { params: Promise<{ section: string; chapter: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { section, chapter } = await params;
  const info = getChapterInfo(section, chapter);
  const test = getContent(section, chapter)?.test;
  if (!info || !test) return {};
  return {
    title: `${info.chapter.name} test for CAT: ${test.questions.length} questions with solutions`,
    description: `A free, timed ${info.chapter.name.toLowerCase()} test for CAT ${info.section.code}: ${test.questions.length} original questions with CAT-style marking and worked solutions.`,
    alternates: { canonical: `${chapterUrl(section, chapter)}/test` },
  };
}

export default async function ChapterTest({ params }: P) {
  const { section, chapter } = await params;
  const info = getChapterInfo(section, chapter);
  const content = getContent(section, chapter);
  if (!info || !content?.test) notFound();
  // Strip the internal creation log before sending questions to the browser.
  const questions: PublicQuestion[] = content.test.questions.map((q) =>
    q.type === "mcq"
      ? { id: q.id, type: "mcq", difficulty: q.difficulty, stem: q.stem, options: q.options, answer: q.answer, solution: q.solution }
      : { id: q.id, type: "tita", difficulty: q.difficulty, stem: q.stem, answer: q.answer, unit: q.unit, solution: q.solution },
  );
  return (
    <div className="mx-auto my-6 max-w-3xl">
      <p className="text-sm font-semibold text-brand print:hidden">
        <Link href="/cat/topic-map">CAT topic map</Link> › {info.section.code} › {content.note ? <Link href={chapterUrl(section, chapter)}>{info.chapter.name}</Link> : info.chapter.name}
      </p>
      <h1 className="headline mt-1 text-3xl font-bold sm:text-4xl">{info.chapter.name}: chapter test</h1>
      <p className="mt-2 mb-5 text-muted print:hidden">Original questions written for Pexeta Academy. {content.note && <>New to the topic? <Link href={chapterUrl(section, chapter)} className="text-brand underline">Read the note first</Link>.</>}</p>
      <TestRunner questions={questions} minutes={content.test.minutes} title={`CAT ${info.section.code} · ${info.chapter.name} chapter test`} />
    </div>
  );
}
