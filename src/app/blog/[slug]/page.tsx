import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorBox from "@/components/EditorBox";
import NoteBody from "@/components/NoteBody";
import Sources from "@/components/Sources";
import Inline from "@/components/Inline";
import { BLOG_POSTS, blogCategoryUrl, blogUrl, getCategory, getPost } from "@/lib/blog";
import { fmtDate } from "@/lib/cat";
import { AUTHOR_URL, EDITOR, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.titleTag,
    description: p.metaDescription,
    keywords: p.keywords,
    alternates: { canonical: blogUrl(p.slug) },
    openGraph: { title: p.title, description: p.metaDescription, type: "article", url: `${SITE_URL}${blogUrl(p.slug)}` },
  };
}

export default async function BlogPostPage({ params }: P) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const cat = getCategory(p.category);
  const url = `${SITE_URL}${blogUrl(p.slug)}`;
  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.title,
      description: p.metaDescription,
      datePublished: p.datePublished,
      dateModified: p.dateModified,
      author: { "@type": "Person", name: EDITOR.name, url: `${SITE_URL}${AUTHOR_URL}` },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
      articleSection: cat?.name,
      citation: p.sources.map((s) => s.url),
    },
  ];
  if (p.faq?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  const related = BLOG_POSTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 2);

  return (
    <article className="prose-academy mx-auto my-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line sm:p-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm font-semibold text-brand">
        <Link href="/blog" style={{ textDecoration: "none" }}>Blog</Link> ›{" "}
        {cat && <Link href={blogCategoryUrl(cat.slug)} style={{ textDecoration: "none" }}>{cat.name}</Link>}
      </p>
      <h1 className="headline text-3xl font-bold sm:text-4xl">{p.title}</h1>
      <EditorBox date={p.dateModified} />
      <p className="text-lg"><Inline text={p.intro} /></p>
      <NoteBody blocks={p.body} />

      {p.faq && p.faq.length > 0 && (
        <>
          <h2 id="faq">Frequently asked questions</h2>
          {p.faq.map((f) => (
            <div key={f.q} className="my-4">
              <p className="font-bold" style={{ marginBottom: "0.25rem" }}>{f.q}</p>
              <p style={{ marginTop: 0 }}><Inline text={f.a} /></p>
            </div>
          ))}
        </>
      )}

      <Sources items={p.sources} checked={fmtDate(p.dateModified)} />

      {related.length > 0 && (
        <div className="not-prose mt-10">
          <p className="font-bold text-navy">Keep reading</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={blogUrl(r.slug)} className="rounded-xl border border-line p-4 hover:bg-paper">
                <p className="font-semibold leading-snug">{r.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
