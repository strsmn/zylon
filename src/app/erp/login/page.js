/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: public client chunk /_next/static/chunks/page-CJyACKpR.js
 * Probable original path: src/app/erp/login/page.tsx ("use client")
 */
import { r as e } from "./rolldown-runtime-hePW80VL.js";
import { a as t, i as n } from "./framework-HEbfkHeE.js";
import { r, t as i } from "./index-Cp4M3cGg.js";
import { t as a } from "./ZylonLogo-DUObMDgR.js";
var o = e(t(), 1),
  s = r(`938f97166579#login`, i, void 0, void 0, `login`),
  c = n();
function l() {
  let [e, t] = (0, o.useState)(null),
    [n, r] = (0, o.useState)(!1);
  async function i(e) {
    (r(!0), t(null));
    let n = await s(e);
    n?.error && (t(n.error), r(!1));
  }
  return (0, c.jsxs)(`div`, {
    className: `min-h-screen bg-white flex flex-col items-center justify-center p-6 text-black font-sans relative overflow-hidden`,
    children: [
      (0, c.jsx)(`div`, {
        className: `absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03]`,
        children: (0, c.jsx)(a, { className: `w-[150vw] h-auto text-black` }),
      }),
      (0, c.jsxs)(`div`, {
        className: `w-full max-w-md border border-black flex flex-col relative z-10 bg-white shadow-none`,
        children: [
          (0, c.jsxs)(`div`, {
            className: `p-10 md:p-12 border-b border-black flex flex-col items-center justify-center bg-white text-black`,
            children: [
              (0, c.jsx)(a, { className: `w-32 md:w-40 h-auto text-black mb-8` }),
              (0, c.jsxs)(`div`, {
                className: `w-full text-center flex flex-col items-center gap-1`,
                children: [
                  (0, c.jsx)(`h1`, {
                    className: `text-xl md:text-2xl font-bold tracking-tighter uppercase leading-none`,
                    children: `ERP Terminal`,
                  }),
                  (0, c.jsx)(`p`, {
                    className: `text-[9px] font-bold tracking-[0.3em] uppercase opacity-40`,
                    children: `System Access Required`,
                  }),
                ],
              }),
            ],
          }),
          (0, c.jsx)(`div`, {
            className: `p-10 md:p-12 bg-white`,
            children: (0, c.jsxs)(`form`, {
              action: i,
              className: `flex flex-col gap-8`,
              children: [
                (0, c.jsxs)(`div`, {
                  className: `flex flex-col gap-3`,
                  children: [
                    (0, c.jsx)(`label`, {
                      className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                      children: `Email Identity`,
                    }),
                    (0, c.jsx)(`input`, {
                      name: `email`,
                      type: `email`,
                      required: !0,
                      placeholder: `admin@example.com`,
                      className: `border border-black outline-none px-4 py-4 rounded-none bg-white focus:bg-black focus:text-white transition-colors duration-0 placeholder:text-gray-400 focus:placeholder:text-gray-600 text-sm font-medium`,
                    }),
                  ],
                }),
                (0, c.jsxs)(`div`, {
                  className: `flex flex-col gap-3`,
                  children: [
                    (0, c.jsx)(`label`, {
                      className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                      children: `Passcode`,
                    }),
                    (0, c.jsx)(`input`, {
                      name: `password`,
                      type: `password`,
                      required: !0,
                      placeholder: `••••••••`,
                      className: `border border-black outline-none px-4 py-4 rounded-none bg-white focus:bg-black focus:text-white transition-colors duration-0 placeholder:text-gray-400 focus:placeholder:text-gray-600 text-sm font-medium`,
                    }),
                  ],
                }),
                e &&
                  (0, c.jsx)(`div`, {
                    className: `bg-red-600 text-white text-[10px] p-4 uppercase font-bold tracking-widest border border-black flex items-center justify-center text-center`,
                    children: e,
                  }),
                (0, c.jsx)(`button`, {
                  type: `submit`,
                  disabled: n,
                  className: `w-full mt-4 bg-black text-white px-8 py-5 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black border border-black transition-colors duration-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-black disabled:hover:text-white`,
                  children: n ? `Authenticating...` : `Initialize Session`,
                }),
              ],
            }),
          }),
        ],
      }),
      (0, c.jsx)(`div`, {
        className: `mt-8 text-center text-[9px] uppercase font-bold tracking-[0.3em] opacity-30 relative z-10`,
        children: (0, c.jsx)(`p`, { children: `Zylon Studio © 2026` }),
      }),
    ],
  });
}
export { l as default };
