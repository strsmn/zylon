/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/AddToCartButton-C5KT3rtr.js
 * Probable original path: src/components/AddToCartButton.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { n as r, t as i } from "./Tote.es-dRvYEerE.js";
import { useCart as a } from "./CartContext-32H9lpWC.js";
var o = e(t(), 1),
  s = n();
function c({ frame: e }) {
  let { addToCart: t, openCart: n } = a(),
    [c, l] = (0, o.useState)(!1);
  return (0, s.jsxs)(`button`, {
    onClick: () => {
      let r = {
        id: e.id,
        title: e.title,
        price: e.price,
        collection: e.collection,
        dimensions: e.dimensions,
        frame_color: e.frame_color,
        image_path: e.image_path || ``,
      };
      (t(r), l(!0), n(), setTimeout(() => l(!1), 2e3));
    },
    className: `w-full p-8 md:p-12 text-white transition-colors duration-0 flex justify-between items-center group cursor-pointer ${c ? `bg-[#25D366]` : `bg-black hover:bg-white hover:text-black`}`,
    "aria-label": `Add ${e.title} to bag`,
    children: [
      (0, s.jsxs)(`div`, {
        className: `flex items-center gap-4`,
        children: [
          c ? (0, s.jsx)(i, { size: 32, weight: `bold` }) : null,
          (0, s.jsx)(`span`, {
            className: `text-xl md:text-3xl font-bold tracking-tighter uppercase`,
            children: c ? `Added to Bag` : `Add to Bag`,
          }),
        ],
      }),
      (0, s.jsx)(r, {
        size: 40,
        className: `transform group-hover:translate-x-2 transition-transform duration-300`,
      }),
    ],
  });
}
export { c as default };
