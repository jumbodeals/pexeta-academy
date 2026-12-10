import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SetList, { type SetCard } from "@/components/SetList";
import { CONTENT, chapterUrl, getChapterInfo, getContent, setUrl } from "@/lib/content";
import { NEXT_SET_AT, SET_PLAN } from "@/lib/content/types";
import { anySetReviewed, NOINDEX } from "@/lib/content/reviewed";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTENT.filter((c) => c.sets?.length).map((c) => ({ section: c.section, chapter: c.chapter }));
}

type P = { params: Promise<{ section: string; chapter: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { section, chapter } = await params;
  const info = getChapterInfo(section, chapter);
  if (!info) return {};
  return {
    title: `${info.chapter.name} practice for CAT: 7 graded sets with solutions`,
    description: `Free ${info.chapter.name.toLowerCase()} practice for CAT ${info.section.code}: 7 timed sets of 10 original questions, from easy to CAT level, with worked solutions.`,
    alternates: { canonical: `${chapterUrl(section, chapter)}/test` },
    ...(anySetReviewed(section, chapter) ? {} : NOINDEX),
  };
}

export default async function ChapterSets({ params }: P) {
  const { section, chapter } = await params;
  const info = getChapterInfo(section, chapter);
  const content = getContent(section, chapter);
  if (!info || !content?.sets?.length) notFound();
  const cards: SetCard[] = SET_PLAN.map((p) => {
    const set = content.sets!.find((s) => s.n === p.n);
    const count = set?.questions.length ?? 10;
    return {
      n: p.n, label: p.label, aim: p.aim, minutes: p.minutes, questions: count, max: count * 3,
      href: set ? setUrl(section, chapter, p.n) : undefined,
      key: `${section}/${chapter}/${p.n}`,
    };
  });
  return (
    <div className="mx-auto my-6 max-w-3xl">
      <p className="text-sm font-semibold text-brand">
        <Link href="/cat/topic-map">CAT topic map</Link> › {info.section.code} › {content.note ? <Link href={chapterUrl(section, chapter)}>{info.chapter.name}</Link> : info.chapter.name}
      </p>
      <h1 className="headline mt-1 text-3xl font-bold sm:text-4xl">{info.chapter.name}: 7 practice sets</h1>
      <p className="mt-2 text-muted">
        Work through the sets in order, from easy to CAT level. Score {Math.round(NEXT_SET_AT * 100)}% or more on a set before moving to the next.
        Every question is original and has a worked solution. {content.note && <><Link href={chapterUrl(section, chapter)} className="text-brand underline">Read the note</Link> first if the topic is new.</>}
      </p>
      <p className="mt-1 mb-5 text-sm text-muted">Your best scores are kept in this browser only.</p>
      <SetList sets={cards} nextAt={NEXT_SET_AT} />
    </div>
  );
}
