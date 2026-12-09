/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-BXhebPDs.js
 * Probable original path: src/app/(main)/frames/[category]/page.tsx
 */
import { n as e } from "./navigation-server-_QVPQggN.js";
import "./navigation.react-server-BSNnFsEx.js";
import { t } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as n } from "./server-DhhxVOn4.js";
import { t as r } from "./link-DuiSE6Qm.js";
import { t as i } from "./ArrowUpRight.es-Dye3aJpD.js";
import { t as a } from "./supabase-MfVVTQGY.js";
import { n as o, t as s } from "./utils-CrkESv0S.js";
var c = t();
async function l() {
  let { data: e } = await a.from(`collections`).select(`slug`);
  return e ? e.map((e) => ({ category: e.slug })) : [];
}
async function u({ params: e }, t) {
  let n = (await e).category,
    r = n.charAt(0).toUpperCase() + n.slice(1);
  return {
    title: `${r} Archive | Zylon Studio`,
    description: `Explore the ${r} collection at Zylon Studio. High-quality diecast, sports frames, and more.`,
  };
}
async function d({ params: t }) {
  let a = (await t).category.toLowerCase(),
    l = await n(),
    { data: u } = await l.from(`collections`).select(`slug`).eq(`slug`, a).single();
  u || e();
  let { data: d } = await l.from(`frames`).select(`*`).eq(`collection`, a),
    f = d || [];
  return (0, c.jsxs)(`div`, {
    className: `w-full min-h-screen bg-white text-black pt-16 md:pt-24 flex flex-col font-sans`,
    children: [
      (0, c.jsxs)(`div`, {
        className: `w-full border-b border-black px-6 md:px-12 py-16 md:py-32 flex flex-col justify-center`,
        children: [
          (0, c.jsx)(`p`, {
            className: `text-[10px] font-bold tracking-[0.3em] uppercase text-black/50 mb-6 md:mb-12`,
            children: `The Archives`,
          }),
          (0, c.jsx)(`h1`, {
            className: `text-[13vw] md:text-[18vw] leading-[0.8] font-bold tracking-tighter uppercase text-black wrap-break-word hyphens-auto`,
            children: a,
          }),
        ],
      }),
      (0, c.jsxs)(`div`, {
        className: `w-full bg-black gap-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-black`,
        children: [
          f.map((e, t) =>
            (0, c.jsxs)(
              r,
              {
                href: `/frames/${a}/${e.id}`,
                className: `group flex flex-col bg-white hover:bg-black hover:text-white transition-colors duration-0`,
                children: [
                  (0, c.jsx)(`div`, {
                    className: `w-full bg-white group-hover:bg-black border-b border-black p-8 md:p-16 flex justify-center items-center transition-colors duration-0`,
                    children: (0, c.jsx)(o, {
                      src: s(e.image_path),
                      alt: e.title,
                      width: 1200,
                      height: 1200,
                      className: `w-full h-auto object-contain`,
                      sizes: `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`,
                      priority: t < 4,
                    }),
                  }),
                  (0, c.jsxs)(`div`, {
                    className: `w-full p-8 md:p-10 flex flex-col grow justify-between`,
                    children: [
                      (0, c.jsxs)(`div`, {
                        className: `flex justify-between items-start gap-4 mb-16`,
                        children: [
                          (0, c.jsx)(`h2`, {
                            className: `text-3xl md:text-5xl font-bold tracking-tighter uppercase leading-[0.85]`,
                            children: e.title,
                          }),
                          (0, c.jsx)(i, {
                            size: 40,
                            weight: `bold`,
                            className: `shrink-0 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300`,
                          }),
                        ],
                      }),
                      (0, c.jsxs)(`div`, {
                        className: `w-full flex justify-between items-end`,
                        children: [
                          (0, c.jsxs)(`div`, {
                            className: `flex flex-col`,
                            children: [
                              (0, c.jsx)(`span`, {
                                className: `text-[10px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2`,
                                children: `Dimensions`,
                              }),
                              (0, c.jsx)(`span`, {
                                className: `text-sm font-semibold tracking-wide uppercase`,
                                children: e.dimensions,
                              }),
                            ],
                          }),
                          (0, c.jsxs)(`div`, {
                            className: `flex flex-col text-right`,
                            children: [
                              (0, c.jsx)(`span`, {
                                className: `text-[10px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2`,
                                children: `Price`,
                              }),
                              (0, c.jsxs)(`span`, {
                                className: `text-2xl font-bold tracking-tighter`,
                                children: [`৳`, e.price?.toFixed(2)],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              e.id,
            ),
          ),
          f.length === 0 &&
            (0, c.jsx)(`div`, {
              className: `col-span-full bg-white py-32 flex justify-center items-center`,
              children: (0, c.jsx)(`p`, {
                className: `text-[10px] font-bold tracking-[0.2em] uppercase text-black`,
                children: `No frames available.`,
              }),
            }),
        ],
      }),
    ],
  });
}
export { d as default, u as generateMetadata, l as generateStaticParams };
