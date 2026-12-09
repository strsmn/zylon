/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-CLbrmH0A.js
 * Probable original path: src/app/erp/(dashboard)/collections/page.tsx
 */
import { o as e } from "./server-Dc7u9170.js";
import { n as t, t as n } from "./encryption-runtime-D4Ks5otC.js";
import { t as r } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as i } from "./server-DhhxVOn4.js";
import { n as a, t as o } from "./DeleteWarningModal-DF08q94P.js";
import { addCollection as s, deleteCollection as c } from "./actions-C3SNnY-e.js";
import { t as l } from "./Button-LkRSj_nP.js";
var u = r(),
  d = 0;
async function f() {
  let { data: n, error: r } = await (
    await i()
  )
    .from(`collections`)
    .select(`*`)
    .order(`created_at`, { ascending: !1 });
  return (0, u.jsxs)(`div`, {
    className: `flex flex-col min-h-full`,
    children: [
      (0, u.jsx)(`header`, {
        className: `flex justify-between items-center px-8 py-5 md:px-12 md:py-6 border-b border-black bg-white sticky top-0 z-10`,
        children: (0, u.jsxs)(`div`, {
          children: [
            (0, u.jsx)(`h1`, {
              className: `text-2xl md:text-3xl font-bold tracking-tighter uppercase leading-none`,
              children: `Collections`,
            }),
            (0, u.jsx)(`p`, {
              className: `text-[10px] font-bold tracking-[0.2em] uppercase mt-2 opacity-50`,
              children: `Manage grouping categories`,
            }),
          ],
        }),
      }),
      (0, u.jsxs)(`div`, {
        className: `flex-1 p-8 md:p-12 flex flex-col md:flex-row gap-8 items-start`,
        children: [
          (0, u.jsxs)(`div`, {
            className: `w-full md:w-1/3 bg-white border border-black p-8`,
            children: [
              (0, u.jsx)(`h2`, {
                className: `text-sm font-bold uppercase tracking-wider mb-6`,
                children: `New Collection`,
              }),
              (0, u.jsxs)(`form`, {
                action: e(p, `3a46690973ed`, `$$hoist_0_anonymous_server_function`),
                className: `flex flex-col gap-4`,
                children: [
                  (0, u.jsxs)(`div`, {
                    className: `flex flex-col gap-2`,
                    children: [
                      (0, u.jsx)(`label`, {
                        className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                        children: `Name`,
                      }),
                      (0, u.jsx)(`input`, {
                        name: `name`,
                        required: !0,
                        placeholder: `e.g. Sports`,
                        className: `border border-black p-3 outline-none focus:ring-2 focus:ring-black/20`,
                      }),
                    ],
                  }),
                  (0, u.jsx)(l, {
                    type: `submit`,
                    className: `w-full mt-2 cursor-pointer`,
                    children: `Add Collection`,
                  }),
                ],
              }),
            ],
          }),
          (0, u.jsx)(`div`, {
            className: `w-full md:w-2/3 border border-black bg-white overflow-hidden`,
            children: (0, u.jsxs)(`table`, {
              className: `w-full text-left border-collapse`,
              children: [
                (0, u.jsx)(`thead`, {
                  children: (0, u.jsxs)(`tr`, {
                    className: `border-b border-black bg-black text-white`,
                    children: [
                      (0, u.jsx)(`th`, {
                        className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                        children: `Name`,
                      }),
                      (0, u.jsx)(`th`, {
                        className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                        children: `Slug`,
                      }),
                      (0, u.jsx)(`th`, {
                        className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase text-right`,
                        children: `Actions`,
                      }),
                    ],
                  }),
                }),
                (0, u.jsxs)(`tbody`, {
                  children: [
                    n?.map((n) =>
                      (0, u.jsxs)(
                        `tr`,
                        {
                          className: `border-b border-black hover:bg-gray-50 transition-colors duration-0`,
                          children: [
                            (0, u.jsx)(`td`, {
                              className: `p-4 font-bold uppercase text-sm`,
                              children: n.name,
                            }),
                            (0, u.jsx)(`td`, {
                              className: `p-4 text-xs font-mono`,
                              children: n.slug,
                            }),
                            (0, u.jsx)(`td`, {
                              className: `p-4 text-right`,
                              children: (0, u.jsx)(o, {
                                itemName: `the collection "${n.name}"`,
                                buttonContent: (0, u.jsx)(a, { size: 18, weight: `bold` }),
                                buttonClassName: `inline-flex items-center justify-center w-10 h-10 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors duration-0 cursor-pointer`,
                                onDelete: e(
                                  m,
                                  `3a46690973ed`,
                                  `$$hoist_1_anonymous_server_function`,
                                ).bind(null, t([{ id: n.id }])),
                              }),
                            }),
                          ],
                        },
                        n.id,
                      ),
                    ),
                    (!n || n.length === 0) &&
                      (0, u.jsx)(`tr`, {
                        children: (0, u.jsx)(`td`, {
                          colSpan: 3,
                          className: `p-12 text-center text-sm font-bold uppercase tracking-widest opacity-50`,
                          children: `No collections found.`,
                        }),
                      }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
async function p(e) {
  "use server";
  await s(e);
}
async function m(e) {
  let [t] = await n(e);
  await c(t.id);
}
export {
  p as $$hoist_0_anonymous_server_function,
  m as $$hoist_1_anonymous_server_function,
  f as default,
  d as revalidate,
};
