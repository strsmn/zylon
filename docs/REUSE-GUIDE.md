# Reuse guide

How to put this template to work: run it as-is, port pieces of it into your
own project, or use it as a reference implementation for Next.js-on-Workers
patterns (Supabase auth middleware, server actions, GA4-on-Workers, ISR).

## 1. Understand what "recovered source" means

Two kinds of code live in `src/`:

1. **Clean rewrites** — libs, server actions, middleware, layouts, robots,
   sitemap, the revalidate route. These are idiomatic, drop-in ready, and
   semantically identical to what was deployed. Copy them freely.
2. **De-minified modules** — the larger pages and components (marked by the
   `RECOVERED SOURCE` header naming their deployed module). Formatting and
   semantics are exact; *variable names are compiler-generated* and imports
   point at bundle chunks (e.g. `./server-DhhxVOn4.js`), so these files are
   **reading/porting material, not directly buildable modules**.

Recommended workflow: scaffold a fresh vinext project, then port pages and
components from this repo into it (see §3). The clean modules can be copied
verbatim with only import-path adjustments.

## 2. Scaffold a fresh project

```bash
npm create cloudflare@latest my-store -- --template=vinext
cd my-store
npm install @supabase/supabase-js zod recharts lenis motion \
            three @react-three/fiber @phosphor-icons/react firebase
```

Copy from this repo:

| Copy | Where | Adjust |
|---|---|---|
| `src/lib/*` | verbatim | import paths (`@/lib/…`) |
| `src/middleware.js` | verbatim | — |
| `src/app/robots.js`, `sitemap.js` | verbatim | — |
| `src/app/api/revalidate/` | verbatim | — |
| ERP route group `src/app/erp/**` | page by page | re-point chunk imports (see §3) |
| `src/components/**` | as needed | re-point chunk imports |
| `db/schema.sql` | run in Supabase | — |
| `wrangler.jsonc` bindings block | merge into yours | KV namespace id |

## 3. Porting the de-minified files

Every de-minified file imports runtime helpers from hashed bundle chunks.
When porting, replace those imports with the real packages. The mapping used
by the original build:

| Bundle import | Real import |
|---|---|
| `./server-DhhxVOn4.js` → `t` (client factory) | `createClient` from `@supabase/supabase-js` (via `@/lib/supabase`) |
| `./server-Dc7u9170.js` → `o` (action register), `a` (client-ref factory) | dropped — `"use server"` + direct imports in idiomatic code |
| `./framework~…-*.js` → `t` | `react/jsx-runtime` (JSX pragma) |
| `./link-DuiSE6Qm.js` → `t` | `next/link` |
| `./cache-WSl5owQ5.js` → `t`/`n`/`r` | `revalidatePath` / `redirect` from `next/cache` / `next/navigation` |
| `./navigation-server-*.js`, `navigation-context-state-*.js` | `next/navigation` (`redirect`, `notFound`, …) |
| `./react-DJibUF-Z.js`, `./jsx-runtime-*.js` | `react` |
| `./react-dom-DBlFDJdC.js` | `react-dom` |
| `./proxy-D6U_lNvb.js`, `./use-transform-*.js`, `./with-selector-*.js` | `motion/react` (`useScroll`, `useTransform`, `motion` proxy) |
| `./react-three-fiber.esm-*.js` | `@react-three/fiber` |
| `./Tooltip-*.js`, `./use-transform-*.js` (SSR tree) | recharts / three internals — prefer re-importing from the package |
| `./AddToCartButton-*.js`, `./CartContext-*.js`, … | your own `@/components/*` after porting |
| `./{IconName}.es-*.js` | `@phosphor-icons/react` (re-export the icon; `IconBase`/`SSRBase` are its internals) |
| `./index.edge-*.js`, `media/*.wasm` | `next/og` `ImageResponse` (satori+resvg provided by vinext) |
| `./supabase-MfVVTQGY.js` | `@/lib/supabase` |

In practice: copy the file, delete the chunk import block, add the real
imports, then let TypeScript/your editor drive renaming the minified
identifiers as you adapt the JSX (`jsx(...)` calls map 1:1 to JSX syntax;
`(0, t.jsx)("div", { className: …, children: … })` is `<div className=…>…</div>`).

## 4. Components catalog

| Component | What it is | Reuse notes |
|---|---|---|
| `Customizer.js` | 3D frame customizer (R3F) — mat color, frame style, live preview | the largest client module; pairs with `/customize` |
| `Navbar.js` | Sticky nav w/ live frame search (calls `searchFrames` server action) | depends on `CartContext` |
| `CartContext.js` / `CartDrawer.js` | client-side cart (localStorage-grade, checkout deep-links to WhatsApp) | WhatsApp fallback number is a placeholder — set yours |
| `HeroParallax.js`, `FeaturedParallax.js`, `EthosScroll.js`, `ProcessSection.js`, `StaggeredGrid.js`, `Marquee.js`, `CategoryHover.js`, `BannerClient.js` | marketing sections | motion + useParallax hook included |
| `Preloader.js` | boot animation (three.js) | |
| `LenisProvider.js` | Lenis smooth-scroll wrapper | |
| `Sidebar.js` | ERP navigation shell | |
| `AnalyticsDashboard.js`, `AnalyticsChart.js` | GA4 dashboards (Recharts) | feed with `getAnalyticsData()` |
| `FrameForm.js`, `DeleteWarningModal.js`, `ListingsFilter.js` | ERP forms | |
| `FirebaseAnalytics.js` | GA-in-the-browser via Firebase SDK | env-driven; disabled when env unset |
| `ZylonLogo.js` | inline SVG wordmark | rebrand me |
| `useParallax.js` | motion-based parallax hook | tiny, handy |
| `icons/*` | Phosphor icon builds | reference only — import from `@phosphor-icons/react` |

## 5. Environment variables

See [.env.example](../.env.example) for the full annotated list. Minimum to
boot: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Optional:
`NEXT_PUBLIC_SITE_URL` (SEO routes), `NEXT_PUBLIC_FIREBASE_*` (browser
analytics), `GOOGLE_*` + `REVALIDATION_SECRET` (server secrets →
`.dev.vars` locally, `wrangler secret put` in production).

## 6. Rebranding

- **Name/logo:** `src/components/ZylonLogo.js` (inline SVG paths), page
  metadata (`title`/`description` objects in each `page.js`), `Zylon Studio`
  strings in copy, `public/announcement_banner_strip_bg.svg` + banner text in
  `site_settings`.
- **Fonts:** the original used Lora (vinext/font wiring lives in the root
  layout — see docs/RECOVERY.md §limitations).
- **Colors/spacing:** Tailwind utilities are inline in the JSX calls; the
  design system is black/white with thin borders (`border-black`, `bg-white`),
  accent `#11E5D7`.
- **Legal pages:** `src/app/(main)/legal/*` — replace with your own policies.

## 7. Limitations to know about

- No original TypeScript sources, tests, or lockfile were recoverable;
  dependency pins in `package.json` are current known-good majors, not the
  original build's exact versions.
- The root layout and the `(main)` public layout compiled into a shared
  framework chunk in the deployed bundle and could not be separated into
  standalone files; write your own (fonts, `<html>`, global providers —
  straightforward) or consult the formatted reference linked in
  docs/RECOVERY.md.
- Lead *creation* was never part of the Worker (rows appear from outside);
  the schema ships with the insert policy commented out for you to enable.
- Minified identifiers: expect names like `e`, `t`, `Nr` in the big files.
  The structure and behavior are intact; names are not meaningful.
