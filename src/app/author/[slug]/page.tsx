import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EDITOR, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return [{ slug: EDITOR.slug }];
}

export const metadata: Metadata = {
  title: `${EDITOR.name}, Editor`,
  description: `${EDITOR.name}, ${EDITOR.credentials}. Writes and reviews the exam guides on Pexeta Academy.`,
  alternates: { canonical: `/author/${EDITOR.slug}` },
};

export default async function Author({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== EDITOR.slug) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: EDITOR.name,
    jobTitle: EDITOR.role,
    image: `${SITE_URL}${EDITOR.photo}`,
    url: `${SITE_URL}/author/${EDITOR.slug}`,
    sameAs: EDITOR.sameAs,
    alumniOf: EDITOR.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.where })),
  };
  return (
    <div className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex items-center gap-5">
        <Image src={EDITOR.photo} alt={EDITOR.name} width={112} height={112} className="h-28 w-28 rounded-full object-cover" />
        <div>
          <h1 className="headline text-3xl font-bold">{EDITOR.name}</h1>
          <p className="text-muted">{EDITOR.role}, Pexeta Academy</p>
        </div>
      </div>
      <p>{EDITOR.bio}</p>
      <h2>Education</h2>
      <ul>{EDITOR.education.map((e) => <li key={e.what}><strong>{e.what}</strong>, {e.where}</li>)}</ul>
      <h2>Roles</h2>
      <ul>{EDITOR.roles.map((r) => <li key={r}>{r}</li>)}</ul>
      <p><a href={EDITOR.sameAs[0]} target="_blank" rel="noopener noreferrer">LinkedIn profile</a> · <Link href="/editorial-policy">How we write questions and notes</Link></p>
    </div>
  );
}
