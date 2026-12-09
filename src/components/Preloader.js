/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/Preloader-CT6nTRId.js
 * Probable original path: src/components/Preloader.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import { a as r, t as i } from "./react-three-fiber.esm-DfQCpa3B.js";
var a = e(t(), 1),
  o = n(),
  s = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,
  c = `
  uniform float uTime;
  varying vec2 vUv;

  // 3D Simplex Noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 = v - i + dot(i, C.xxx) ;

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute( permute( permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

    float n_ = 0.142857142857; // 1.0/7.0
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );

    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );

    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    vec2 uv = vUv;
    
    // Slow, luxurious movement
    float t = uTime * 0.15;
    
    // Create fluid ripples by combining multiple noise layers
    float n1 = snoise(vec3(uv * 2.0, t));
    float n2 = snoise(vec3(uv * 4.0 + n1, t * 1.5));
    float intensity = snoise(vec3(uv * 1.5 + n2 * 0.5, t * 0.5));
    
    // Smooth the intensity for a silky look
    intensity = smoothstep(-0.2, 0.8, intensity);
    
    // Light theme fluid colors (Premium Whites and Light Grays)
    vec3 color1 = vec3(1.0, 1.0, 1.0);     // Pure White
    vec3 color2 = vec3(0.95, 0.95, 0.95);  // Very light cool gray
    vec3 color3 = vec3(0.85, 0.85, 0.85);  // Silver/light gray
    
    // Mix colors based on intensity
    vec3 finalColor = mix(color3, color1, intensity + n1 * 0.2);
    finalColor = mix(finalColor, color2, n2 * 0.3);
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;
function l() {
  let e = (0, a.useRef)(null),
    t = (0, a.useMemo)(() => ({ uTime: { value: 0 } }), []);
  return (
    r((t) => {
      if (e.current) {
        let n = e.current.material;
        n.uniforms.uTime.value = t.clock.elapsedTime;
      }
    }),
    (0, o.jsxs)(`mesh`, {
      ref: e,
      children: [
        (0, o.jsx)(`planeGeometry`, { args: [2, 2] }),
        (0, o.jsx)(`shaderMaterial`, {
          vertexShader: s,
          fragmentShader: c,
          uniforms: t,
          depthWrite: !1,
          depthTest: !1,
        }),
      ],
    })
  );
}
function u() {
  let [e, t] = (0, a.useState)(!0),
    [n, r] = (0, a.useState)(!1),
    s = (0, a.useRef)(null);
  return (
    (0, a.useEffect)(() => {
      if (!s.current) return;
      s.current.querySelectorAll(`path`).forEach((e) => {
        let t = e.getTotalLength();
        e.style.setProperty(`--length`, (t + 1).toString());
      });
      let e = setTimeout(() => {
          s.current && s.current.classList.add(`animate-logo`);
        }, 50),
        n = setTimeout(() => {
          r(!0);
        }, 3800),
        i = setTimeout(() => {
          t(!1);
        }, 4500);
      return () => {
        (clearTimeout(e), clearTimeout(n), clearTimeout(i));
      };
    }, []),
    e
      ? (0, o.jsxs)(`div`, {
          className: `fixed inset-0 z-100 bg-white flex justify-center items-center overflow-hidden transition-opacity duration-700 ${n ? `opacity-0` : `opacity-100`}`,
          children: [
            (0, o.jsx)(`div`, {
              className: `absolute inset-0 z-0`,
              children: (0, o.jsx)(i, {
                orthographic: !0,
                camera: { position: [0, 0, 1], zoom: 1 },
                children: (0, o.jsx)(l, {}),
              }),
            }),
            (0, o.jsx)(`div`, {
              className: `relative z-10 w-full max-w-150 p-8 flex justify-center items-center animate-breathe pointer-events-none`,
              children: (0, o.jsx)(`svg`, {
                ref: s,
                className: `preloader-logo w-full h-auto block`,
                viewBox: `0 340 1962 390`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                children: (0, o.jsxs)(`g`, {
                  id: `main-logo-paths`,
                  children: [
                    (0, o.jsx)(`path`, {
                      d: `M378.808 641.555V714.516H31.4625V654.134L242.89 431.477L40.272 430.219V352.226H378.808V411.35L147.244 641.555H378.808Z`,
                    }),
                    (0, o.jsx)(`path`, {
                      d: `M649.385 579.915V714.516H561.291V578.657L395.169 353.484H495.849L605.338 508.212L718.603 353.484H815.507L649.385 579.915Z`,
                    }),
                    (0, o.jsx)(`path`, {
                      d: `M894.793 642.813V353.484H868.364L811.732 425.187L810.473 719.548H1127.62L1078.53 642.813Z`,
                    }),
                    (0, o.jsx)(`path`, {
                      d: `M1106.22 542.177C1106.22 433.993 1181.73 354.742 1308.84 352.226C1429.65 348.452 1520.27 426.445 1521.53 532.113C1524.04 639.039 1446.02 723.322 1317.65 724.579C1191.8 725.837 1106.22 647.845 1106.22 542.177ZM1312.61 646.587C1370.51 650.36 1432.17 615.138 1434.69 543.435C1437.21 484.311 1396.93 431.477 1318.91 430.219C1243.4 428.961 1195.57 472.989 1193.06 539.661C1191.8 591.237 1229.55 646.587 1312.61 646.587Z`,
                    }),
                    (0, o.jsx)(`path`, {
                      d: `M1838.67 353.484L1837.41 586.205L1638.57 354.742H1560.54L1559.28 718.29H1644.86L1646.12 488.085L1852.51 718.29H1928.02L1930.54 354.742L1838.67 353.484Z`,
                    }),
                  ],
                }),
              }),
            }),
          ],
        })
      : null
  );
}
export { u as default };
