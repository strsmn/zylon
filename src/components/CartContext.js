/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/CartContext-32H9lpWC.js
 * Probable original path: src/components/CartContext.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
import { t as n } from "./jsx-runtime-7_pICZxP.js";
var r = e(t(), 1),
  i = n(),
  a = (0, r.createContext)(void 0),
  o = () => {
    try {
      let e = localStorage.getItem(`zylon_cart`);
      return e ? JSON.parse(e) : [];
    } catch (e) {
      return (console.error(`Failed to load cart`, e), []);
    }
  },
  s = (e) => {
    try {
      localStorage.setItem(`zylon_cart`, JSON.stringify(e));
    } catch (e) {
      console.error(`Failed to save cart`, e);
    }
  };
function c({ children: e }) {
  let [t, n] = (0, r.useState)([]),
    [c, l] = (0, r.useState)(!1),
    [u, d] = (0, r.useState)(!1);
  return (
    (0, r.useEffect)(() => {
      (n(o()), d(!0));
    }, []),
    (0, r.useEffect)(() => {
      u && s(t);
    }, [t, u]),
    (0, r.useEffect)(() => {
      c ? (document.body.style.overflow = `hidden`) : (document.body.style.overflow = `unset`);
    }, [c]),
    (0, i.jsx)(a.Provider, {
      value: {
        items: t,
        isCartOpen: c,
        addToCart: (e) => {
          n((t) => [...t, e]);
        },
        removeFromCart: (e) => {
          n((t) => {
            let n = t.findIndex((t) => t.id === e);
            if (n > -1) {
              let e = [...t];
              return (e.splice(n, 1), e);
            }
            return t;
          });
        },
        clearCart: () => n([]),
        openCart: () => l(!0),
        closeCart: () => l(!1),
      },
      children: e,
    })
  );
}
function l() {
  let e = (0, r.useContext)(a);
  if (e === void 0) throw Error(`useCart must be used within a CartProvider`);
  return e;
}
export { c as CartProvider, l as useCart };
