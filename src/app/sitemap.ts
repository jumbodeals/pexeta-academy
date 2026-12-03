import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { CAT_CHECKED } from "@/lib/cat";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/cat", "/cat/topic-map", "/cat/updates", "/about", "/editorial-policy", "/author/balasubramanian-va", "/contact", "/privacy", "/terms", "/disclaimer"];
  return pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: p.startsWith("/cat") ? CAT_CHECKED : undefined }));
}
