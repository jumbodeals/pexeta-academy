import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import EditorBox from "@/components/EditorBox";
import NoteBody from "@/components/NoteBody";
import Sources from "@/components/Sources";
import { CONTENT, chapterUrl, getChapterInfo, getContent } from "@/lib/content";
import { fmtDate } from "@/lib/cat";
import { AUTHOR_URL, EDITOR, SITE_URL } from "@/lib/site";
import { isNoteReviewed, NOINDEX } from "@/lib/content/reviewed";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONTENT.filter((c) => c.note).map((c) => ({ section: c.section, chapter: c.chapter }));
}

type P = { params: Promise<{ section: string; chapter: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { section, chapter } = await params;
  const note = getContent(section, chapter)?.note;
  if (!note) return {};
  return { title: note.titleTag, description: note.metaDescription, alternates: { canonical: chapterUrl(section, chapter) }, ...(isNoteReviewed(section, chapter) ? {} : NOINDEX) };
}

export default async function ChapterNote({ params }: P) {
  const { section, chapter } = await params;
  const content = getContent(section, chapter);
  const info = getChapterInfo(section, chapter);
  if (!content?.note || !info) notFound();
  const note = content.note;
  const url = chapterUrl(section, chapter);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.metaDescription,
    datePublished: note.datePublished,
    dateModified: note.dateModified,
    author: { "@type": "Person", name: EDITOR.name, url: `${SITE_URL}${AUTHOR_URL}` },
    mainEntityOfPage: `${SITE_URL}${url}`,
  };

  const ready = content.sets?.length ?? 0;
  const TestCta = () => ready ? (
    <div className="not-prose my-8 flex flex-col items-start gap-3 rounded-2xl bg-gradient-to-br from-indigo-800 to-violet-600 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-lg font-bold">Practise {info.chapter.name.toLowerCase()}: 7 graded sets</p>
        <p className="text-sm text-indigo-100">10 original questions per set, from easy to CAT level · {ready} of 7 sets ready · worked solutions</p>
      </div>
      <Link href={`${url}/test`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-brand-dark" style={{ textDecoration: "none" }}>
        <ClipboardCheck size={18} /> Start practising
      </Link>
    </div>
  ) : null;

  return (
    <article className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm font-semibold text-brand">
        <Link href="/cat/topic-map" style={{ textDecoration: "none" }}>CAT topic map</Link> › {info.section.code} › {info.group.name}
      </p>
      <h1 className="headline text-3xl font-bold sm:text-4xl">{note.title}</h1>
      <EditorBox date={note.dateModified} />
      <p className="text-lg">{note.intro}</p>
      <NoteBody blocks={note.body} />
      <TestCta />
      {note.sources.length > 0 && <Sources items={note.sources} checked={fmtDate(note.dateModified)} />}
    </article>
  );
}
