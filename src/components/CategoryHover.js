/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/CategoryHover-Bi5kfouP.js
 * Probable original path: src/components/CategoryHover.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import r from "./image-C8DxPJxa.js";
import { t as i } from "./link-NLZnwQ_I.js";
import { t as a } from "./utils-CozkT9wq.js";
var o = e(t(), 1),
  s = n();
function c() {
  let [e, t] = (0, o.useState)(null);
  return (0, s.jsxs)(`section`, {
    className: `flex flex-col w-full border-b border-black relative bg-white`,
    children: [
      (0, s.jsx)(`div`, {
        className: `absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-700 ease-in-out z-0 ${e === `cars` ? `opacity-100` : `opacity-0`}`,
        children: (0, s.jsx)(r, {
          src: a(`cars/precision-engineered-porsche-911-gt3-r.jpeg`),
          alt: `Cars`,
          fill: !0,
          className: `object-cover grayscale`,
        }),
      }),
      (0, s.jsx)(`div`, {
        className: `absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-700 ease-in-out z-0 ${e === `sports` ? `opacity-100` : `opacity-0`}`,
        children: (0, s.jsx)(r, {
          src: a(`sports/the-greatest-lionel-messi.jpeg`),
          alt: `Sports`,
          fill: !0,
          className: `object-cover grayscale`,
        }),
      }),
      (0, s.jsx)(`div`, {
        className: `absolute inset-0 w-full h-full bg-black/60 pointer-events-none transition-opacity duration-700 z-0 ${e ? `opacity-100` : `opacity-0`}`,
      }),
      (0, s.jsxs)(i, {
        href: `/frames/cars`,
        onMouseEnter: () => t(`cars`),
        onMouseLeave: () => t(null),
        className: `group relative border-b border-black/20 flex justify-between items-center px-6 md:px-12 py-16 md:py-32 transition-colors duration-500 overflow-hidden z-10`,
        children: [
          (0, s.jsx)(`h2`, {
            className: `text-5xl md:text-8xl font-light tracking-tighter uppercase text-black group-hover:text-white transition-colors duration-500`,
            children: `Cars`,
          }),
          (0, s.jsx)(`span`, {
            className: `text-xs md:text-lg font-light tracking-[0.2em] uppercase text-black group-hover:text-white transition-colors duration-500`,
            children: `Explore Collection`,
          }),
        ],
      }),
      (0, s.jsxs)(i, {
        href: `/frames/sports`,
        onMouseEnter: () => t(`sports`),
        onMouseLeave: () => t(null),
        className: `group relative flex justify-between items-center px-6 md:px-12 py-16 md:py-32 transition-colors duration-500 overflow-hidden z-10`,
        children: [
          (0, s.jsx)(`h2`, {
            className: `text-5xl md:text-8xl font-light tracking-tighter uppercase text-black group-hover:text-white transition-colors duration-500`,
            children: `Sports`,
          }),
          (0, s.jsx)(`span`, {
            className: `text-xs md:text-lg font-light tracking-[0.2em] uppercase text-black group-hover:text-white transition-colors duration-500`,
            children: `Explore Collection`,
          }),
        ],
      }),
    ],
  });
}
export { c as default };
