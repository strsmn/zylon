/**
 * robots.txt route (Next.js MetadataRoute.Robots).
 *
 * RECOVERED from the inline robots route compiled into the Worker entry module;
 * rewritten clean. The deployed build hardcoded the production domain; this
 * template reads it from NEXT_PUBLIC_SITE_URL.
 *
 * Original path: src/app/robots.ts
 */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/erp/", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
