import type { MetadataRoute } from "next";
import { siteUrl, programs, news } from "@/lib/site";

export const dynamic = "force-static";
const paths = ["", "/about", "/programs", "/events", "/news", "/gallery", "/donate", "/get-involved", "/contact", "/privacy", ...programs.map((p) => `/programs/${p.slug}`), ...news.map((n) => `/news/${n.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${siteUrl}${p}/`, lastModified: new Date() }));
}
