/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/FeaturedParallax-MTnF6HV0.js
 * Probable original path: src/components/FeaturedParallax.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { t as r } from "./utils-CozkT9wq.js";
import { t as i } from "./proxy-D6U_lNvb.js";
import { t as a } from "./hooks-LpCBbHzC.js";
var o = e(t(), 1),
  s = n();
function c() {
  let e = r(`sports/the-greatest-lionel-messi.jpeg`),
    t = (0, o.useRef)(null),
    { y: n } = a({ ref: t, offset: [`start end`, `end start`], yRange: [`-20%`, `20%`] });
  return (0, s.jsxs)(`section`, {
    ref: t,
    className: `relative w-full h-[80vh] md:h-[120vh] overflow-hidden bg-black flex items-center justify-center border-b border-black`,
    children: [
      (0, s.jsx)(i.div, {
        style: { y: n, backgroundImage: `url(${e})` },
        className: `absolute inset-0 w-full h-[140%] bg-cover bg-center grayscale opacity-60`,
      }),
      (0, s.jsxs)(`div`, {
        className: `relative z-10 flex flex-col items-center gap-6`,
        children: [
          (0, s.jsx)(`h2`, {
            className: `text-white text-[15vw] md:text-[10vw] font-bold tracking-tighter uppercase leading-none mix-blend-difference`,
            children: `Meticulous`,
          }),
          (0, s.jsx)(`p`, {
            className: `text-white text-xs md:text-sm tracking-[0.4em] uppercase font-light`,
            children: `Every detail matters`,
          }),
        ],
      }),
    ],
  });
}
export { c as default };
