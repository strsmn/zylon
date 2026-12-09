/**
 * Shared Supabase client (server side).
 *
 * RECOVERED from deployed module `supabase-MfVVTQGY.js`, rewritten clean.
 * The deployed bundle had the URL/key inlined at build time; this template
 * reads them from the environment instead.
 *
 * Original path: src/lib/supabase.ts
 */
import { createClient } from "@supabase/supabase-js";

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  throw new Error("NEXT_PUBLIC_SUPABASE_URL is not set");
}
if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not set");
}

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
