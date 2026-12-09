/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/IconBase.es-BcSM3Elp.js
 * Probable original path: vendored @phosphor-icons/react icon (reference copy)
 */
import { i as e, t } from "./react-DJibUF-Z.js";
var n = e(t(), 1),
  r = (0, n.createContext)({ color: `currentColor`, size: `1em`, weight: `regular`, mirrored: !1 }),
  i = n.forwardRef((e, t) => {
    let { alt: i, color: a, size: o, weight: s, mirrored: c, children: l, weights: u, ...d } = e,
      {
        color: f = `currentColor`,
        size: p,
        weight: m = `regular`,
        mirrored: h = !1,
        ...g
      } = n.useContext(r);
    return n.createElement(
      `svg`,
      {
        ref: t,
        xmlns: `http://www.w3.org/2000/svg`,
        width: o ?? p,
        height: o ?? p,
        fill: a ?? f,
        viewBox: `0 0 256 256`,
        transform: c || h ? `scale(-1, 1)` : void 0,
        ...g,
        ...d,
      },
      !!i && n.createElement(`title`, null, i),
      l,
      u.get(s ?? m),
    );
  });
i.displayName = `IconBase`;
export { i as t };
