/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/Marquee-B43hGCaA.js
 * Probable original path: src/components/Marquee.tsx ("use client")
 */
import { t as e } from "./react-DJibUF-Z.js";
import { t } from "./jsx-runtime-7_pICZxP.js";
import { t as n } from "./proxy-D6U_lNvb.js";
e();
var r = t();
function i({ text: e }) {
  let t = [, , , , , ,].fill(e).join(` ✦ `);
  return (0, r.jsx)(`div`, {
    className: `w-full overflow-hidden border-y border-black bg-white text-black py-4 flex whitespace-nowrap`,
    children: (0, r.jsxs)(n.div, {
      className: `flex shrink-0 w-max font-light text-xl md:text-2xl tracking-[0.2em] uppercase`,
      animate: { x: [`0%`, `-50%`] },
      transition: { repeat: 1 / 0, ease: `linear`, duration: 30 },
      children: [
        (0, r.jsxs)(`span`, { className: `pr-8`, children: [t, ` ✦`] }),
        (0, r.jsxs)(`span`, { className: `pr-8`, children: [t, ` ✦`] }),
      ],
    }),
  });
}
export { i as default };
