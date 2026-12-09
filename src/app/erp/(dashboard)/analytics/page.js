/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-CJ6QIUuw.js
 * Probable original path: src/app/erp/(dashboard)/analytics/page.tsx
 */
import { r as e } from "./rolldown-runtime-hePW80VL.js";
import { t } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~jq6rq2kl-DuqsB0SW.js";
import { a as n } from "./server-Dc7u9170.js";
import { t as r } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { getAnalyticsData as i } from "./actions-rgaKXZc1.js";
var a = n(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `56842e5d0009`,
    `default`,
  ),
  o = e(t(), 1),
  s = r(),
  c = 300;
async function l({ searchParams: e }) {
  let t = null,
    n = await e,
    r = {
      dateRange: typeof n?.range == `string` ? n.range : void 0,
      device: typeof n?.device == `string` ? n.device : void 0,
      country: typeof n?.country == `string` ? n.country : void 0,
    };
  try {
    t = await i(r);
  } catch (e) {
    console.error(`Failed to load analytics data:`, e);
  }
  return (0, s.jsxs)(`div`, {
    className: `flex flex-col min-h-full`,
    children: [
      (0, s.jsx)(`header`, {
        className: `flex justify-between items-center px-8 py-5 md:px-12 md:py-6 border-b border-black bg-white sticky top-0 z-10`,
        children: (0, s.jsxs)(`div`, {
          children: [
            (0, s.jsx)(`h1`, {
              className: `text-2xl md:text-3xl font-bold tracking-tighter uppercase leading-none`,
              children: `Analytics`,
            }),
            (0, s.jsx)(`p`, {
              className: `text-[10px] font-bold tracking-[0.2em] uppercase mt-2 opacity-50`,
              children: `Traffic & Engagement`,
            }),
          ],
        }),
      }),
      (0, s.jsx)(`div`, {
        className: `flex-1 p-8 md:p-12 flex flex-col gap-12 bg-gray-50/50`,
        children: t
          ? (0, s.jsx)(o.Suspense, {
              fallback: (0, s.jsx)(`div`, {
                className: `font-mono text-center opacity-50 uppercase tracking-widest text-xs`,
                children: `Loading Dashboard...`,
              }),
              children: (0, s.jsx)(a, { data: t }),
            })
          : (0, s.jsxs)(`div`, {
              className: `flex-1 flex flex-col items-center justify-center p-12 text-center text-red-500 font-bold uppercase tracking-widest border border-red-500 bg-red-50`,
              children: [
                (0, s.jsx)(`p`, { children: `Analytics Offline` }),
                (0, s.jsx)(`p`, {
                  className: `text-xs opacity-50 mt-2 text-black`,
                  children: `Ensure Google Analytics service account is configured.`,
                }),
              ],
            }),
      }),
    ],
  });
}
export { l as default, c as revalidate };
