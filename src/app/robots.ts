import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/applications/", "/settings/", "/follow-ups/", "/reminders/", "/auth/", "/api/"] },
      { userAgent: "OAI-SearchBot", allow: "/" },
    ],
    sitemap: "https://careerdex.in/sitemap.xml",
    host: "https://careerdex.in",
  };
}
