/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-CfQ2N-Cf.js
 * Probable original path: src/app/page.tsx (home)
 */
import { a as e } from "./server-Dc7u9170.js";
import { t } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as n } from "./server-DhhxVOn4.js";
import { t as r } from "./link-DuiSE6Qm.js";
import { t as i } from "./ArrowUpRight.es-Dye3aJpD.js";
import { n as a, t as o } from "./utils-CrkESv0S.js";
var s = t();
function c({
  id: e,
  title: t,
  category: n,
  imageUrl: o,
  imageUrls: c,
  price: l,
  dimensions: u,
  isLimitedEdition: d,
}) {
  let f = c && c.length > 0 ? c : o ? [o] : [];
  return (0, s.jsxs)(r, {
    href: `/frames/${n.toLowerCase()}/${e}`,
    className: `group flex flex-col bg-white border border-black hover:bg-black transition-colors duration-300 h-full`,
    "aria-label": t,
    children: [
      (0, s.jsxs)(`div`, {
        className: `flex justify-between items-center border-b border-black px-4 py-3 group-hover:border-gray-800 transition-colors duration-300`,
        children: [
          (0, s.jsx)(`span`, {
            className: `text-[10px] uppercase tracking-[0.2em] font-bold text-black group-hover:text-white transition-colors duration-300`,
            children: n,
          }),
          d &&
            (0, s.jsx)(`span`, {
              className: `text-[10px] uppercase tracking-widest bg-black text-white px-2 py-1 group-hover:bg-white group-hover:text-black transition-colors duration-300`,
              children: `LTD ED`,
            }),
        ],
      }),
      (0, s.jsx)(`div`, {
        className: `relative w-full aspect-4/5 bg-gray-50 border-b border-black group-hover:border-gray-800 transition-colors duration-300 p-8 flex items-center justify-center overflow-hidden`,
        children:
          f.length > 0
            ? (0, s.jsxs)(`div`, {
                className: `relative w-full h-full p-6`,
                children: [
                  (0, s.jsx)(a, {
                    src: f[0],
                    alt: t,
                    fill: !0,
                    sizes: `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`,
                    className: `object-contain transition-opacity duration-700 ${f.length > 1 ? `group-hover:opacity-0` : ``}`,
                    priority: !1,
                  }),
                  f.length > 1 &&
                    (0, s.jsx)(a, {
                      src: f[1],
                      alt: `${t} alternate`,
                      fill: !0,
                      sizes: `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`,
                      className: `object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-700 absolute inset-0 m-auto p-6`,
                      priority: !1,
                    }),
                ],
              })
            : (0, s.jsx)(`div`, {
                className: `text-[10px] font-bold tracking-widest uppercase opacity-30`,
                children: `No Image`,
              }),
      }),
      (0, s.jsxs)(`div`, {
        className: `p-5 flex flex-col grow justify-between`,
        children: [
          (0, s.jsxs)(`div`, {
            className: `flex justify-between items-start gap-4 mb-10`,
            children: [
              (0, s.jsx)(`h2`, {
                className: `text-xl md:text-2xl font-light text-black group-hover:text-white uppercase tracking-wide leading-tight transition-colors duration-300`,
                children: t,
              }),
              (0, s.jsx)(i, {
                size: 24,
                weight: `light`,
                className: `text-black group-hover:text-white transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0`,
              }),
            ],
          }),
          (0, s.jsxs)(`div`, {
            className: `flex justify-between items-end w-full`,
            children: [
              (0, s.jsxs)(`div`, {
                className: `flex flex-col`,
                children: [
                  (0, s.jsx)(`span`, {
                    className: `text-[10px] text-gray-500 group-hover:text-gray-400 tracking-widest uppercase mb-1 transition-colors duration-300`,
                    children: `Price`,
                  }),
                  (0, s.jsxs)(`span`, {
                    className: `text-base font-medium text-black group-hover:text-white tracking-widest transition-colors duration-300`,
                    children: [`৳`, l ? l.toFixed(2) : `295.00`],
                  }),
                ],
              }),
              u &&
                (0, s.jsxs)(`div`, {
                  className: `flex flex-col text-right`,
                  children: [
                    (0, s.jsx)(`span`, {
                      className: `text-[10px] text-gray-500 group-hover:text-gray-400 tracking-widest uppercase mb-1 transition-colors duration-300`,
                      children: `Size`,
                    }),
                    (0, s.jsx)(`span`, {
                      className: `text-sm font-light text-black group-hover:text-white tracking-wide transition-colors duration-300`,
                      children: u,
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
var l = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `d5aeae364892`,
    `default`,
  ),
  u = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `4e6d4b2267a1`,
    `default`,
  ),
  d = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `68edbad3543a`,
    `default`,
  ),
  f = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `f2725b52175a`,
    `default`,
  ),
  p = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `de376749aade`,
    `default`,
  ),
  m = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `fac0a94859e3`,
    `default`,
  ),
  h = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `ccc3d91abb21`,
    `default`,
  );
async function g() {
  let { data: e } = await (await n()).from(`frames`).select(`*`).eq(`collection`, `trending`),
    t = e || [];
  return (0, s.jsxs)(`div`, {
    className: `flex flex-col bg-white`,
    children: [
      (0, s.jsx)(u, {}),
      (0, s.jsx)(d, {}),
      (0, s.jsx)(f, {}),
      (0, s.jsx)(l, { text: `Gallery Quality Posters • Custom Frames • Nationwide Delivery` }),
      (0, s.jsxs)(`section`, {
        className: `w-full`,
        children: [
          (0, s.jsx)(`div`, {
            className: `flex justify-between items-center border-b border-black px-6 py-8 bg-black`,
            children: (0, s.jsx)(`h2`, {
              className: `text-xl md:text-3xl font-light tracking-widest text-white uppercase`,
              children: `Curated Selection`,
            }),
          }),
          (0, s.jsx)(m, {
            children: t.map((e) =>
              (0, s.jsx)(
                c,
                {
                  id: e.id,
                  title: e.title,
                  category: e.collection,
                  imageUrl: o(e.image_path),
                  price: e.price,
                  dimensions: e.dimensions,
                  isLimitedEdition: e.is_limited_edition,
                },
                e.id,
              ),
            ),
          }),
          t.length === 0 &&
            (0, s.jsx)(`div`, {
              className: `w-full py-32 bg-white flex justify-center border-b border-black`,
              children: (0, s.jsx)(`p`, {
                className: `text-black uppercase tracking-widest font-bold`,
                children: `No trending frames found.`,
              }),
            }),
        ],
      }),
      (0, s.jsx)(p, {}),
      (0, s.jsx)(h, {}),
      (0, s.jsx)(`section`, {
        className: `w-full py-24 md:py-40 px-6 flex justify-center items-center bg-black text-white overflow-hidden`,
        children: (0, s.jsx)(`h2`, {
          className: `text-[12vw] font-bold tracking-tighter uppercase leading-none text-center`,
          children: `Transform Your Space`,
        }),
      }),
    ],
  });
}
export { g as default };
