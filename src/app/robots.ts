import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Keep preview deployments out of search results.
  const isProduction =
    process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

  return {
    rules: isProduction
      ? { userAgent: "*", allow: "/", disallow: "/admin" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
