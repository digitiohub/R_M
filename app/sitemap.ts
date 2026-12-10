import type { MetadataRoute } from "next";
import { posts } from "./content/blog";
import { landings } from "./content/landings";

// Fixed date: a "now" lastModified would claim every page changed on every crawl. Bump when page content changes.
const lastModified = new Date("2026-12-10");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.retentionmax.in";
  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/free-retention-audit`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...landings.map(l => ({ url: `${base}/${l.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/blog`, lastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified, changeFrequency: "yearly", priority: 0.2 },
    ...posts.map(p => ({ url: `${base}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
