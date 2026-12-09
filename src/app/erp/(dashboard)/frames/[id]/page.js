/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/_next/static/page-hJlh9rkw.js
 * Probable original path: src/app/erp/(dashboard)/frames/[id]/page.tsx
 */
import { a as e } from "./server-Dc7u9170.js";
import { n as t } from "./navigation-server-_QVPQggN.js";
import "./navigation.react-server-BSNnFsEx.js";
import { t as n } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~ng0ix34e-Ds3sTRhi.js";
import { t as r } from "./server-DhhxVOn4.js";
var i = e(
    () => {
      throw Error(`Unexpectedly client reference export 'default' is called on server`);
    },
    `5ecacef8f257`,
    `default`,
  ),
  a = n(),
  o = 0;
async function s({ params: e }) {
  let { id: n } = await e,
    o = await r(),
    { data: s } = await o.from(`collections`).select(`*`);
  if (n === `new`) return (0, a.jsx)(i, { initialData: null, id: `new`, collections: s || [] });
  let { data: c } = await o.from(`frames`).select(`*`).eq(`id`, n).single();
  return (c || t(), (0, a.jsx)(i, { initialData: c, id: n, collections: s || [] }));
}
export { s as default, o as revalidate };
