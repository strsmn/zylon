/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/Navbar-DNE-7rxL.js
 * Probable original path: src/components/Navbar.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { r as n } from "./navigation-Dvq624AZ.js";
import { t as r } from "./jsx-runtime-7_pICZxP.js";
import { t as i } from "../../index.js";
import { t as a } from "./link-NLZnwQ_I.js";
import { t as o } from "./SSRBase.es-OqaL2SQb.js";
import { t as s } from "./List.es-CetPbBLP.js";
import { t as c } from "./MagnifyingGlass.es-BJ9tPQDX.js";
import { t as l } from "./Tote.es-DxM5xoMn.js";
import { t as u } from "./X.es-DA7LGqkz.js";
import { useCart as d } from "./CartContext-32H9lpWC.js";
var f = e(t(), 1),
  p = f.forwardRef((e, t) => f.createElement(o, { ref: t, ...e, weights: s }));
p.displayName = `ListIcon`;
var m = p,
  h = f.forwardRef((e, t) => f.createElement(o, { ref: t, ...e, weights: l }));
h.displayName = `ToteIcon`;
var g = h,
  _ = f.forwardRef((e, t) => f.createElement(o, { ref: t, ...e, weights: u }));
_.displayName = `XIcon`;
var v = _,
  y = i(`ab39da5e0d48#searchFrames`, null, void 0, void 0, `searchFrames`),
  b = r();
function x({ className: e }) {
  return (0, b.jsxs)(`svg`, {
    viewBox: `0 340 1962 390`,
    fill: `none`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: e,
    children: [
      (0, b.jsx)(`path`, {
        d: `M378.808 641.555V714.516H31.4625V654.134L242.89 431.477L40.272 430.219V352.226H378.808V411.35L147.244 641.555H378.808Z`,
        fill: `currentColor`,
      }),
      (0, b.jsx)(`path`, {
        d: `M649.385 579.915V714.516H561.291V578.657L395.169 353.484H495.849L605.338 508.212L718.603 353.484H815.507L649.385 579.915Z`,
        fill: `currentColor`,
      }),
      (0, b.jsx)(`path`, {
        d: `M894.793 642.813V353.484H868.364L811.732 425.187L810.473 719.548H1127.62L1078.53 642.813Z`,
        fill: `currentColor`,
      }),
      (0, b.jsx)(`path`, {
        d: `M1106.22 542.177C1106.22 433.993 1181.73 354.742 1308.84 352.226C1429.65 348.452 1520.27 426.445 1521.53 532.113C1524.04 639.039 1446.02 723.322 1317.65 724.579C1191.8 725.837 1106.22 647.845 1106.22 542.177ZM1312.61 646.587C1370.51 650.36 1432.17 615.138 1434.69 543.435C1437.21 484.311 1396.93 431.477 1318.91 430.219C1243.4 428.961 1195.57 472.989 1193.06 539.661C1191.8 591.237 1229.55 646.587 1312.61 646.587Z`,
        fill: `currentColor`,
      }),
      (0, b.jsx)(`path`, {
        d: `M1838.67 353.484L1837.41 586.205L1638.57 354.742H1560.54L1559.28 718.29H1644.86L1646.12 488.085L1852.51 718.29H1928.02L1930.54 354.742L1838.67 353.484Z`,
        fill: `currentColor`,
      }),
    ],
  });
}
function S() {
  let [e, t] = (0, f.useState)(!1),
    [r, i] = (0, f.useState)(``),
    [o, s] = (0, f.useState)([]),
    [l, u] = (0, f.useState)(!1),
    p = n(),
    h = (0, f.useRef)(void 0),
    { items: _, openCart: S } = d();
  (0, f.useEffect)(() => {
    if (r.length < 2) {
      (s([]), u(!1));
      return;
    }
    return (
      u(!0),
      h.current && clearTimeout(h.current),
      (h.current = setTimeout(async () => {
        let e = await y(r);
        (s(e), u(!1));
      }, 300)),
      () => {
        h.current && clearTimeout(h.current);
      }
    );
  }, [r]);
  let C = (e) => {
    (e.preventDefault(),
      r.trim() && (t(!1), s([]), p.push(`/frames/search?q=${encodeURIComponent(r.trim())}`)));
  };
  (0, f.useEffect)(() => {
    e ? (document.body.style.overflow = `hidden`) : (document.body.style.overflow = `unset`);
  }, [e]);
  let w = [
    { name: `Trending`, href: `/frames/trending` },
    { name: `Cars`, href: `/frames/cars` },
    { name: `Sports`, href: `/frames/sports` },
  ];
  return (0, b.jsxs)(b.Fragment, {
    children: [
      (0, b.jsxs)(`nav`, {
        className: `sticky top-0 w-full z-50 bg-white border-b border-black font-sans text-black flex flex-col`,
        children: [
          (0, b.jsxs)(`div`, {
            className: `flex w-full items-stretch h-16 md:h-24 border-b border-black relative`,
            children: [
              (0, b.jsxs)(`div`, {
                className: `flex flex-1 items-stretch border-r border-black`,
                children: [
                  (0, b.jsxs)(`form`, {
                    onSubmit: C,
                    className: `hidden md:flex items-center grow px-8 group focus-within:bg-black focus-within:text-white transition-colors duration-0 relative`,
                    children: [
                      (0, b.jsx)(c, { size: 24, weight: `bold`, className: `shrink-0 mr-4` }),
                      (0, b.jsx)(`input`, {
                        type: `text`,
                        placeholder: `SEARCH...`,
                        value: r,
                        onChange: (e) => i(e.target.value),
                        className: `w-full bg-transparent outline-none text-[10px] lg:text-xs font-bold tracking-[0.3em] uppercase placeholder:text-black/40 group-focus-within:placeholder:text-white/40`,
                      }),
                      r.length >= 2 &&
                        (0, b.jsxs)(`div`, {
                          className: `absolute top-full left-0 w-full bg-black border-x border-b border-black text-white flex flex-col z-50`,
                          children: [
                            (0, b.jsx)(`div`, { className: `w-full h-px bg-white/20` }),
                            l
                              ? (0, b.jsx)(`div`, {
                                  className: `px-8 py-6 text-[10px] font-bold tracking-[0.2em] uppercase opacity-50`,
                                  children: `Searching...`,
                                })
                              : o.length > 0
                                ? o.map((e) =>
                                    (0, b.jsxs)(
                                      a,
                                      {
                                        href: `/frames/${e.collection}/${e.id}`,
                                        onClick: () => {
                                          (i(``), s([]));
                                        },
                                        className: `flex justify-between items-center px-8 py-6 border-b border-white/20 last:border-b-0 hover:bg-white hover:text-black transition-colors duration-0`,
                                        children: [
                                          (0, b.jsx)(`span`, {
                                            className: `text-xs font-bold uppercase`,
                                            children: e.title,
                                          }),
                                          (0, b.jsxs)(`span`, {
                                            className: `text-[10px] font-bold opacity-70`,
                                            children: [`৳`, e.price?.toFixed(2)],
                                          }),
                                        ],
                                      },
                                      e.id,
                                    ),
                                  )
                                : (0, b.jsx)(`div`, {
                                    className: `px-8 py-6 text-[10px] font-bold tracking-[0.2em] uppercase opacity-50`,
                                    children: `No results found`,
                                  }),
                          ],
                        }),
                    ],
                  }),
                  (0, b.jsx)(`button`, {
                    className: `md:hidden flex flex-1 items-center justify-center hover:bg-black hover:text-white transition-colors duration-0`,
                    onClick: () => t(!e),
                    "aria-label": `Toggle Menu`,
                    children: e
                      ? (0, b.jsx)(v, { size: 24, weight: `bold` })
                      : (0, b.jsx)(m, { size: 24, weight: `bold` }),
                  }),
                ],
              }),
              (0, b.jsx)(`div`, {
                className: `flex shrink-0 items-stretch`,
                children: (0, b.jsx)(a, {
                  href: `/`,
                  className: `flex items-center justify-center px-8 md:px-16 hover:bg-black hover:text-white transition-colors duration-0 group`,
                  children: (0, b.jsx)(x, {
                    className: `h-5 md:h-8 w-auto group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-75`,
                  }),
                }),
              }),
              (0, b.jsxs)(`div`, {
                className: `flex flex-1 items-stretch border-l border-black justify-end`,
                children: [
                  (0, b.jsxs)(`button`, {
                    className: `hidden md:flex items-center justify-center gap-3 px-8 lg:px-12 hover:bg-black hover:text-white transition-colors duration-0 group cursor-pointer border-r border-black`,
                    onClick: S,
                    children: [
                      (0, b.jsxs)(`span`, {
                        className: `text-[10px] lg:text-xs font-bold tracking-[0.3em] uppercase mt-0.5`,
                        children: [`Bag (`, _.length, `)`],
                      }),
                      (0, b.jsx)(g, { size: 24, weight: `bold` }),
                    ],
                  }),
                  (0, b.jsx)(a, {
                    href: `/customize`,
                    className: `hidden md:flex items-center justify-center px-8 lg:px-12 bg-black text-white hover:bg-white hover:text-black transition-colors duration-0 text-[10px] lg:text-xs font-bold tracking-[0.3em] uppercase whitespace-nowrap`,
                    children: `Customize`,
                  }),
                  (0, b.jsx)(`button`, {
                    className: `md:hidden flex items-center justify-center px-4 hover:bg-black hover:text-white transition-colors duration-0 border-l border-black shrink-0`,
                    onClick: () => t(!0),
                    "aria-label": `Open Search`,
                    children: (0, b.jsx)(c, { size: 20, weight: `bold` }),
                  }),
                  (0, b.jsxs)(`button`, {
                    className: `md:hidden flex flex-1 items-center justify-center hover:bg-black hover:text-white transition-colors duration-0 relative group cursor-pointer border-l border-black`,
                    onClick: S,
                    children: [
                      (0, b.jsx)(g, { size: 22, weight: `bold` }),
                      (0, b.jsx)(`span`, {
                        className: `absolute top-3 right-5 w-4 h-4 bg-black text-white text-[9px] font-bold flex items-center justify-center group-hover:bg-white group-hover:text-black`,
                        children: _.length,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, b.jsx)(`div`, {
            className: `hidden md:flex w-full items-stretch h-14 bg-white divide-x divide-black`,
            children: w.map((e) =>
              (0, b.jsx)(
                a,
                {
                  href: e.href,
                  className: `flex flex-1 items-center justify-center text-[10px] lg:text-xs font-bold tracking-[0.3em] uppercase hover:bg-black hover:text-white transition-colors duration-0`,
                  children: e.name,
                },
                e.name,
              ),
            ),
          }),
        ],
      }),
      (0, b.jsx)(`div`, {
        className: `fixed inset-0 top-16 bg-white flex flex-col transition-transform duration-500 ease-in-out z-40 md:hidden ${e ? `translate-x-0` : `translate-x-full`}`,
        children: (0, b.jsxs)(`div`, {
          className: `flex flex-col grow bg-white overflow-y-auto divide-y divide-black`,
          children: [
            (0, b.jsxs)(`form`, {
              onSubmit: C,
              className: `flex items-center px-6 py-6 border-b border-black focus-within:bg-black focus-within:text-white transition-colors duration-0 group shrink-0`,
              children: [
                (0, b.jsx)(c, {
                  size: 24,
                  weight: `bold`,
                  className: `shrink-0 mr-4 text-black group-focus-within:text-white`,
                }),
                (0, b.jsx)(`input`, {
                  type: `text`,
                  placeholder: `SEARCH...`,
                  value: r,
                  onChange: (e) => i(e.target.value),
                  className: `w-full bg-transparent outline-none text-base font-bold tracking-[0.2em] uppercase placeholder:text-black/40 group-focus-within:placeholder:text-white/40`,
                }),
              ],
            }),
            r.length >= 2 &&
              (0, b.jsx)(`div`, {
                className: `flex flex-col bg-black text-white border-b border-black`,
                children: l
                  ? (0, b.jsx)(`div`, {
                      className: `px-6 py-6 text-xs font-bold tracking-[0.2em] uppercase opacity-50`,
                      children: `Searching...`,
                    })
                  : o.length > 0
                    ? o.map((e) =>
                        (0, b.jsxs)(
                          a,
                          {
                            href: `/frames/${e.collection}/${e.id}`,
                            onClick: () => {
                              (i(``), s([]), t(!1));
                            },
                            className: `flex justify-between items-center px-6 py-6 border-b border-white/20 last:border-b-0 hover:bg-white hover:text-black transition-colors duration-0`,
                            children: [
                              (0, b.jsx)(`span`, {
                                className: `text-sm font-bold uppercase`,
                                children: e.title,
                              }),
                              (0, b.jsxs)(`span`, {
                                className: `text-xs font-bold opacity-70`,
                                children: [`৳`, e.price?.toFixed(2)],
                              }),
                            ],
                          },
                          e.id,
                        ),
                      )
                    : (0, b.jsx)(`div`, {
                        className: `px-6 py-6 text-xs font-bold tracking-[0.2em] uppercase opacity-50`,
                        children: `No results found`,
                      }),
              }),
            w.map((e) =>
              (0, b.jsx)(
                a,
                {
                  href: e.href,
                  onClick: () => t(!1),
                  className: `flex items-center justify-center py-12 text-lg font-bold tracking-[0.3em] uppercase text-black hover:bg-black hover:text-white transition-colors duration-0`,
                  children: e.name,
                },
                e.name,
              ),
            ),
            (0, b.jsx)(a, {
              href: `/customize`,
              onClick: () => t(!1),
              className: `flex items-center justify-center py-12 mt-auto bg-black text-white text-lg font-bold tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-colors duration-0`,
              children: `Customize`,
            }),
          ],
        }),
      }),
    ],
  });
}
export { S as default };
