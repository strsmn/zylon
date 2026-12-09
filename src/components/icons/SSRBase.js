/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/List.es-CetPbBLP.js
 * Probable original path: vendored @phosphor-icons/react icon (reference copy)
 */
import { r as e } from "./rolldown-runtime-hePW80VL.js";
import { t } from "./framework~index~app-page-cache-render~app-page-cache~app-server-action-execution~metadata-r~jq6rq2kl-DuqsB0SW.js";
var n = e(t(), 1),
  r = n.forwardRef((e, t) => {
    let {
      alt: r,
      color: i = `currentColor`,
      size: a = `1em`,
      weight: o = `regular`,
      mirrored: s = !1,
      children: c,
      weights: l,
      ...u
    } = e;
    return n.createElement(
      `svg`,
      {
        ref: t,
        xmlns: `http://www.w3.org/2000/svg`,
        width: a,
        height: a,
        fill: i,
        viewBox: `0 0 256 256`,
        transform: s ? `scale(-1, 1)` : void 0,
        ...u,
      },
      !!r && n.createElement(`title`, null, r),
      c,
      l.get(o),
    );
  });
r.displayName = `SSRBase`;
export { r as t };
