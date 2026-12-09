/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/ProcessSection-Dp4E0m2G.js
 * Probable original path: src/components/ProcessSection.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { t as r } from "./proxy-D6U_lNvb.js";
var i = e(t(), 1),
  a = n();
function o() {
  let e = (0, i.useRef)(null),
    t = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.3 } } },
    n = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: `easeOut` } },
    };
  return (0, a.jsx)(`section`, {
    className: `w-full bg-white border-b border-black py-32 md:py-48 px-6 md:px-12`,
    children: (0, a.jsxs)(r.div, {
      ref: e,
      variants: t,
      initial: `hidden`,
      whileInView: `visible`,
      viewport: { once: !0, margin: `-100px` },
      className: `max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-24 md:gap-12`,
      children: [
        (0, a.jsxs)(r.div, {
          variants: n,
          className: `flex flex-col items-center text-center gap-10 group`,
          children: [
            (0, a.jsxs)(`svg`, {
              width: `140`,
              height: `140`,
              viewBox: `0 0 140 140`,
              className: `text-black overflow-visible`,
              children: [
                (0, a.jsx)(r.rect, {
                  x: `25`,
                  y: `25`,
                  width: `90`,
                  height: `90`,
                  rx: `2`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `4`,
                  initial: { pathLength: 0 },
                  whileInView: { pathLength: 1 },
                  transition: { duration: 1.5 },
                  viewport: { once: !0 },
                }),
                (0, a.jsx)(r.rect, {
                  x: `35`,
                  y: `35`,
                  width: `70`,
                  height: `70`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `1.5`,
                  initial: { pathLength: 0 },
                  whileInView: { pathLength: 1 },
                  transition: { duration: 1.5, delay: 0.3 },
                  viewport: { once: !0 },
                }),
                (0, a.jsx)(r.path, {
                  d: `M35 105 L60 70 L80 95 L105 55 L105 105`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  strokeLinejoin: `round`,
                  initial: { pathLength: 0 },
                  whileInView: { pathLength: 1 },
                  transition: { duration: 1, delay: 0.6 },
                  viewport: { once: !0 },
                }),
                (0, a.jsx)(r.circle, {
                  cx: `75`,
                  cy: `55`,
                  r: `8`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  initial: { y: 20, opacity: 0 },
                  whileInView: { y: 0, opacity: 1 },
                  transition: { duration: 0.8, delay: 1, ease: `easeOut` },
                  viewport: { once: !0 },
                }),
                (0, a.jsx)(r.g, {
                  animate: { rotate: 360, scale: [1, 1.2, 1] },
                  transition: { duration: 4, repeat: 1 / 0, ease: `linear` },
                  style: { originX: `18px`, originY: `18px` },
                  children: (0, a.jsx)(`path`, {
                    d: `M18 5 L20 13 L28 15 L20 17 L18 25 L16 17 L8 15 L16 13 Z`,
                    fill: `currentColor`,
                  }),
                }),
              ],
            }),
            (0, a.jsxs)(`div`, {
              className: `flex flex-col gap-3`,
              children: [
                (0, a.jsx)(`span`, {
                  className: `text-[10px] font-bold tracking-[0.4em] uppercase text-gray-400`,
                  children: `01`,
                }),
                (0, a.jsx)(`h3`, {
                  className: `text-xl md:text-2xl font-light tracking-widest uppercase`,
                  children: `Gallery Quality`,
                }),
              ],
            }),
          ],
        }),
        (0, a.jsxs)(r.div, {
          variants: n,
          className: `flex flex-col items-center text-center gap-10 group`,
          children: [
            (0, a.jsxs)(`svg`, {
              width: `140`,
              height: `140`,
              viewBox: `0 0 140 140`,
              className: `text-black overflow-visible`,
              children: [
                (0, a.jsx)(r.path, {
                  d: `M30 30 L110 30 L110 50 L50 50 Z`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  strokeLinejoin: `round`,
                  initial: { y: -30, opacity: 0 },
                  whileInView: { y: 0, opacity: 1 },
                  transition: { duration: 0.8 },
                  viewport: { once: !0 },
                }),
                (0, a.jsx)(r.path, {
                  d: `M30 30 L30 110 L50 110 L50 50 Z`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  strokeLinejoin: `round`,
                  initial: { x: -30, opacity: 0 },
                  whileInView: { x: 0, opacity: 1 },
                  transition: { duration: 0.8 },
                  viewport: { once: !0 },
                }),
                (0, a.jsx)(r.line, {
                  x1: `40`,
                  y1: `40`,
                  x2: `55`,
                  y2: `55`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  strokeLinecap: `round`,
                  initial: { opacity: 0 },
                  whileInView: { opacity: 1 },
                  transition: { delay: 1 },
                  viewport: { once: !0 },
                }),
                (0, a.jsxs)(r.g, {
                  initial: { rotate: 60, opacity: 0 },
                  whileInView: { opacity: 1 },
                  animate: { rotate: [60, 0, 60] },
                  transition: { duration: 1.2, delay: 1, repeat: 1 / 0, ease: `easeInOut` },
                  style: { originX: `120px`, originY: `120px` },
                  viewport: { once: !0 },
                  children: [
                    (0, a.jsx)(`line`, {
                      x1: `85`,
                      y1: `85`,
                      x2: `120`,
                      y2: `120`,
                      stroke: `currentColor`,
                      strokeWidth: `6`,
                      strokeLinecap: `round`,
                    }),
                    (0, a.jsx)(`path`, {
                      d: `M 70 95 L 95 70 L 100 75 L 75 100 Z`,
                      fill: `currentColor`,
                    }),
                    (0, a.jsx)(`path`, {
                      d: `M 65 90 L 75 80`,
                      stroke: `currentColor`,
                      strokeWidth: `8`,
                      strokeLinecap: `round`,
                    }),
                  ],
                }),
              ],
            }),
            (0, a.jsxs)(`div`, {
              className: `flex flex-col gap-3`,
              children: [
                (0, a.jsx)(`span`, {
                  className: `text-[10px] font-bold tracking-[0.4em] uppercase text-gray-400`,
                  children: `02`,
                }),
                (0, a.jsx)(`h3`, {
                  className: `text-xl md:text-2xl font-light tracking-widest uppercase`,
                  children: `Hand Assembled`,
                }),
              ],
            }),
          ],
        }),
        (0, a.jsxs)(r.div, {
          variants: n,
          className: `flex flex-col items-center text-center gap-10 group`,
          children: [
            (0, a.jsxs)(`svg`, {
              width: `140`,
              height: `140`,
              viewBox: `0 0 140 140`,
              className: `text-black overflow-hidden`,
              children: [
                (0, a.jsx)(r.line, {
                  x1: `0`,
                  y1: `110`,
                  x2: `280`,
                  y2: `110`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                  strokeDasharray: `10 10`,
                  animate: { x: [0, -140] },
                  transition: { duration: 1.5, repeat: 1 / 0, ease: `linear` },
                }),
                (0, a.jsxs)(r.g, {
                  animate: { y: [0, -2, 0] },
                  transition: { duration: 0.5, repeat: 1 / 0, ease: `easeInOut` },
                  children: [
                    (0, a.jsx)(`rect`, {
                      x: `20`,
                      y: `45`,
                      width: `60`,
                      height: `50`,
                      rx: `2`,
                      fill: `none`,
                      stroke: `currentColor`,
                      strokeWidth: `2`,
                    }),
                    (0, a.jsx)(`line`, {
                      x1: `25`,
                      y1: `55`,
                      x2: `75`,
                      y2: `55`,
                      stroke: `currentColor`,
                      strokeWidth: `1`,
                      opacity: `0.5`,
                    }),
                    (0, a.jsx)(`line`, {
                      x1: `25`,
                      y1: `65`,
                      x2: `75`,
                      y2: `65`,
                      stroke: `currentColor`,
                      strokeWidth: `1`,
                      opacity: `0.5`,
                    }),
                    (0, a.jsx)(`path`, {
                      d: `M80 65 L95 65 L105 75 L105 95 L80 95 Z`,
                      fill: `none`,
                      stroke: `currentColor`,
                      strokeWidth: `2`,
                      strokeLinejoin: `round`,
                    }),
                    (0, a.jsx)(`polygon`, {
                      points: `84,69 93,69 99,75 84,75`,
                      fill: `currentColor`,
                      opacity: `0.8`,
                    }),
                  ],
                }),
                (0, a.jsx)(r.circle, {
                  cx: `40`,
                  cy: `95`,
                  r: `10`,
                  fill: `white`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                }),
                (0, a.jsx)(r.circle, { cx: `40`, cy: `95`, r: `4`, fill: `currentColor` }),
                (0, a.jsxs)(r.g, {
                  animate: { rotate: 360 },
                  transition: { duration: 1, repeat: 1 / 0, ease: `linear` },
                  style: { originX: `40px`, originY: `95px` },
                  children: [
                    (0, a.jsx)(`line`, {
                      x1: `40`,
                      y1: `85`,
                      x2: `40`,
                      y2: `105`,
                      stroke: `currentColor`,
                      strokeWidth: `1`,
                    }),
                    (0, a.jsx)(`line`, {
                      x1: `30`,
                      y1: `95`,
                      x2: `50`,
                      y2: `95`,
                      stroke: `currentColor`,
                      strokeWidth: `1`,
                    }),
                  ],
                }),
                (0, a.jsx)(r.circle, {
                  cx: `90`,
                  cy: `95`,
                  r: `10`,
                  fill: `white`,
                  stroke: `currentColor`,
                  strokeWidth: `2`,
                }),
                (0, a.jsx)(r.circle, { cx: `90`, cy: `95`, r: `4`, fill: `currentColor` }),
                (0, a.jsxs)(r.g, {
                  animate: { rotate: 360 },
                  transition: { duration: 1, repeat: 1 / 0, ease: `linear` },
                  style: { originX: `90px`, originY: `95px` },
                  children: [
                    (0, a.jsx)(`line`, {
                      x1: `90`,
                      y1: `85`,
                      x2: `90`,
                      y2: `105`,
                      stroke: `currentColor`,
                      strokeWidth: `1`,
                    }),
                    (0, a.jsx)(`line`, {
                      x1: `80`,
                      y1: `95`,
                      x2: `100`,
                      y2: `95`,
                      stroke: `currentColor`,
                      strokeWidth: `1`,
                    }),
                  ],
                }),
                (0, a.jsx)(r.line, {
                  x1: `10`,
                  y1: `60`,
                  x2: `30`,
                  y2: `60`,
                  stroke: `currentColor`,
                  strokeWidth: `1.5`,
                  strokeLinecap: `round`,
                  animate: { x: [0, -40, 0], opacity: [0, 1, 0] },
                  transition: { duration: 1, repeat: 1 / 0, ease: `linear` },
                }),
                (0, a.jsx)(r.line, {
                  x1: `5`,
                  y1: `75`,
                  x2: `20`,
                  y2: `75`,
                  stroke: `currentColor`,
                  strokeWidth: `1.5`,
                  strokeLinecap: `round`,
                  animate: { x: [0, -30, 0], opacity: [0, 1, 0] },
                  transition: { duration: 0.8, delay: 0.2, repeat: 1 / 0, ease: `linear` },
                }),
              ],
            }),
            (0, a.jsxs)(`div`, {
              className: `flex flex-col gap-3`,
              children: [
                (0, a.jsx)(`span`, {
                  className: `text-[10px] font-bold tracking-[0.4em] uppercase text-gray-400`,
                  children: `03`,
                }),
                (0, a.jsx)(`h3`, {
                  className: `text-xl md:text-2xl font-light tracking-widest uppercase`,
                  children: `Nationwide Delivery`,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
export { o as default };
