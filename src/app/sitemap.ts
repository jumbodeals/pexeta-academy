import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CAT_CHECKED } from "@/lib/cat";
import { CONTENT, chapterUrl, setUrl } from "@/lib/content";
import { anySetReviewed, isNoteReviewed, isSetReviewed } from "@/lib/content/reviewed";
import { BLOG_CATEGORIES, BLOG_POSTS, blogCategoryUrl, blogUrl, postsIn } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cat", "/cat/topic-map", "/cat/updates", "/about", "/editorial-policy", "/author/balasubramanian-va", "/contact", "/privacy", "/terms", "/disclaimer"];
  const base = pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: p.startsWith("/cat") ? CAT_CHECKED : undefined }));
  const chapters = CONTENT.flatMap((c) => {
    const u = `${SITE_URL}${chapterUrl(c.section, c.chapter)}`;
    const out: MetadataRoute.Sitemap = [];
    // Only what has been marked OK in the review docs (lib/content/reviewed.ts).
    if (c.note && isNoteReviewed(c.section, c.chapter)) out.push({ url: u, lastModified: c.note.dateModified });
    if (c.sets?.length && anySetReviewed(c.section, c.chapter)) {
      out.push({ url: `${u}/test` });
      for (const st of c.sets) if (isSetReviewed(c.section, c.chapter, st.n)) out.push({ url: `${SITE_URL}${setUrl(c.section, c.chapter, st.n)}` });
    }
    return out;
  });
  const blog: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/blog` },
    ...BLOG_CATEGORIES.filter((c) => postsIn(c.slug).length > 0).map((c) => ({ url: `${SITE_URL}${blogCategoryUrl(c.slug)}` })),
    ...BLOG_POSTS.map((p) => ({ url: `${SITE_URL}${blogUrl(p.slug)}`, lastModified: p.dateModified })),
  ];
  return [...base, ...chapters, ...blog];
}
