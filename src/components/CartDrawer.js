/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/CartDrawer-BfdAfZKp.js
 * Probable original path: src/components/CartDrawer.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import r from "./image-C8DxPJxa.js";
import { t as i } from "./Trash.es-C4c1Q-l-.js";
import { t as a } from "./utils-CozkT9wq.js";
import { t as o } from "./client-BBudYTgo.js";
import { t as s } from "./IconBase.es-BcSM3Elp.js";
import { n as c, t as l } from "./Tote.es-dRvYEerE.js";
import { t as u } from "./X.es-DQR4CNZV.js";
import { useCart as d } from "./CartContext-32H9lpWC.js";
var f = e(t(), 1),
  p = f.forwardRef((e, t) => f.createElement(s, { ref: t, ...e, weights: i }));
p.displayName = `TrashIcon`;
var m = p,
  h = n();
function g() {
  let { items: e, isCartOpen: t, closeCart: n, removeFromCart: i } = d(),
    [s, p] = (0, f.useState)(`10000000000`);
  (0, f.useEffect)(() => {
    async function e() {
      let { data: e } = await o().from(`site_settings`).select(`whatsapp_number`).single();
      e?.whatsapp_number && p(e.whatsapp_number.replace(/\D/g, ``));
    }
    e();
  }, []);
  let g = e.reduce((e, t) => e + (t.price || 0), 0);
  return (0, h.jsxs)(h.Fragment, {
    children: [
      t &&
        (0, h.jsx)(`div`, {
          className: `fixed inset-0 bg-black/50 backdrop-blur-sm z-100 transition-opacity duration-300`,
          onClick: n,
        }),
      (0, h.jsxs)(`div`, {
        className: `fixed top-0 right-0 h-full w-full md:w-112.5 bg-white border-l border-black z-100 flex flex-col transform transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${t ? `translate-x-0` : `translate-x-full`}`,
        children: [
          (0, h.jsxs)(`div`, {
            className: `flex items-center justify-between p-6 md:p-8 border-b border-black shrink-0 bg-white`,
            children: [
              (0, h.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, h.jsx)(l, { size: 24, weight: `bold` }),
                  (0, h.jsx)(`h2`, {
                    className: `text-lg font-bold uppercase tracking-widest`,
                    children: `Your Bag`,
                  }),
                  (0, h.jsx)(`span`, {
                    className: `bg-black text-white text-[10px] font-bold px-2 py-0.5 ml-1`,
                    children: e.length,
                  }),
                ],
              }),
              (0, h.jsx)(`button`, {
                onClick: n,
                className: `hover:rotate-90 transition-transform duration-300 cursor-pointer`,
                "aria-label": `Close cart`,
                children: (0, h.jsx)(u, { size: 24, weight: `bold` }),
              }),
            ],
          }),
          (0, h.jsx)(`div`, {
            className: `flex-1 overflow-y-auto bg-white flex flex-col`,
            children:
              e.length === 0
                ? (0, h.jsxs)(`div`, {
                    className: `flex-1 flex flex-col items-center justify-center p-12 text-center`,
                    children: [
                      (0, h.jsx)(l, { size: 48, weight: `light`, className: `opacity-20 mb-6` }),
                      (0, h.jsx)(`p`, {
                        className: `text-xl font-bold uppercase tracking-widest mb-2`,
                        children: `Your bag is empty`,
                      }),
                      (0, h.jsx)(`p`, {
                        className: `text-xs font-bold tracking-[0.2em] uppercase opacity-50 mb-8`,
                        children: `Let's find some art.`,
                      }),
                      (0, h.jsx)(`button`, {
                        onClick: n,
                        className: `px-8 py-4 bg-black text-white text-[10px] font-bold tracking-widest uppercase hover:bg-white hover:text-black border border-black transition-colors duration-0 cursor-pointer`,
                        children: `Continue Shopping`,
                      }),
                    ],
                  })
                : (0, h.jsx)(`div`, {
                    className: `flex flex-col divide-y divide-black border-b border-black`,
                    children: e.map((e, t) =>
                      (0, h.jsxs)(
                        `div`,
                        {
                          className: `flex p-6 gap-6 bg-white hover:bg-gray-50 transition-colors duration-200 group`,
                          children: [
                            (0, h.jsx)(`div`, {
                              className: `w-20 h-20 md:w-24 md:h-24 bg-white border border-black shrink-0 relative flex items-center justify-center p-2`,
                              children: (0, h.jsx)(r, {
                                src: a(e.image_path),
                                alt: e.title,
                                fill: !0,
                                className: `object-contain p-2`,
                              }),
                            }),
                            (0, h.jsxs)(`div`, {
                              className: `flex flex-col flex-1`,
                              children: [
                                (0, h.jsxs)(`div`, {
                                  className: `flex justify-between items-start mb-1`,
                                  children: [
                                    (0, h.jsx)(`h3`, {
                                      className: `text-xs font-bold uppercase tracking-widest line-clamp-2 pr-4 leading-relaxed`,
                                      children: e.title,
                                    }),
                                    (0, h.jsx)(`button`, {
                                      onClick: () => i(e.id),
                                      className: `opacity-50 hover:opacity-100 transition-opacity duration-200 text-black cursor-pointer shrink-0`,
                                      title: `Remove item`,
                                      "aria-label": `Remove ${e.title} from cart`,
                                      children: (0, h.jsx)(m, { size: 16, weight: `bold` }),
                                    }),
                                  ],
                                }),
                                (0, h.jsx)(`p`, {
                                  className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-50 mb-3`,
                                  children: e.collection,
                                }),
                                (0, h.jsxs)(`div`, {
                                  className: `flex justify-between items-end mt-auto`,
                                  children: [
                                    (0, h.jsxs)(`div`, {
                                      className: `flex flex-col gap-1`,
                                      children: [
                                        (0, h.jsx)(`span`, {
                                          className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-60`,
                                          children: e.dimensions,
                                        }),
                                        (0, h.jsx)(`span`, {
                                          className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-60`,
                                          children: e.frame_color,
                                        }),
                                      ],
                                    }),
                                    (0, h.jsxs)(`span`, {
                                      className: `text-sm font-bold tracking-widest`,
                                      children: [`৳`, e.price?.toFixed(2)],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        `${e.id}-${t}`,
                      ),
                    ),
                  }),
          }),
          e.length > 0 &&
            (0, h.jsxs)(`div`, {
              className: `bg-white flex flex-col shrink-0`,
              children: [
                (0, h.jsxs)(`div`, {
                  className: `p-6 md:p-8 flex justify-between items-center border-b border-black text-black`,
                  children: [
                    (0, h.jsx)(`span`, {
                      className: `text-xs font-bold tracking-[0.2em] uppercase opacity-60`,
                      children: `Total`,
                    }),
                    (0, h.jsxs)(`span`, {
                      className: `text-2xl font-bold tracking-widest`,
                      children: [`৳`, g.toFixed(2)],
                    }),
                  ],
                }),
                (0, h.jsxs)(`button`, {
                  onClick: () => {
                    let t = `Hi Zylon Studio! I would like to place an order for the following items:

`;
                    (e.forEach((e, n) => {
                      ((t += `${n + 1}. ${e.title} (${e.dimensions}, ${e.frame_color}) - ৳${e.price?.toFixed(2)}\n`),
                        (t += `URL: https://example.com/frames/${e.collection}/${e.id}\n\n`));
                    }),
                      (t += `*Total: ৳${g.toFixed(2)}*\n\n`),
                      (t += `Please let me know how to proceed with the payment!`));
                    let n = `https://wa.me/${s}?text=${encodeURIComponent(t)}`;
                    window.open(n, `_blank`, `noopener,noreferrer`);
                  },
                  className: `w-full p-6 md:p-8 bg-black text-white hover:bg-[#25D366] hover:text-white transition-colors duration-0 flex justify-between items-center group cursor-pointer`,
                  children: [
                    (0, h.jsx)(`span`, {
                      className: `text-lg md:text-xl font-bold tracking-widest uppercase`,
                      children: `Checkout`,
                    }),
                    (0, h.jsx)(c, {
                      size: 24,
                      className: `transform group-hover:translate-x-2 transition-transform duration-300`,
                    }),
                  ],
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
export { g as default };
