/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/DeleteWarningModal-DHIuwOBd.js
 * Probable original path: src/components/DeleteWarningModal.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
var r = e(t(), 1),
  i = n();
function a({ onDelete: e, itemName: t, buttonContent: n, buttonClassName: a }) {
  let [o, s] = (0, r.useState)(!1),
    [c, l] = (0, r.useTransition)();
  return (0, i.jsxs)(i.Fragment, {
    children: [
      (0, i.jsx)(`button`, { type: `button`, onClick: () => s(!0), className: a, children: n }),
      o &&
        (0, i.jsx)(`div`, {
          className: `fixed inset-0 z-100 flex items-center justify-center bg-white/20 backdrop-blur-md p-4 text-left`,
          children: (0, i.jsxs)(`div`, {
            className: `bg-white border border-black p-8 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200`,
            children: [
              (0, i.jsx)(`h3`, {
                className: `text-xl font-bold uppercase tracking-widest mb-4 text-red-600`,
                children: `Warning`,
              }),
              (0, i.jsxs)(`p`, {
                className: `text-sm font-medium mb-8`,
                children: [
                  `Are you sure you want to delete `,
                  t,
                  `? This action cannot be undone.`,
                ],
              }),
              (0, i.jsxs)(`div`, {
                className: `flex justify-end gap-4`,
                children: [
                  (0, i.jsx)(`button`, {
                    onClick: () => s(!1),
                    disabled: c,
                    className: `px-6 py-2 text-xs font-bold uppercase tracking-widest border border-black hover:bg-gray-100 cursor-pointer`,
                    children: `Cancel`,
                  }),
                  (0, i.jsx)(`button`, {
                    onClick: () => {
                      l(async () => {
                        (await e(), s(!1));
                      });
                    },
                    disabled: c,
                    className: `px-6 py-2 text-xs font-bold uppercase tracking-widest bg-red-600 text-white border border-red-600 hover:bg-red-700 disabled:opacity-50 cursor-pointer flex items-center justify-center min-w-25`,
                    children: c ? `Deleting...` : `Delete`,
                  }),
                ],
              }),
            ],
          }),
        }),
    ],
  });
}
export { a as default };
