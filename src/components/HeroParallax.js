/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/HeroParallax-C7RsjOmD.js
 * Probable original path: src/components/HeroParallax.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { t as r } from "./react-dom-DBlFDJdC.js";
import { t as i } from "./utils-CozkT9wq.js";
import { t as a } from "./proxy-D6U_lNvb.js";
import { t as o } from "./hooks-LpCBbHzC.js";
var s = e(t(), 1),
  c = e(r(), 1),
  l = n();
function u() {
  let e = i(`cars/precision-engineered-porsche-911-gt3-r.jpeg`);
  (0, c.preload)(e, { as: `image` });
  let t = (0, s.useRef)(null),
    { y: n, opacity: r } = o({
      ref: t,
      offset: [`start start`, `end start`],
      yRange: [`0%`, `50%`],
      opacityRange: [0.1, 0],
    });
  return (0, l.jsxs)(`section`, {
    ref: t,
    className: `relative w-full h-[70vh] md:h-[90vh] flex flex-col justify-center items-center border-b border-black px-4 bg-white overflow-hidden`,
    children: [
      (0, l.jsxs)(`h1`, {
        className: `flex flex-col items-center select-none z-10`,
        children: [
          (0, l.jsx)(`span`, {
            className: `text-[18vw] leading-none font-bold tracking-tighter text-black uppercase text-center block`,
            children: `ZYLON`,
          }),
          (0, l.jsx)(`span`, {
            className: `text-[15vw] leading-none font-light tracking-tighter text-black uppercase mt-[-4vw] text-center block`,
            children: `STUDIO`,
          }),
        ],
      }),
      (0, l.jsx)(a.div, {
        style: { y: n, opacity: r, backgroundImage: `url(${e})` },
        className: `absolute inset-0 w-full h-[120%] bg-cover bg-center bg-no-repeat grayscale pointer-events-none origin-top`,
      }),
      (0, l.jsxs)(`div`, {
        className: `absolute bottom-10 left-6 md:left-10 flex flex-col items-center gap-3 z-20`,
        children: [
          (0, l.jsx)(`style`, {
            children: `
           @keyframes scroll-wheel {
             0% { transform: translateY(0); opacity: 1; }
             100% { transform: translateY(12px); opacity: 0; }
           }
           .animate-scroll-wheel {
             animation: scroll-wheel 1.5s cubic-bezier(0.15, 0.41, 0.69, 0.94) infinite;
           }
         `,
          }),
          (0, l.jsx)(`div`, {
            className: `w-6 h-9.5 rounded-full border-[1.5px] border-black flex justify-center pt-2 opacity-70`,
            children: (0, l.jsx)(`div`, {
              className: `w-0.5 h-1.5 bg-black rounded-full animate-scroll-wheel`,
            }),
          }),
          (0, l.jsx)(`span`, {
            className: `text-[9px] tracking-[0.3em] font-bold uppercase text-black mt-1`,
            children: `Scroll Down`,
          }),
        ],
      }),
    ],
  });
}
export { u as default };
