/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/EthosScroll-C94JwMXD.js
 * Probable original path: src/components/EthosScroll.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { t as r } from "./proxy-D6U_lNvb.js";
import { n as i, t as a } from "./use-transform-CfksHAXV.js";
var o = e(t(), 1),
  s = n();
function c() {
  let e = (0, o.useRef)(null),
    { scrollYProgress: t } = i({ target: e, offset: [`start 70%`, `end 70%`] }),
    n =
      `We redefine how you display your passion. Gallery quality, hand assembled, meticulously crafted.`.split(
        ` `,
      );
  return (0, s.jsx)(`section`, {
    ref: e,
    className: `w-full min-h-screen flex items-center justify-center bg-black border-b border-white/20 py-32 px-6 md:px-12`,
    children: (0, s.jsx)(`div`, {
      className: `max-w-6xl mx-auto flex flex-wrap gap-x-4 gap-y-2 md:gap-x-8 md:gap-y-4 justify-center`,
      children: n.map((e, i) => {
        let o = i / n.length,
          c = o + 1 / n.length,
          l = a(t, [o, c], [`#333333`, `#ffffff`]);
        return (0, s.jsx)(
          r.span,
          {
            style: { color: l },
            className: `text-3xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase leading-none`,
            children: e,
          },
          i,
        );
      }),
    }),
  });
}
export { c as default };
