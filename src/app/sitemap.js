/**
 * sitemap.xml route (Next.js MetadataRoute.Sitemap).
 *
 * RECOVERED from the inline sitemap route compiled into the Worker entry
 * module; rewritten clean. The deployed build hardcoded the production domain;
 * this template reads it from NEXT_PUBLIC_SITE_URL.
 *
 * Original path: src/app/sitemap.ts
 */
import { supabase } from "@/lib/supabase";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap() {
  const { data: frames } = await supabase
    .from("frames")
    .select("id, collection, created_at");

  const frameEntries = (frames || []).map((f) => ({
    url: `${SITE_URL}/frames/${f.collection}/${f.id}`,
    lastModified: f.created_at ? new Date(f.created_at) : new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const { data: collections } = await supabase
    .from("collections")
    .select("slug, created_at");

  const collectionEntries = (collections || []).map((c) => ({
    url: `${SITE_URL}/frames/${c.slug}`,
    lastModified: c.created_at ? new Date(c.created_at) : new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/frames/search`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/customize`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...collectionEntries,
    ...frameEntries,
  ];
}
