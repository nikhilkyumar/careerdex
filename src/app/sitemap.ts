import type { MetadataRoute } from "next";

const base = "https://careerdex.in";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/privacy", "/terms", "/blog", "/blog/job-search-tracker-that-works", "/blog/follow-up-without-the-awkwardness"]
    .map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly", priority: path === "" ? 1 : 0.7 }));
}
