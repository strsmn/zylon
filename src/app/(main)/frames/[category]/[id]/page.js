/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-CxnLwExw.js
 * Probable original path: src/app/(main)/frames/[category]/[id]/page.tsx
 */
import { n as e } from "./navigation-server-_QVPQggN.js";
import "./navigation.react-server-BSNnFsEx.js";
import { t } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as n } from "./server-DhhxVOn4.js";
import { i as r, n as i, r as a, t as o } from "./AddToCartButton-DrcEhvDr.js";
import { t as s } from "./CheckCircle.es-CNdnz5EE.js";
import { t as c } from "./supabase-MfVVTQGY.js";
import { n as l, t as u } from "./utils-CrkESv0S.js";
var d = t();
async function f() {
  let { data: e } = await c.from(`frames`).select(`collection, id`);
  return (e || [])
    .filter((e) => e.collection !== `trending`)
    .map((e) => ({ category: e.collection, id: e.id }));
}
async function p({ params: e }, t) {
  let r = await e,
    { data: i } = await (
      await n()
    )
      .from(`frames`)
      .select(`*`)
      .eq(`id`, r.id)
      .eq(`collection`, r.category)
      .single();
  return i
    ? {
        title: `${i.title} | Zylon Studio`,
        description: i.description || void 0,
        openGraph: {
          title: `${i.title} | Zylon Studio`,
          description: i.description || void 0,
          images: [{ url: u(i.image_path), width: 1200, height: 1200, alt: i.title }],
        },
      }
    : {};
}
async function m({ params: t }) {
  let c = await t,
    f = await n(),
    { data: p } = await f
      .from(`frames`)
      .select(`*`)
      .eq(`id`, c.id)
      .eq(`collection`, c.category)
      .single();
  p || e();
  let { data: m } = await f.from(`site_settings`).select(`whatsapp_number`).single(),
    h = (m?.whatsapp_number || `10000000000`).replace(/\D/g, ``),
    g = `Hello, I'm interested in the frame: ${p.title} (${p.dimensions}, ${p.frame_color}) - ৳${p.price?.toFixed(2)}\nURL: https://example.com/frames/${p.collection}/${p.id}`,
    _ = `https://wa.me/${h}?text=${encodeURIComponent(g)}`;
  return (0, d.jsxs)(`div`, {
    className: `w-full min-h-screen bg-white flex flex-col md:flex-row mt-16 md:mt-24 font-sans text-black`,
    children: [
      (0, d.jsx)(`script`, {
        type: `application/ld+json`,
        dangerouslySetInnerHTML: {
          __html: JSON.stringify({
            "@context": `https://schema.org`,
            "@type": `Product`,
            name: p.title,
            image: u(p.image_path),
            description: p.description || `Premium frame from Zylon Studio`,
            sku: p.id,
            brand: { "@type": `Brand`, name: `Zylon Studio` },
            offers: {
              "@type": `Offer`,
              url: `https://example.com/frames/${p.collection}/${p.id}`,
              priceCurrency: `BDT`,
              price: p.price,
              itemCondition: `https://schema.org/NewCondition`,
              availability: `https://schema.org/InStock`,
              seller: { "@type": `Organization`, name: `Zylon Studio` },
            },
          }),
        },
      }),
      (0, d.jsx)(`div`, {
        className: `w-full md:w-[60%] border-b md:border-b-0 md:border-r border-black flex items-center justify-center bg-white p-6 md:p-16 lg:p-24`,
        children: (0, d.jsx)(l, {
          src: u(p.image_path),
          alt: p.title,
          width: 2e3,
          height: 2e3,
          className: `w-full h-auto object-contain`,
          sizes: `(max-width: 768px) 100vw, 60vw`,
          priority: !0,
        }),
      }),
      (0, d.jsxs)(`div`, {
        className: `w-full md:w-[40%] flex flex-col min-h-screen bg-white min-w-0`,
        children: [
          (0, d.jsxs)(`div`, {
            className: `p-8 md:p-12 lg:p-16 border-b border-black flex flex-col justify-center`,
            children: [
              (0, d.jsxs)(`p`, {
                className: `text-[10px] font-bold tracking-[0.3em] uppercase opacity-50 mb-6`,
                children: [p.collection, ` / `, p.subject_matter],
              }),
              (0, d.jsx)(`h1`, {
                className: `text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter uppercase leading-[0.85] mb-8 wrap-break-word hyphens-auto`,
                children: p.title,
              }),
              (0, d.jsxs)(`p`, {
                className: `text-4xl md:text-5xl font-bold tracking-tighter`,
                children: [`৳`, p.price?.toFixed(2)],
              }),
            ],
          }),
          (0, d.jsx)(`div`, {
            className: `p-8 md:p-12 lg:p-16 border-b border-black`,
            children: (0, d.jsx)(`p`, {
              className: `text-sm md:text-base leading-relaxed font-light`,
              children: p.description,
            }),
          }),
          (0, d.jsxs)(`div`, {
            className: `grid grid-cols-2 bg-black gap-px border-b border-black`,
            children: [
              (0, d.jsxs)(`div`, {
                className: `p-4 md:p-8 flex flex-col bg-white`,
                children: [
                  (0, d.jsx)(`span`, {
                    className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-40 mb-2`,
                    children: `Dimensions`,
                  }),
                  (0, d.jsx)(`span`, {
                    className: `text-sm font-bold tracking-wide uppercase`,
                    children: p.dimensions,
                  }),
                ],
              }),
              (0, d.jsxs)(`div`, {
                className: `p-4 md:p-8 flex flex-col bg-white`,
                children: [
                  (0, d.jsx)(`span`, {
                    className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-40 mb-2`,
                    children: `Frame Type`,
                  }),
                  (0, d.jsx)(`span`, {
                    className: `text-sm font-bold tracking-wide uppercase`,
                    children: p.frame_type,
                  }),
                ],
              }),
              (0, d.jsxs)(`div`, {
                className: `p-4 md:p-8 flex flex-col bg-white`,
                children: [
                  (0, d.jsx)(`span`, {
                    className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-40 mb-2`,
                    children: `Color`,
                  }),
                  (0, d.jsx)(`span`, {
                    className: `text-sm font-bold tracking-wide uppercase`,
                    children: p.frame_color,
                  }),
                ],
              }),
              (0, d.jsxs)(`div`, {
                className: `p-4 md:p-8 flex flex-col bg-white`,
                children: [
                  (0, d.jsx)(`span`, {
                    className: `text-[9px] font-bold tracking-[0.2em] uppercase opacity-40 mb-2`,
                    children: `Mood`,
                  }),
                  (0, d.jsx)(`span`, {
                    className: `text-sm font-bold tracking-wide uppercase`,
                    children: p.mood,
                  }),
                ],
              }),
            ],
          }),
          (0, d.jsxs)(`div`, {
            className: `p-8 md:p-12 border-b border-black flex flex-col gap-6`,
            children: [
              (0, d.jsxs)(`div`, {
                className: `flex items-center gap-4`,
                children: [
                  (0, d.jsx)(s, { size: 24, weight: `bold` }),
                  (0, d.jsx)(`span`, {
                    className: `text-[10px] tracking-[0.2em] uppercase font-bold`,
                    children: `Gallery Quality Printing`,
                  }),
                ],
              }),
              (0, d.jsxs)(`div`, {
                className: `flex items-center gap-4`,
                children: [
                  (0, d.jsx)(a, { size: 24, weight: `bold` }),
                  (0, d.jsx)(`span`, {
                    className: `text-[10px] tracking-[0.2em] uppercase font-bold`,
                    children: `Custom Hand-Assembled`,
                  }),
                ],
              }),
              (0, d.jsxs)(`div`, {
                className: `flex items-center gap-4`,
                children: [
                  (0, d.jsx)(i, { size: 24, weight: `bold` }),
                  (0, d.jsx)(`span`, {
                    className: `text-[10px] tracking-[0.2em] uppercase font-bold`,
                    children: `Nationwide Delivery`,
                  }),
                ],
              }),
            ],
          }),
          (0, d.jsxs)(`div`, {
            className: `w-full mt-auto flex flex-col border-t border-black`,
            children: [
              (0, d.jsxs)(`a`, {
                href: _,
                target: `_blank`,
                rel: `noopener noreferrer`,
                className: `w-full p-8 md:p-12 bg-white text-black hover:bg-black hover:text-white transition-colors duration-0 flex justify-between items-center group cursor-pointer border-b border-black`,
                children: [
                  (0, d.jsx)(`span`, {
                    className: `text-xl md:text-3xl font-bold tracking-tighter uppercase`,
                    children: `Order Now`,
                  }),
                  (0, d.jsx)(r, {
                    size: 40,
                    className: `transform group-hover:translate-x-2 transition-transform duration-300`,
                  }),
                ],
              }),
              (0, d.jsx)(o, { frame: p }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { m as default, p as generateMetadata, f as generateStaticParams };
