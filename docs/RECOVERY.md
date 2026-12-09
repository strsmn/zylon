# Recovery provenance

This codebase is a **recovery of a production Cloudflare Worker**, not a
backup of the original repository. This document records what was recovered,
how, what was reconstructed, and what the template does differently from the
deployed original.

## The original deployment

- One Cloudflare Worker (fetch handler only, no cron), built from a
  Next.js App Router project with **vinext**, deployed via wrangler.
- Bindings: a KV namespace used as the vinext ISR cache, Cloudflare Images,
  Workers Static Assets, version metadata, and three secret bindings for a
  Google Analytics service account. Node compat flag on.
- Live on a workers.dev subdomain and a custom domain, with a prerendered 404
  and DB-driven routes.

## Method (all read-only)

1. `wrangler init --from-dash` produced only a Hello-World template — no real
   code — so recovery went through the Workers REST API instead.
2. `GET …/workers/scripts/{name}` returned the deployed script as a
   **multipart payload of 185 ES modules** (the full bundle, byte-exact):
   the worker entry, the vinext SSR runtime, Next.js runtime chunks, the
   app's pages/actions/components, two WASM binaries (satori/resvg for
   `ImageResponse`), and a prerendered 404 page.
3. The settings/deployments/domains endpoints supplied the complete runtime
   configuration: bindings, compatibility date/flags, asset cache rules,
   workers.dev status, custom domain, and version history.
4. **No source maps existed** — not embedded in any module, not on any
   sourcemap endpoint. Recovery therefore proceeded by reversing the bundle:
   - The vinext asset manifests inside the bundle enumerated every client
     chunk URL; those were fetched from the live deployment to recover the
     browser-side build (chunks, CSS, fonts, favicon).
   - The route table, server-action registry, and module→source mapping were
     extracted from the worker entry module.
   - Each application module was classified as app code vs vendored runtime,
     formatted, and placed at its inferred original path.
5. A `wrangler deploy --dry-run` against the recovered tree rebuilt the
   exact deployed bundle (all modules and bindings resolving), verifying the
   recovery was complete and deployable.

## What you are looking at

- **Exact:** all application logic — routes, server actions, components,
  middleware behavior, SEO routes, the GA4 Data API client, the Supabase
  queries and storage flows, the 3D customizer, the ERP flows.
- **Reconstructed:** file/folder structure (from the route/action manifests),
  identifier names inside the large de-minified files (compiler-generated),
  dependency version pins (current known-good majors).
- **Not recoverable:** the original secret values (never downloadable), the
  original TypeScript sources/formatting, the root and `(main)` layouts
  (compiled into a shared runtime chunk in the deployed bundle — write your
  own: `<html>` shell, fonts, global providers).

## Cleansing for publication

The deployed Worker contained build-time-inlined values that do not belong in
a public template. They were removed or env-ized:

| Originally inlined | Now |
|---|---|
| Supabase project URL + anon key (in ~10 modules) | `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` (read in `src/lib/supabase.js`, `src/middleware.js`) |
| Firebase web config incl. API key, project id, app id, measurement id | `NEXT_PUBLIC_FIREBASE_*`; analytics disabled when unset |
| Production domain (robots/sitemap) | `NEXT_PUBLIC_SITE_URL` |
| Hardcoded WhatsApp fallback number | placeholder constant (site_settings remains the source of truth) |
| Account id, deployment metadata, KV namespace id | removed / replaced with placeholders in `wrangler.jsonc` |
| The raw API payloads and byte-exact deployed bundle | kept out of the public repo (private archive), as they contain the identifiers above |

A handful of modules were rewritten from their minified form into clean,
idiomatic code during cleansing (`src/lib/*`, all server action modules,
`src/middleware.js`, the ERP dashboard layout, robots/sitemap, the revalidate
route). Their behavior is identical to the deployed versions; their shape is
opinionated (e.g. the duplicate GA4 action was deduplicated behind
`src/lib/analytics.js`).

## Known gaps

- The deployed Worker's exact npm dependency versions are unknown (no
  lockfile ships with a Worker).
- The two `loading.tsx` skeletons, prerendered 404, and file-based favicon
  were recovered; the not-found page component itself compiled into the
  shared chunk (use Next's default or write your own).
- Leads are listed/updated/deleted by the ERP, but no lead-creation code
  existed in the Worker — rows came from outside. The schema ships the
  anonymous insert policy commented out.
