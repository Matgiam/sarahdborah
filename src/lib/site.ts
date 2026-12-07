/** The domain the site is served from once it goes live. */
const PRODUCTION_URL = "https://www.sarahdborah.com";

/**
 * Canonical origin for metadata, sitemap, robots and structured data.
 *
 * Precedence:
 *  1. NEXT_PUBLIC_SITE_URL — set this in Vercel once the domain is attached.
 *  2. Vercel preview deployments use their own URL, so previews never claim
 *     the production domain as canonical (robots.ts also blocks indexing).
 *  3. Any other production build falls back to the real domain — never
 *     localhost, which would ship broken canonical and og:image URLs.
 *  4. Local development.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NODE_ENV === "production"
      ? PRODUCTION_URL
      : "http://localhost:3000");
