/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/ListingsFilter-BUc2QzSz.js
 * Probable original path: src/components/ListingsFilter.tsx
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { i as n, r } from "./navigation-Dvq624AZ.js";
import { t as i } from "./jsx-runtime-7_pICZxP.js";
import { t as a } from "./MagnifyingGlass.es-BJ9tPQDX.js";
var o = e(t(), 1),
  s = i();
function c({ collections: e }) {
  let t = r(),
    i = n(),
    [c, l] = (0, o.useTransition)(),
    u = i.get(`search`) || ``,
    d = i.get(`collection`) || ``;
  function f(e, n) {
    let r = new URLSearchParams(i.toString());
    (n ? r.set(e, n) : r.delete(e),
      l(() => {
        t.push(`/erp?${r.toString()}`);
      }));
  }
  return (0, s.jsxs)(`div`, {
    className: `flex flex-col md:flex-row gap-4 mb-6`,
    children: [
      (0, s.jsxs)(`div`, {
        className: `relative flex-1`,
        children: [
          (0, s.jsx)(a, {
            className: `absolute left-4 top-1/2 -translate-y-1/2 opacity-50`,
            size: 18,
            weight: `bold`,
          }),
          (0, s.jsx)(`input`, {
            type: `text`,
            placeholder: `Search by title...`,
            defaultValue: u,
            onChange: (e) => {
              f(`search`, e.target.value);
            },
            className: `w-full border border-black pl-12 pr-4 py-3 outline-none text-xs font-bold tracking-widest uppercase focus:ring-2 focus:ring-black/20`,
          }),
        ],
      }),
      (0, s.jsxs)(`select`, {
        defaultValue: d,
        onChange: (e) => f(`collection`, e.target.value),
        className: `border border-black px-4 py-3 outline-none text-xs font-bold tracking-widest uppercase cursor-pointer focus:ring-2 focus:ring-black/20 md:w-64`,
        children: [
          (0, s.jsx)(`option`, { value: ``, children: `ALL COLLECTIONS` }),
          e?.map((e) => (0, s.jsx)(`option`, { value: e.slug, children: e.name }, e.id)),
        ],
      }),
    ],
  });
}
export { c as default };
