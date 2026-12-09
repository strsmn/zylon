/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-BFP1ggJT.js
 * Probable original path: src/app/erp/(dashboard)/leads/page.tsx
 */
import { o as e } from "./server-Dc7u9170.js";
import { n as t, t as n } from "./encryption-runtime-D4Ks5otC.js";
import { t as r } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as i } from "./server-DhhxVOn4.js";
import { t as a } from "./CheckCircle.es-CNdnz5EE.js";
import { n as o, t as s } from "./DeleteWarningModal-DF08q94P.js";
import { deleteLead as c, updateLeadStatus as l } from "./actions-fVTVrva8.js";
var u = r(),
  d = 0;
async function f() {
  let { data: n, error: r } = await (
    await i()
  )
    .from(`leads`)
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
              children: `Leads`,
            }),
            (0, u.jsx)(`p`, {
              className: `text-[10px] font-bold tracking-[0.2em] uppercase mt-2 opacity-50`,
              children: `Manage customer inquiries`,
            }),
          ],
        }),
      }),
      (0, u.jsx)(`div`, {
        className: `flex-1 p-8 md:p-12`,
        children: (0, u.jsx)(`div`, {
          className: `w-full border border-black bg-white overflow-hidden`,
          children: (0, u.jsxs)(`table`, {
            className: `w-full text-left border-collapse`,
            children: [
              (0, u.jsx)(`thead`, {
                children: (0, u.jsxs)(`tr`, {
                  className: `border-b border-black bg-black text-white`,
                  children: [
                    (0, u.jsx)(`th`, {
                      className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                      children: `Date`,
                    }),
                    (0, u.jsx)(`th`, {
                      className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                      children: `Contact`,
                    }),
                    (0, u.jsx)(`th`, {
                      className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                      children: `Message`,
                    }),
                    (0, u.jsx)(`th`, {
                      className: `p-4 text-[10px] font-bold tracking-[0.2em] uppercase`,
                      children: `Status`,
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
                            className: `p-4 text-xs font-mono`,
                            children: new Date(n.created_at).toLocaleDateString(),
                          }),
                          (0, u.jsx)(`td`, {
                            className: `p-4 font-bold uppercase text-sm`,
                            children: n.phone_number,
                          }),
                          (0, u.jsx)(`td`, {
                            className: `p-4 text-xs tracking-wide max-w-xs truncate`,
                            children: n.message,
                          }),
                          (0, u.jsx)(`td`, {
                            className: `p-4 text-xs font-bold uppercase`,
                            children: (0, u.jsx)(`span`, {
                              className: `px-2 py-1 border border-black ${n.status === `resolved` ? `bg-[#11E5D7]/20 text-black` : `bg-yellow-100 text-yellow-800`}`,
                              children: n.status || `new`,
                            }),
                          }),
                          (0, u.jsxs)(`td`, {
                            className: `p-4 text-right flex items-center justify-end gap-2`,
                            children: [
                              n.status !== `resolved` &&
                                (0, u.jsx)(`form`, {
                                  action: e(
                                    p,
                                    `f9e199f3cf21`,
                                    `$$hoist_0_anonymous_server_function`,
                                  ).bind(null, t([{ id: n.id }])),
                                  children: (0, u.jsx)(`button`, {
                                    type: `submit`,
                                    title: `Mark Resolved`,
                                    className: `inline-flex items-center justify-center w-10 h-10 border border-black hover:bg-[#11E5D7] hover:text-black transition-colors duration-0 cursor-pointer`,
                                    children: (0, u.jsx)(a, { size: 18, weight: `bold` }),
                                  }),
                                }),
                              (0, u.jsx)(s, {
                                itemName: `this lead from ${n.phone_number}`,
                                buttonContent: (0, u.jsx)(o, { size: 18, weight: `bold` }),
                                buttonClassName: `inline-flex items-center justify-center w-10 h-10 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors duration-0 cursor-pointer`,
                                onDelete: e(
                                  m,
                                  `f9e199f3cf21`,
                                  `$$hoist_1_anonymous_server_function`,
                                ).bind(null, t([{ id: n.id }])),
                              }),
                            ],
                          }),
                        ],
                      },
                      n.id,
                    ),
                  ),
                  (!n || n.length === 0) &&
                    (0, u.jsx)(`tr`, {
                      children: (0, u.jsx)(`td`, {
                        colSpan: 5,
                        className: `p-12 text-center text-sm font-bold uppercase tracking-widest opacity-50`,
                        children: `No leads found.`,
                      }),
                    }),
                ],
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
async function p(e) {
  let [t] = await n(e);
  await l(t.id, `resolved`);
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
