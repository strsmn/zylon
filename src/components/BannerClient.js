/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/BannerClient-BX1EtLbx.js
 * Probable original path: src/components/BannerClient.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import r from "./image-C8DxPJxa.js";
import { t as i } from "./X.es-DQR4CNZV.js";
var a = e(t(), 1),
  o = n();
function s({ text: e }) {
  let [t, n] = (0, a.useState)(!0);
  return t
    ? (0, o.jsxs)(`div`, {
        className: `relative w-full h-8 flex justify-center items-center overflow-hidden z-[60] bg-white border-b border-black/10`,
        children: [
          (0, o.jsx)(r, {
            src: `/announcement_banner_strip_bg.svg`,
            alt: `Banner Background`,
            fill: !0,
            className: `object-cover opacity-90`,
            priority: !0,
          }),
          (0, o.jsx)(`div`, {
            className: `relative z-10 text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase text-black px-10 text-center truncate w-full max-w-full`,
            children: e,
          }),
          (0, o.jsx)(`button`, {
            onClick: () => n(!1),
            className: `absolute right-4 z-20 text-black hover:opacity-50 transition-opacity cursor-pointer`,
            "aria-label": `Close banner`,
            children: (0, o.jsx)(i, { size: 14, weight: `bold` }),
          }),
        ],
      })
    : null;
}
export { s as default };
