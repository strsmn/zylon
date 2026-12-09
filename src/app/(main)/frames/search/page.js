/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-C5dFH71z.js
 * Probable original path: src/app/(main)/frames/search/page.tsx
 */
import { t as e } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t } from "./server-DhhxVOn4.js";
import { t as n } from "./link-DuiSE6Qm.js";
import { t as r } from "./ArrowUpRight.es-Dye3aJpD.js";
import { n as i, t as a } from "./utils-CrkESv0S.js";
var o = e(),
  s = 0;
async function c({ searchParams: e }) {
  let s = await e,
    c = typeof s.q == `string` ? s.q : ``,
    l = [];
  if (c.trim()) {
    let { data: e } = await (await t()).from(`frames`).select(`*`).ilike(`title`, `%${c}%`);
    l = e || [];
  }
  return (0, o.jsxs)(`div`, {
    className: `w-full min-h-screen bg-white text-black pt-16 md:pt-24 flex flex-col font-sans`,
    children: [
      (0, o.jsxs)(`div`, {
        className: `w-full border-b border-black px-6 md:px-12 py-16 md:py-32 flex flex-col justify-center`,
        children: [
          (0, o.jsx)(`p`, {
            className: `text-[10px] font-bold tracking-[0.3em] uppercase text-black/50 mb-6 md:mb-12`,
            children: `Search Results`,
          }),
          (0, o.jsx)(`h1`, {
            className: `text-[10vw] leading-[0.8] font-bold tracking-tighter uppercase text-black wrap-break-word hyphens-auto`,
            children: c ? `"${c}"` : `NO QUERY`,
          }),
          (0, o.jsxs)(`p`, {
            className: `mt-8 text-sm md:text-base font-bold tracking-widest uppercase`,
            children: [l.length, ` `, l.length === 1 ? `Result` : `Results`, ` Found`],
          }),
        ],
      }),
      (0, o.jsxs)(`div`, {
        className: `w-full bg-black gap-px grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-black`,
        children: [
          l.map((e, t) =>
            (0, o.jsxs)(
              n,
              {
                href: `/frames/${e.collection}/${e.id}`,
                className: `group flex flex-col bg-white hover:bg-black hover:text-white transition-colors duration-0`,
                children: [
                  (0, o.jsx)(`div`, {
                    className: `w-full bg-white group-hover:bg-black border-b border-black p-8 md:p-16 flex justify-center items-center transition-colors duration-0`,
                    children: (0, o.jsx)(i, {
                      src: a(e.image_path),
                      alt: e.title,
                      width: 1200,
                      height: 1200,
                      className: `w-full h-auto object-contain`,
                      sizes: `(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`,
                      priority: t < 4,
                    }),
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `w-full p-8 md:p-10 flex flex-col grow justify-between`,
                    children: [
                      (0, o.jsxs)(`div`, {
                        className: `flex justify-between items-start gap-4 mb-16`,
                        children: [
                          (0, o.jsx)(`h2`, {
                            className: `text-3xl md:text-5xl font-bold tracking-tighter uppercase leading-[0.85]`,
                            children: e.title,
                          }),
                          (0, o.jsx)(r, {
                            size: 40,
                            weight: `bold`,
                            className: `shrink-0 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300`,
                          }),
                        ],
                      }),
                      (0, o.jsxs)(`div`, {
                        className: `w-full flex justify-between items-end`,
                        children: [
                          (0, o.jsxs)(`div`, {
                            className: `flex flex-col`,
                            children: [
                              (0, o.jsx)(`span`, {
                                className: `text-[10px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2`,
                                children: `Dimensions`,
                              }),
                              (0, o.jsx)(`span`, {
                                className: `text-sm font-semibold tracking-wide uppercase`,
                                children: e.dimensions,
                              }),
                            ],
                          }),
                          (0, o.jsxs)(`div`, {
                            className: `flex flex-col text-right`,
                            children: [
                              (0, o.jsx)(`span`, {
                                className: `text-[10px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2`,
                                children: `Price`,
                              }),
                              (0, o.jsxs)(`span`, {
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
          l.length === 0 &&
            (0, o.jsxs)(`div`, {
              className: `col-span-full bg-white py-32 flex justify-center items-center flex-col gap-4`,
              children: [
                (0, o.jsx)(`p`, {
                  className: `text-lg md:text-2xl font-bold tracking-tighter uppercase text-black`,
                  children: `No matches found`,
                }),
                (0, o.jsx)(`p`, {
                  className: `text-[10px] font-bold tracking-[0.2em] uppercase text-black/50`,
                  children: `Try searching for something else.`,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
export { c as default, s as revalidate };
