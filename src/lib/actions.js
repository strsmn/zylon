/**
 * searchFrames — shared server action used by the navbar search across all
 * public pages.
 *
 * RECOVERED from deployed module `search-rjBRaeR0.js`, rewritten clean.
 * Original path: src/lib/actions.ts
 */
"use server";

import { supabase } from "@/lib/supabase";

export async function searchFrames(term) {
  if (!term || term.trim() === "") return [];

  const { data, error } = await supabase
    .from("frames")
    .select("id, title, price, collection, image_path")
    .ilike("title", `%${term}%`)
    .limit(5);

  if (error) {
    console.error("Error searching frames:", error);
    return [];
  }
  return data || [];
}
