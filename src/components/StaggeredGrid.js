/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/StaggeredGrid-BHdSzLfL.js
 * Probable original path: src/components/StaggeredGrid.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { t as r } from "./proxy-D6U_lNvb.js";
var i = e(t(), 1),
  a = n();
function o({ children: e }) {
  let t = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } },
    n = {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: `easeOut` } },
    };
  return (0, a.jsx)(r.div, {
    variants: t,
    initial: `hidden`,
    whileInView: `visible`,
    viewport: { once: !0, margin: `-100px` },
    className: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 bg-black gap-px border-b border-black`,
    children: i.Children.toArray(e).map((e, t) =>
      (0, a.jsx)(r.div, { variants: n, className: `bg-white`, children: e }, t),
    ),
  });
}
export { o as default };
