/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/AnalyticsChart-pSKbcp48.js
 * Probable original path: src/components/AnalyticsChart.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
import {
  A as r,
  Dt as i,
  E as a,
  Ft as o,
  It as s,
  Jt as c,
  P as l,
  Pt as u,
  Rt as d,
  Ut as f,
  Vt as p,
  Wt as m,
  Zt as h,
  a as g,
  c as _,
  i as v,
  j as y,
  l as b,
  o as x,
  st as S,
  t as C,
  tn as w,
  zt as T,
} from "./Tooltip-DCnx-ZEo.js";
import { t as E } from "./IconBase.es-BcSM3Elp.js";
var D = e(t(), 1),
  O = new Map([
    [
      `bold`,
      D.createElement(
        D.Fragment,
        null,
        D.createElement(`path`, {
          d: `M236,208a12,12,0,0,1-12,12H32a12,12,0,0,1-12-12V48a12,12,0,0,1,24,0v99l43.51-43.52a12,12,0,0,1,17,0L128,127l43-43H160a12,12,0,0,1,0-24h40a12,12,0,0,1,12,12v40a12,12,0,0,1-24,0V101l-51.51,51.52a12,12,0,0,1-17,0L96,129,44,181v15H224A12,12,0,0,1,236,208Z`,
        }),
      ),
    ],
    [
      `duotone`,
      D.createElement(
        D.Fragment,
        null,
        D.createElement(`path`, { d: `M224,64V208H32V48H208A16,16,0,0,1,224,64Z`, opacity: `0.2` }),
        D.createElement(`path`, {
          d: `M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z`,
        }),
      ),
    ],
    [
      `fill`,
      D.createElement(
        D.Fragment,
        null,
        D.createElement(`path`, {
          d: `M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z`,
        }),
      ),
    ],
    [
      `light`,
      D.createElement(
        D.Fragment,
        null,
        D.createElement(`path`, {
          d: `M230,208a6,6,0,0,1-6,6H32a6,6,0,0,1-6-6V48a6,6,0,0,1,12,0V161.52l53.76-53.76a6,6,0,0,1,8.48,0L128,135.51,185.52,78H160a6,6,0,0,1,0-12h40a6,6,0,0,1,6,6v40a6,6,0,0,1-12,0V86.48l-61.76,61.76a6,6,0,0,1-8.48,0L96,120.49l-58,58V202H224A6,6,0,0,1,230,208Z`,
        }),
      ),
    ],
    [
      `regular`,
      D.createElement(
        D.Fragment,
        null,
        D.createElement(`path`, {
          d: `M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z`,
        }),
      ),
    ],
    [
      `thin`,
      D.createElement(
        D.Fragment,
        null,
        D.createElement(`path`, {
          d: `M228,208a4,4,0,0,1-4,4H32a4,4,0,0,1-4-4V48a4,4,0,0,1,8,0V166.34l57.17-57.17a4,4,0,0,1,5.66,0L128,138.34,190.34,76H160a4,4,0,0,1,0-8h40a4,4,0,0,1,4,4v40a4,4,0,0,1-8,0V81.66l-65.17,65.17a4,4,0,0,1-5.66,0L96,117.66l-60,60V204H224A4,4,0,0,1,228,208Z`,
        }),
      ),
    ],
  ]),
  k = (0, D.createContext)({ grid: { stroke: `#ccc`, fill: `none` } });
k.Provider;
var ee = () => (0, D.useContext)(k),
  A = [`x1`, `y1`, `x2`, `y2`, `key`],
  j = [`offset`],
  M = [`xAxisId`, `yAxisId`],
  N = [`xAxisId`, `yAxisId`];
function P(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function F(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? P(Object(n), !0).forEach(function (t) {
          I(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : P(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function I(e, t, n) {
  return (
    (t = L(t)) in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function L(e) {
  var t = R(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function R(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function z() {
  return (
    (z = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    z.apply(null, arguments)
  );
}
function B(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = V(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]), t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]));
  }
  return i;
}
function V(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var H = (e) => {
  var t = e.fill;
  if (!t || t === `none`) return null;
  var n = e.fillOpacity,
    r = e.x,
    i = e.y,
    a = e.width,
    o = e.height,
    s = e.ry;
  return D.createElement(`rect`, {
    x: r,
    y: i,
    ry: s,
    width: a,
    height: o,
    stroke: `none`,
    fill: t,
    fillOpacity: n,
    className: `recharts-cartesian-grid-bg`,
  });
};
function U(e) {
  var t = e.option,
    n = e.lineItemProps,
    r;
  if (D.isValidElement(t)) r = D.cloneElement(t, n);
  else if (typeof t == `function`) r = t(n);
  else {
    var i = n.x1,
      a = n.y1,
      o = n.x2,
      s = n.y2,
      c = n.key,
      u = B(n, A),
      d = l(u) ?? {};
    d.offset;
    var f = B(d, j),
      p = Array.isArray(f.strokeDasharray) ? f.strokeDasharray.join(`,`) : f.strokeDasharray;
    r = D.createElement(
      `line`,
      z({}, f, { strokeDasharray: p, x1: i, y1: a, x2: o, y2: s, fill: `none`, key: c }),
    );
  }
  return r;
}
function W(e) {
  var t = e.x,
    n = e.width,
    r = e.horizontal,
    i = r === void 0 || r,
    a = e.horizontalPoints;
  if (!i || !a || !a.length) return null;
  (e.xAxisId, e.yAxisId);
  var o = B(e, M),
    s = a.map((e, r) => {
      var a = F(F({}, o), {}, { x1: t, y1: e, x2: t + n, y2: e, key: `line-${r}`, index: r });
      return D.createElement(U, { key: `line-${r}`, option: i, lineItemProps: a });
    });
  return D.createElement(`g`, { className: `recharts-cartesian-grid-horizontal` }, s);
}
function G(e) {
  var t = e.y,
    n = e.height,
    r = e.vertical,
    i = r === void 0 || r,
    a = e.verticalPoints;
  if (!i || !a || !a.length) return null;
  (e.xAxisId, e.yAxisId);
  var o = B(e, N),
    s = a.map((e, r) => {
      var a = F(F({}, o), {}, { x1: e, y1: t, x2: e, y2: t + n, key: `line-${r}`, index: r });
      return D.createElement(U, { option: i, lineItemProps: a, key: `line-${r}` });
    });
  return D.createElement(`g`, { className: `recharts-cartesian-grid-vertical` }, s);
}
function K(e) {
  var t = e.horizontalFill,
    n = e.fillOpacity,
    r = e.x,
    i = e.y,
    a = e.width,
    o = e.height,
    s = e.horizontalPoints,
    c = e.horizontal;
  if (!(c === void 0 || c) || !t || !t.length || s == null) return null;
  var l = s.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
  i !== l[0] && l.unshift(0);
  var u = l.map((e, s) => {
    var c = l[s + 1],
      u = c == null ? i + o - e : c - e;
    if (u <= 0) return null;
    var d = s % t.length;
    return D.createElement(`rect`, {
      key: `react-${s}`,
      y: e,
      x: r,
      height: u,
      width: a,
      stroke: `none`,
      fill: t[d],
      fillOpacity: n,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return D.createElement(`g`, { className: `recharts-cartesian-gridstripes-horizontal` }, u);
}
function q(e) {
  var t = e.vertical,
    n = t === void 0 || t,
    r = e.verticalFill,
    i = e.fillOpacity,
    a = e.x,
    o = e.y,
    s = e.width,
    c = e.height,
    l = e.verticalPoints;
  if (!n || !r || !r.length) return null;
  var u = l.map((e) => Math.round(e + a - a)).sort((e, t) => e - t);
  a !== u[0] && u.unshift(0);
  var d = u.map((e, t) => {
    var n = u[t + 1],
      l = n == null ? a + s - e : n - e;
    if (l <= 0) return null;
    var d = t % r.length;
    return D.createElement(`rect`, {
      key: `react-${t}`,
      x: e,
      y: o,
      width: l,
      height: c,
      stroke: `none`,
      fill: r[d],
      fillOpacity: i,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return D.createElement(`g`, { className: `recharts-cartesian-gridstripes-vertical` }, d);
}
var J = (e, t) => {
    var n = e.xAxis,
      r = e.width,
      i = e.height,
      a = e.offset;
    return f(
      _(F(F(F({}, x), n), {}, { ticks: m(n, !0), viewBox: { x: 0, y: 0, width: r, height: i } })),
      a.left,
      a.left + a.width,
      t,
    );
  },
  Y = (e, t) => {
    var n = e.yAxis,
      r = e.width,
      i = e.height,
      a = e.offset;
    return f(
      _(F(F(F({}, x), n), {}, { ticks: m(n, !0), viewBox: { x: 0, y: 0, width: r, height: i } })),
      a.top,
      a.top + a.height,
      t,
    );
  },
  te = {
    horizontal: !0,
    vertical: !0,
    horizontalPoints: [],
    verticalPoints: [],
    verticalFill: [],
    horizontalFill: [],
    xAxisId: 0,
    yAxisId: 0,
    syncWithTicks: !1,
    zIndex: i.grid,
  };
function X(e) {
  var t = o(),
    n = u(),
    r = s(),
    i = F(
      F({}, y(e, te)),
      {},
      {
        x: w(e.x) ? e.x : r.left,
        y: w(e.y) ? e.y : r.top,
        width: w(e.width) ? e.width : r.width,
        height: w(e.height) ? e.height : r.height,
      },
    ),
    l = i.xAxisId,
    d = i.yAxisId,
    f = i.x,
    m = i.y,
    g = i.width,
    _ = i.height,
    v = i.syncWithTicks,
    b = i.horizontalValues,
    x = i.verticalValues,
    C = p(),
    E = h((e) => S(e, `xAxis`, l, C)),
    O = h((e) => S(e, `yAxis`, d, C)),
    k = ee(),
    A = {
      stroke: i.stroke ?? k.grid.stroke,
      strokeWidth: i.strokeWidth ?? k.grid.strokeWidth,
      strokeOpacity: i.strokeOpacity ?? k.grid.strokeOpacity,
      strokeDasharray: i.strokeDasharray ?? k.grid.strokeDasharray,
    };
  if (!c(g) || !c(_) || !w(f) || !w(m)) return null;
  var j = i.verticalCoordinatesGenerator || J,
    M = i.horizontalCoordinatesGenerator || Y,
    N = i.horizontalPoints,
    P = i.verticalPoints;
  if ((!N || !N.length) && typeof M == `function`) {
    var I = b && b.length,
      L = M(
        {
          yAxis: O ? F(F({}, O), {}, { ticks: I ? b : O.ticks }) : void 0,
          width: t ?? g,
          height: n ?? _,
          offset: r,
        },
        I ? !0 : v,
      );
    (T(
      Array.isArray(L),
      `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof L}]`,
    ),
      Array.isArray(L) && (N = L));
  }
  if ((!P || !P.length) && typeof j == `function`) {
    var R = x && x.length,
      B = j(
        {
          xAxis: E ? F(F({}, E), {}, { ticks: R ? x : E.ticks }) : void 0,
          width: t ?? g,
          height: n ?? _,
          offset: r,
        },
        R ? !0 : v,
      );
    (T(
      Array.isArray(B),
      `verticalCoordinatesGenerator should return Array but instead it returned [${typeof B}]`,
    ),
      Array.isArray(B) && (P = B));
  }
  return D.createElement(
    a,
    { zIndex: i.zIndex },
    D.createElement(
      `g`,
      { className: `recharts-cartesian-grid` },
      D.createElement(H, {
        fill: i.fill ?? k.grid.fill,
        fillOpacity: i.fillOpacity ?? k.grid.fillOpacity,
        x: i.x,
        y: i.y,
        width: i.width,
        height: i.height,
        ry: i.ry,
      }),
      D.createElement(K, z({}, i, { horizontalPoints: N })),
      D.createElement(q, z({}, i, { verticalPoints: P })),
      D.createElement(W, z({}, i, A, { offset: r, horizontalPoints: N, xAxis: E, yAxis: O })),
      D.createElement(G, z({}, i, A, { offset: r, verticalPoints: P, xAxis: E, yAxis: O })),
    ),
  );
}
X.displayName = `CartesianGrid`;
var Z = D.forwardRef((e, t) => D.createElement(E, { ref: t, ...e, weights: O }));
Z.displayName = `ChartLineUpIcon`;
var Q = Z,
  $ = n(),
  ne = ({ active: e, payload: t, label: n }) =>
    e && t && t.length
      ? (0, $.jsxs)(`div`, {
          className: `bg-white border-2 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`,
          children: [
            (0, $.jsx)(`p`, {
              className: `font-bold uppercase tracking-widest text-xs mb-2 border-b-2 border-black pb-2`,
              children: n,
            }),
            t.map((e, t) =>
              (0, $.jsxs)(
                `p`,
                {
                  className: `text-sm font-medium flex justify-between gap-8 mb-1`,
                  children: [
                    (0, $.jsxs)(`span`, {
                      className: `uppercase text-[10px] tracking-wider opacity-70`,
                      children: [e.name, `:`],
                    }),
                    (0, $.jsx)(`span`, { className: `font-bold`, children: e.value }),
                  ],
                },
                t,
              ),
            ),
          ],
        })
      : null;
function re({ initialData: e }) {
  let [t, n] = (0, D.useState)(e),
    [i, a] = (0, D.useState)(!1);
  if (
    ((0, D.useEffect)(() => {
      a(!0);
    }, []),
    !i)
  )
    return (0, $.jsx)(`div`, {
      className: `h-87.5 w-full border border-black bg-gray-50 flex items-center justify-center font-bold uppercase tracking-widest opacity-50`,
      children: `Loading Chart...`,
    });
  if (!t || t.length === 0)
    return (0, $.jsxs)(`div`, {
      className: `border border-black p-8 bg-white flex flex-col items-center justify-center h-87.5`,
      children: [
        (0, $.jsx)(Q, { size: 48, weight: `bold`, className: `mb-4 opacity-20` }),
        (0, $.jsx)(`h3`, {
          className: `text-xl font-bold uppercase tracking-widest mb-2`,
          children: `No Analytics Data`,
        }),
        (0, $.jsx)(`p`, {
          className: `text-xs uppercase tracking-widest opacity-50`,
          children: `Check back later when there is traffic.`,
        }),
      ],
    });
  let o = t.reduce((e, t) => e + t.pageViews, 0),
    s = t.reduce((e, t) => e + t.activeUsers, 0);
  return (0, $.jsxs)(`div`, {
    className: `border border-black bg-white flex flex-col`,
    children: [
      (0, $.jsxs)(`div`, {
        className: `border-b border-black p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50`,
        children: [
          (0, $.jsxs)(`div`, {
            children: [
              (0, $.jsxs)(`h2`, {
                className: `text-lg font-bold uppercase tracking-widest flex items-center gap-2`,
                children: [(0, $.jsx)(Q, { weight: `bold` }), `Traffic Overview`],
              }),
              (0, $.jsx)(`p`, {
                className: `text-[10px] uppercase font-bold tracking-[0.2em] opacity-50 mt-1`,
                children: `Last 30 Days`,
              }),
            ],
          }),
          (0, $.jsxs)(`div`, {
            className: `flex gap-8`,
            children: [
              (0, $.jsxs)(`div`, {
                className: `flex flex-col`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: `text-[10px] uppercase font-bold tracking-[0.2em] opacity-50`,
                    children: `Total Views`,
                  }),
                  (0, $.jsx)(`span`, {
                    className: `text-2xl font-bold`,
                    children: o.toLocaleString(),
                  }),
                ],
              }),
              (0, $.jsxs)(`div`, {
                className: `flex flex-col`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: `text-[10px] uppercase font-bold tracking-[0.2em] opacity-50`,
                    children: `Active Users`,
                  }),
                  (0, $.jsx)(`span`, {
                    className: `text-2xl font-bold`,
                    children: s.toLocaleString(),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, $.jsx)(`div`, {
        className: `h-87.5 w-full p-6`,
        children: (0, $.jsx)(d, {
          width: `100%`,
          height: `100%`,
          children: (0, $.jsxs)(r, {
            data: t,
            margin: { top: 5, right: 10, left: -20, bottom: 0 },
            children: [
              (0, $.jsx)(X, { strokeDasharray: `3 3`, stroke: `#e5e7eb`, vertical: !1 }),
              (0, $.jsx)(g, {
                dataKey: `date`,
                tick: { fontSize: 10, fontWeight: `bold`, fill: `#000` },
                tickMargin: 12,
                axisLine: { stroke: `#000`, strokeWidth: 2 },
                tickLine: { stroke: `#000`, strokeWidth: 2 },
              }),
              (0, $.jsx)(v, {
                tick: { fontSize: 10, fontWeight: `bold`, fill: `#000` },
                axisLine: !1,
                tickLine: !1,
              }),
              (0, $.jsx)(C, { content: (0, $.jsx)(ne, {}) }),
              (0, $.jsx)(b, {
                type: `monotone`,
                name: `Page Views`,
                dataKey: `pageViews`,
                stroke: `#000`,
                strokeWidth: 4,
                dot: { r: 4, strokeWidth: 2, fill: `#fff` },
                activeDot: { r: 6, strokeWidth: 3, fill: `#000` },
              }),
              (0, $.jsx)(b, {
                type: `monotone`,
                name: `Active Users`,
                dataKey: `activeUsers`,
                stroke: `#666`,
                strokeWidth: 3,
                strokeDasharray: `5 5`,
                dot: { r: 3, fill: `#666` },
              }),
            ],
          }),
        }),
      }),
    ],
  });
}
export { re as default };
