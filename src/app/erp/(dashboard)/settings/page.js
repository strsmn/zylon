/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: public client chunk /_next/static/chunks/page-3UqWkDXB.js
 * Probable original path: src/app/erp/(dashboard)/settings/page.tsx ("use client")
 */
import { r as e } from "./rolldown-runtime-hePW80VL.js";
import { a as t, i as n } from "./framework-HEbfkHeE.js";
import { r, t as i } from "./index-Cp4M3cGg.js";
import { t as a } from "./Button-Bx7jxYD-.js";
import { t as o } from "./client-CFx55M6E.js";
var s = e(t(), 1),
  c = r(`ea11fdd7e680#updatePassword`, i, void 0, void 0, `updatePassword`),
  l = r(`ea11fdd7e680#updateStoreSettings`, i, void 0, void 0, `updateStoreSettings`),
  u = n();
function d() {
  let [e, t] = (0, s.useState)(!1),
    [n, r] = (0, s.useState)(null),
    [i, d] = (0, s.useState)(!1),
    [f, p] = (0, s.useState)(!1),
    [m, h] = (0, s.useState)(null),
    [g, _] = (0, s.useState)(!1),
    [v, y] = (0, s.useState)(null),
    [b, x] = (0, s.useState)(`account`);
  (0, s.useEffect)(() => {
    async function e() {
      let { data: e } = await o().from(`site_settings`).select(`*`).single();
      e && y(e);
    }
    e();
  }, []);
  async function S(e) {
    (t(!0), r(null), d(!1));
    let n = await c(e);
    if (n?.error) r(n.error);
    else if (n?.success) {
      d(!0);
      let e = document.getElementById(`password-form`);
      e && e.reset();
    }
    t(!1);
  }
  return (0, u.jsxs)(`div`, {
    className: `flex flex-col min-h-full`,
    children: [
      (0, u.jsx)(`header`, {
        className: `flex justify-between items-center px-8 py-5 md:px-12 md:py-6 border-b border-black bg-white sticky top-0 z-10`,
        children: (0, u.jsxs)(`div`, {
          children: [
            (0, u.jsx)(`h1`, {
              className: `text-2xl md:text-3xl font-bold tracking-tighter uppercase leading-none`,
              children: `Settings`,
            }),
            (0, u.jsx)(`p`, {
              className: `text-[10px] font-bold tracking-[0.2em] uppercase mt-2 opacity-50`,
              children: `Manage your account & store`,
            }),
          ],
        }),
      }),
      (0, u.jsxs)(`div`, {
        className: `flex border-b border-black bg-white px-8 md:px-12 pt-4 gap-8`,
        children: [
          (0, u.jsx)(`button`, {
            onClick: () => x(`account`),
            className: `pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-0 border-b-2 ${b === `account` ? `border-black text-black` : `border-transparent text-black/50 hover:text-black cursor-pointer`}`,
            children: `Account`,
          }),
          (0, u.jsx)(`button`, {
            onClick: () => x(`store`),
            className: `pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-0 border-b-2 ${b === `store` ? `border-black text-black` : `border-transparent text-black/50 hover:text-black cursor-pointer`}`,
            children: `Store Profile`,
          }),
        ],
      }),
      (0, u.jsxs)(`div`, {
        className: `flex-1 p-8 md:p-12`,
        children: [
          b === `account` &&
            (0, u.jsxs)(`div`, {
              className: `w-full max-w-lg bg-white border border-black p-8 md:p-12`,
              children: [
                (0, u.jsx)(`h2`, {
                  className: `text-xl font-bold uppercase tracking-widest mb-2`,
                  children: `Change Password`,
                }),
                (0, u.jsx)(`p`, {
                  className: `text-xs font-bold opacity-50 uppercase tracking-widest mb-8`,
                  children: `Update your master admin password.`,
                }),
                (0, u.jsxs)(`form`, {
                  id: `password-form`,
                  action: S,
                  className: `flex flex-col gap-6`,
                  children: [
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `New Password`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `password`,
                          name: `password`,
                          required: !0,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `Confirm Password`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `password`,
                          name: `confirmPassword`,
                          required: !0,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    n &&
                      (0, u.jsx)(`div`, {
                        className: `bg-black text-white text-xs p-3 uppercase font-bold tracking-wider`,
                        children: n,
                      }),
                    i &&
                      (0, u.jsx)(`div`, {
                        className: `bg-[#11E5D7]/20 border border-black text-black text-xs p-3 uppercase font-bold tracking-wider`,
                        children: `Password updated successfully!`,
                      }),
                    (0, u.jsx)(a, {
                      type: `submit`,
                      disabled: e,
                      className: `w-full mt-4 cursor-pointer`,
                      children: e ? `Updating...` : `Update Password`,
                    }),
                  ],
                }),
              ],
            }),
          b === `store` &&
            (0, u.jsxs)(`div`, {
              className: `w-full max-w-lg bg-white border border-black p-8 md:p-12`,
              children: [
                (0, u.jsx)(`h2`, {
                  className: `text-xl font-bold uppercase tracking-widest mb-2`,
                  children: `Store Profile`,
                }),
                (0, u.jsx)(`p`, {
                  className: `text-xs font-bold opacity-50 uppercase tracking-widest mb-8`,
                  children: `Update public contact info and banners.`,
                }),
                (0, u.jsxs)(`form`, {
                  action: async (e) => {
                    (p(!0), h(null), _(!1));
                    let t = await l(e);
                    (t?.error ? h(t.error) : _(!0), p(!1));
                  },
                  className: `flex flex-col gap-6`,
                  children: [
                    (0, u.jsx)(`h3`, {
                      className: `text-[10px] font-black bg-black text-white p-2 uppercase tracking-widest inline-block w-max`,
                      children: `Announcement Banner`,
                    }),
                    (0, u.jsx)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: (0, u.jsxs)(`label`, {
                        className: `flex items-center gap-2 text-xs font-bold uppercase cursor-pointer`,
                        children: [
                          (0, u.jsx)(`input`, {
                            type: `checkbox`,
                            name: `announcement_active`,
                            defaultChecked: v?.announcement_active || !1,
                            className: `accent-black w-4 h-4 cursor-pointer`,
                          }),
                          `Enable Banner`,
                        ],
                      }),
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `Banner Text`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `text`,
                          name: `announcement_text`,
                          defaultValue: v?.announcement_text || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    (0, u.jsx)(`h3`, {
                      className: `text-[10px] font-black bg-black text-white p-2 uppercase tracking-widest inline-block w-max mt-4`,
                      children: `Contact Info`,
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `Contact Email`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `email`,
                          name: `contact_email`,
                          defaultValue: v?.contact_email || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `Phone Number`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `text`,
                          name: `phone_number`,
                          defaultValue: v?.phone_number || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `WhatsApp Number`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `text`,
                          name: `whatsapp_number`,
                          defaultValue: v?.whatsapp_number || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                          placeholder: `e.g. 10000000000`,
                        }),
                      ],
                    }),
                    (0, u.jsx)(`h3`, {
                      className: `text-[10px] font-black bg-black text-white p-2 uppercase tracking-widest inline-block w-max mt-4`,
                      children: `Social Links`,
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `Instagram URL`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `url`,
                          name: `instagram_url`,
                          defaultValue: v?.instagram_url || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `Facebook URL`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `url`,
                          name: `facebook_url`,
                          defaultValue: v?.facebook_url || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    (0, u.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, u.jsx)(`label`, {
                          className: `text-[10px] font-bold tracking-[0.2em] uppercase`,
                          children: `TikTok URL`,
                        }),
                        (0, u.jsx)(`input`, {
                          type: `url`,
                          name: `tiktok_url`,
                          defaultValue: v?.tiktok_url || ``,
                          className: `border-b border-black outline-none px-0 py-3 rounded-none bg-transparent focus:border-b-2 transition-all`,
                        }),
                      ],
                    }),
                    m &&
                      (0, u.jsx)(`div`, {
                        className: `bg-black text-white text-xs p-3 uppercase font-bold tracking-wider mt-4`,
                        children: m,
                      }),
                    g &&
                      (0, u.jsx)(`div`, {
                        className: `bg-[#11E5D7]/20 border border-black text-black text-xs p-3 uppercase font-bold tracking-wider mt-4`,
                        children: `Settings updated successfully!`,
                      }),
                    (0, u.jsx)(a, {
                      type: `submit`,
                      disabled: f || !v,
                      className: `w-full mt-4 cursor-pointer`,
                      children: f ? `Saving...` : `Save Settings`,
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
export { d as default };
