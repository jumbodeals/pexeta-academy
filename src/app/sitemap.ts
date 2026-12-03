import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CAT_CHECKED } from "@/lib/cat";
import { CONTENT, chapterUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cat", "/cat/topic-map", "/cat/updates", "/about", "/editorial-policy", "/author/balasubramanian-va", "/contact", "/privacy", "/terms", "/disclaimer"];
  const base = pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: p.startsWith("/cat") ? CAT_CHECKED : undefined }));
  const chapters = CONTENT.flatMap((c) => {
    const u = `${SITE_URL}${chapterUrl(c.section, c.chapter)}`;
    const out: MetadataRoute.Sitemap = [];
    if (c.note) out.push({ url: u, lastModified: c.note.dateModified });
    if (c.test) out.push({ url: `${u}/test` });
    return out;
  });
  return [...base, ...chapters];
}
