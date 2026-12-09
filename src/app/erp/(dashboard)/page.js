/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-D29GjRdV.js
 * Probable original path: src/app/erp/(dashboard)/page.tsx
 */
import { r as e } from "./rolldown-runtime-hePW80VL.js";
import { t } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~jq6rq2kl-DuqsB0SW.js";
import { a as n } from "./server-Dc7u9170.js";
import { t as r } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as i } from "./server-DhhxVOn4.js";
import { t as a } from "./link-DuiSE6Qm.js";
import { t as o } from "./SSRBase.es-D1g6EjG-.js";
import { n as s, t as c } from "./utils-CrkESv0S.js";
import { getAnalyticsData as l } from "./analytics-B-PKidlq.js";
import { t as u } from "./Button-LkRSj_nP.js";
var d = e(t(), 1),
  f = new Map([
    [
      `bold`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z`,
        }),
      ),
    ],
    [
      `duotone`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z`,
          opacity: `0.2`,
        }),
        d.createElement(`path`, {
          d: `M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z`,
        }),
      ),
    ],
    [
      `fill`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z`,
        }),
      ),
    ],
    [
      `light`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z`,
        }),
      ),
    ],
    [
      `regular`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z`,
        }),
      ),
    ],
    [
      `thin`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M224.49,76.2,179.8,31.51a12,12,0,0,0-17,0L133.17,61.17h0L39.52,154.83A11.9,11.9,0,0,0,36,163.31V208a12,12,0,0,0,12,12H92.69a12,12,0,0,0,8.48-3.51L224.48,93.17a12,12,0,0,0,0-17Zm-129,134.63A4,4,0,0,1,92.69,212H48a4,4,0,0,1-4-4V163.31a4,4,0,0,1,1.17-2.83L136,69.65,186.34,120ZM218.83,87.51,192,114.34,141.66,64l26.82-26.83a4,4,0,0,1,5.66,0l44.69,44.68a4,4,0,0,1,0,5.66Z`,
        }),
      ),
    ],
  ]),
  p = d.forwardRef((e, t) => d.createElement(o, { ref: t, ...e, weights: f }));
p.displayName = `PencilSimpleIcon`;
var m = p,
  h = new Map([
    [
      `bold`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z`,
        }),
      ),
    ],
    [
      `duotone`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z`,
          opacity: `0.2`,
        }),
        d.createElement(`path`, {
          d: `M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z`,
        }),
      ),
    ],
    [
      `fill`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z`,
        }),
      ),
    ],
    [
      `light`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z`,
        }),
      ),
    ],
    [
      `regular`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z`,
        }),
      ),
    ],
    [
      `thin`,
      d.createElement(
        d.Fragment,
        null,
        d.createElement(`path`, {
          d: `M220,128a4,4,0,0,1-4,4H132v84a4,4,0,0,1-8,0V132H40a4,4,0,0,1,0-8h84V40a4,4,0,0,1,8,0v84h84A4,4,0,0,1,220,128Z`,
        }),
      ),
    ],
  ]),
  g = d.forwardRef((e, t) => d.createElement(o, { ref: t, ...e, weights: h }));
g.displayName = `PlusIcon`;
var _ = g,
  v = n(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `dd2a59d5f634`,
    `default`,
  ),
  y = n(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `24b3692b38d6`,
    `default`,
  ),
  b = r(),
  x = 0;
async function S({ searchParams: e }) {
  let { search: t, collection: n } = await e,
    r = typeof t == `string` ? t : ``,
    o = typeof n == `string` ? n : ``,
    d = await i(),
    { data: f } = await d.from(`collections`).select(`*`),
    p = [];
  try {
    p = await l();
  } catch (e) {
    console.error(`Failed to load analytics:`, e);
  }
  let h = d.from(`frames`).select(`*`).order(`created_at`, { ascending: !1 });
  (r && (h = h.ilike(`title`, `%${r}%`)), o && (h = h.eq(`collection`, o)));
  let { data: g, error: x } = await h;
  return x
    ? (0, b.jsxs)(`div`, {
        className: `p-12 text-red-500 font-bold`,
        children: [`Error loading frames: `, x.message],
      })
    : (0, b.jsxs)(`div`, {
        className: `flex flex-col min-h-full`,
        children: [
          (0, b.jsxs)(`header`, {
            className: `flex justify-between items-center px-8 py-5 md:px-12 md:py-6 border-b border-black bg-white sticky top-0 z-10`,
            children: [
              (0, b.jsxs)(`div`, {
                children: [
                  (0, b.jsx)(`h1`, {
                    className: `text-2xl md:text-3xl font-bold tracking-tighter uppercase leading-none`,
                    children: `Dashboard`,
                  }),
                  (0, b.jsx)(`p`, {
                    className: `text-[10px] font-bold tracking-[0.2em] uppercase mt-2 opacity-50`,
                    children: `Overview & Listings`,
                  }),
                ],
              }),
              (0, b.jsx)(a, {
                href: `/erp/frames/new`,
                children: (0, b.jsxs)(u, {
                  className: `flex items-center gap-2 cursor-pointer`,
                  children: [
                    (0, b.jsx)(_, { weight: `bold` }),
                    (0, b.jsx)(`span`, { children: `New Frame` }),
                  ],
                }),
              }),
            ],
          }),
          (0, b.jsxs)(`div`, {
            className: `flex-1 p-8 md:p-12 flex flex-col gap-12`,
            children: [
              (0, b.jsx)(`section`, { children: (0, b.jsx)(y, { initialData: p }) }),
              (0, b.jsxs)(`section`, {
                children: [
                  (0, b.jsx)(`div`, {
                    className: `flex justify-between items-end mb-4`,
                    children: (0, b.jsx)(`h2`, {
                      className: `text-xl font-bold uppercase tracking-widest`,
                      children: `Listings Inventory`,
                    }),
                  }),
                  (0, b.jsx)(v, { collections: f || [] }),
                  (0, b.jsx)(`div`, {
                    className: `w-full border border-black bg-white overflow-hidden`,
                    children: (0, b.jsx)(`div`, {
                      className: `overflow-x-auto`,
                      children: (0, b.jsxs)(`table`, {
                        className: `w-full text-left border-collapse`,
                        children: [
                          (0, b.jsx)(`thead`, {
                            children: (0, b.jsxs)(`tr`, {
                              className: `border-b border-black bg-black text-white`,
                              children: [
                                (0, b.jsx)(`th`, {
                                  className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                                  children: `Image`,
                                }),
                                (0, b.jsx)(`th`, {
                                  className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                                  children: `Title`,
                                }),
                                (0, b.jsx)(`th`, {
                                  className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                                  children: `Collection`,
                                }),
                                (0, b.jsx)(`th`, {
                                  className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                                  children: `Price`,
                                }),
                                (0, b.jsx)(`th`, {
                                  className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                                  children: `Stock`,
                                }),
                                (0, b.jsx)(`th`, {
                                  className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase text-right`,
                                  children: `Actions`,
                                }),
                              ],
                            }),
                          }),
                          (0, b.jsxs)(`tbody`, {
                            children: [
                              g?.map((e) =>
                                (0, b.jsxs)(
                                  `tr`,
                                  {
                                    className: `border-b border-black hover:bg-gray-50 transition-colors duration-0 group`,
                                    children: [
                                      (0, b.jsx)(`td`, {
                                        className: `p-4`,
                                        children: (0, b.jsx)(`div`, {
                                          className: `flex gap-2 overflow-x-auto max-w-37.5 pb-1 scrollbar-hide`,
                                          children: (() => {
                                            let t = e.image_path;
                                            return t
                                              ? (0, b.jsx)(`div`, {
                                                  className: `w-16 h-16 relative border border-black bg-gray-100 shrink-0`,
                                                  children: (0, b.jsx)(s, {
                                                    src: c(t),
                                                    alt: `${e.title}`,
                                                    fill: !0,
                                                    className: `object-cover`,
                                                  }),
                                                })
                                              : (0, b.jsx)(`div`, {
                                                  className: `w-16 h-16 relative border border-black bg-gray-100 shrink-0`,
                                                  children: (0, b.jsx)(`span`, {
                                                    className: `absolute inset-0 flex items-center justify-center text-[10px] font-bold uppercase opacity-30`,
                                                    children: `No Img`,
                                                  }),
                                                });
                                          })(),
                                        }),
                                      }),
                                      (0, b.jsx)(`td`, {
                                        className: `p-4 font-bold uppercase text-sm`,
                                        children: e.title,
                                      }),
                                      (0, b.jsx)(`td`, {
                                        className: `p-4 text-xs tracking-wider uppercase opacity-70`,
                                        children: e.collection,
                                      }),
                                      (0, b.jsxs)(`td`, {
                                        className: `p-4 text-sm font-bold`,
                                        children: [`৳`, e.price?.toFixed(2)],
                                      }),
                                      (0, b.jsx)(`td`, {
                                        className: `p-4 text-xs font-bold uppercase`,
                                        children: (0, b.jsx)(`span`, {
                                          className: `px-2 py-1 border border-black ${e.stock_status?.toLowerCase().replace(` `, `_`) === `in_stock` ? `bg-green-100 text-green-800` : `bg-red-100 text-red-700`}`,
                                          children: e.stock_status?.replace(`_`, ` `),
                                        }),
                                      }),
                                      (0, b.jsx)(`td`, {
                                        className: `p-4 text-right`,
                                        children: (0, b.jsx)(a, {
                                          href: `/erp/frames/${e.id}`,
                                          className: `inline-flex items-center justify-center w-10 h-10 border border-black hover:bg-black hover:text-white transition-colors duration-0 cursor-pointer`,
                                          children: (0, b.jsx)(m, { size: 18, weight: `bold` }),
                                        }),
                                      }),
                                    ],
                                  },
                                  e.id,
                                ),
                              ),
                              (!g || g.length === 0) &&
                                (0, b.jsx)(`tr`, {
                                  children: (0, b.jsx)(`td`, {
                                    colSpan: 6,
                                    className: `p-12 text-center text-sm font-bold uppercase tracking-widest opacity-50`,
                                    children: `No frames found.`,
                                  }),
                                }),
                            ],
                          }),
                        ],
                      }),
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
}
export { S as default, x as revalidate };
