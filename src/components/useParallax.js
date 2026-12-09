/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/hooks-LpCBbHzC.js
 * Probable original path: src/components/hooks/useParallax.ts (motion/scroll parallax)
 */
import { n as e, t } from "./use-transform-CfksHAXV.js";
function n({
  ref: n,
  offset: r = [`start start`, `end start`],
  yRange: i = [`0%`, `50%`],
  opacityRange: a = [0.1, 0],
}) {
  let { scrollYProgress: o } = e({ target: n, offset: r });
  return { scrollYProgress: o, y: t(o, [0, 1], i), opacity: t(o, [0, 1], a) };
}
export { n as t };
