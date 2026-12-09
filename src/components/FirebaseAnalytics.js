/**
 * RECOVERED SOURCE — Cloudflare Worker "zylon"
 * Recovered from the live deployment on 2026-12-10. No source maps existed; this file
 * is the deployed, minified module de-minified (formatted) for readability. Semantics
 * are exact; variable names are compiler-generated (original names lost without source maps).
 * Deployed module: worker/ssr/_next/static/FirebaseAnalytics-t7vUHbXc.js
 * Probable original path: src/components/FirebaseAnalytics.tsx ("use client")
 */
import { i as e, t } from "./react-DJibUF-Z.js";
var n = e(t(), 1),
  r = () => void 0,
  i = function (e) {
    let t = [],
      n = 0;
    for (let r = 0; r < e.length; r++) {
      let i = e.charCodeAt(r);
      i < 128
        ? (t[n++] = i)
        : i < 2048
          ? ((t[n++] = (i >> 6) | 192), (t[n++] = (i & 63) | 128))
          : (i & 64512) == 55296 && r + 1 < e.length && (e.charCodeAt(r + 1) & 64512) == 56320
            ? ((i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++r) & 1023)),
              (t[n++] = (i >> 18) | 240),
              (t[n++] = ((i >> 12) & 63) | 128),
              (t[n++] = ((i >> 6) & 63) | 128),
              (t[n++] = (i & 63) | 128))
            : ((t[n++] = (i >> 12) | 224),
              (t[n++] = ((i >> 6) & 63) | 128),
              (t[n++] = (i & 63) | 128));
    }
    return t;
  },
  a = function (e) {
    let t = [],
      n = 0,
      r = 0;
    for (; n < e.length;) {
      let i = e[n++];
      if (i < 128) t[r++] = String.fromCharCode(i);
      else if (i > 191 && i < 224) {
        let a = e[n++];
        t[r++] = String.fromCharCode(((i & 31) << 6) | (a & 63));
      } else if (i > 239 && i < 365) {
        let a = e[n++],
          o = e[n++],
          s = e[n++],
          c = (((i & 7) << 18) | ((a & 63) << 12) | ((o & 63) << 6) | (s & 63)) - 65536;
        ((t[r++] = String.fromCharCode(55296 + (c >> 10))),
          (t[r++] = String.fromCharCode(56320 + (c & 1023))));
      } else {
        let a = e[n++],
          o = e[n++];
        t[r++] = String.fromCharCode(((i & 15) << 12) | ((a & 63) << 6) | (o & 63));
      }
    }
    return t.join(``);
  },
  o = {
    byteToCharMap_: null,
    charToByteMap_: null,
    byteToCharMapWebSafe_: null,
    charToByteMapWebSafe_: null,
    ENCODED_VALS_BASE: `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`,
    get ENCODED_VALS() {
      return this.ENCODED_VALS_BASE + `+/=`;
    },
    get ENCODED_VALS_WEBSAFE() {
      return this.ENCODED_VALS_BASE + `-_.`;
    },
    HAS_NATIVE_SUPPORT: typeof atob == `function`,
    encodeByteArray(e, t) {
      if (!Array.isArray(e)) throw Error(`encodeByteArray takes an array as a parameter`);
      this.init_();
      let n = t ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
        r = [];
      for (let t = 0; t < e.length; t += 3) {
        let i = e[t],
          a = t + 1 < e.length,
          o = a ? e[t + 1] : 0,
          s = t + 2 < e.length,
          c = s ? e[t + 2] : 0,
          l = i >> 2,
          u = ((i & 3) << 4) | (o >> 4),
          d = ((o & 15) << 2) | (c >> 6),
          f = c & 63;
        (s || ((f = 64), a || (d = 64)), r.push(n[l], n[u], n[d], n[f]));
      }
      return r.join(``);
    },
    encodeString(e, t) {
      return this.HAS_NATIVE_SUPPORT && !t ? btoa(e) : this.encodeByteArray(i(e), t);
    },
    decodeString(e, t) {
      return this.HAS_NATIVE_SUPPORT && !t ? atob(e) : a(this.decodeStringToByteArray(e, t));
    },
    decodeStringToByteArray(e, t) {
      this.init_();
      let n = t ? this.charToByteMapWebSafe_ : this.charToByteMap_,
        r = [];
      for (let t = 0; t < e.length;) {
        let i = n[e.charAt(t++)],
          a = t < e.length ? n[e.charAt(t)] : 0;
        ++t;
        let o = t < e.length ? n[e.charAt(t)] : 64;
        ++t;
        let c = t < e.length ? n[e.charAt(t)] : 64;
        if ((++t, i == null || a == null || o == null || c == null)) throw new s();
        let l = (i << 2) | (a >> 4);
        if ((r.push(l), o !== 64)) {
          let e = ((a << 4) & 240) | (o >> 2);
          if ((r.push(e), c !== 64)) {
            let e = ((o << 6) & 192) | c;
            r.push(e);
          }
        }
      }
      return r;
    },
    init_() {
      if (!this.byteToCharMap_) {
        ((this.byteToCharMap_ = {}),
          (this.charToByteMap_ = {}),
          (this.byteToCharMapWebSafe_ = {}),
          (this.charToByteMapWebSafe_ = {}));
        for (let e = 0; e < this.ENCODED_VALS.length; e++)
          ((this.byteToCharMap_[e] = this.ENCODED_VALS.charAt(e)),
            (this.charToByteMap_[this.byteToCharMap_[e]] = e),
            (this.byteToCharMapWebSafe_[e] = this.ENCODED_VALS_WEBSAFE.charAt(e)),
            (this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]] = e),
            e >= this.ENCODED_VALS_BASE.length &&
              ((this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)] = e),
              (this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)] = e)));
      }
    },
  },
  s = class extends Error {
    constructor() {
      (super(...arguments), (this.name = `DecodeBase64StringError`));
    }
  },
  c = function (e) {
    let t = i(e);
    return o.encodeByteArray(t, !0);
  },
  l = function (e) {
    return c(e).replace(/\./g, ``);
  },
  u = function (e) {
    try {
      return o.decodeString(e, !0);
    } catch (e) {
      console.error(`base64Decode failed: `, e);
    }
    return null;
  };
function d() {
  if (typeof self < `u`) return self;
  if (typeof global < `u`) return global;
  throw Error(`Unable to locate global object.`);
}
var f = () => d().__FIREBASE_DEFAULTS__,
  ee = () => {
    if (typeof process > `u` || process.env === void 0) return;
    let e = process.env.__FIREBASE_DEFAULTS__;
    if (e) return JSON.parse(e);
  },
  te = () => {
    if (typeof document > `u`) return;
    let e;
    try {
      e = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
    } catch {
      return;
    }
    let t = e && u(e[1]);
    return t && JSON.parse(t);
  },
  ne = () => {
    try {
      return r() || f() || ee() || te();
    } catch (e) {
      console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
      return;
    }
  },
  re = () => ne()?.config,
  ie = class {
    constructor() {
      ((this.reject = () => {}),
        (this.resolve = () => {}),
        (this.promise = new Promise((e, t) => {
          ((this.resolve = e), (this.reject = t));
        })));
    }
    wrapCallback(e) {
      return (t, n) => {
        (t ? this.reject(t) : this.resolve(n),
          typeof e == `function` &&
            (this.promise.catch(() => {}), e.length === 1 ? e(t) : e(t, n)));
      };
    }
  };
function ae() {
  let e =
    typeof chrome == `object`
      ? chrome.runtime
      : typeof browser == `object`
        ? browser.runtime
        : void 0;
  return typeof e == `object` && e.id !== void 0;
}
function oe() {
  try {
    return typeof indexedDB == `object`;
  } catch {
    return !1;
  }
}
function se() {
  return new Promise((e, t) => {
    try {
      let n = !0,
        r = `validate-browser-context-for-indexeddb-analytics-module`,
        i = self.indexedDB.open(r);
      ((i.onsuccess = () => {
        (i.result.close(), n || self.indexedDB.deleteDatabase(r), e(!0));
      }),
        (i.onupgradeneeded = () => {
          n = !1;
        }),
        (i.onerror = () => {
          t(i.error?.message || ``);
        }));
    } catch (e) {
      t(e);
    }
  });
}
function ce() {
  return !(typeof navigator > `u` || !navigator.cookieEnabled);
}
var le = `FirebaseError`,
  p = class e extends Error {
    constructor(t, n, r) {
      (super(n),
        (this.code = t),
        (this.customData = r),
        (this.name = le),
        Object.setPrototypeOf(this, e.prototype),
        Error.captureStackTrace && Error.captureStackTrace(this, m.prototype.create));
    }
  },
  m = class {
    constructor(e, t, n) {
      ((this.service = e), (this.serviceName = t), (this.errors = n));
    }
    create(e, ...t) {
      let n = t[0] || {},
        r = `${this.service}/${e}`,
        i = this.errors[e],
        a = i ? ue(i, n) : `Error`;
      return new p(r, `${this.serviceName}: ${a} (${r}).`, n);
    }
  };
function ue(e, t) {
  try {
    let n = 0,
      r = ``;
    for (; n < e.length;) {
      let i = e.indexOf(`{$`, n);
      if (i === -1) {
        r += e.substring(n);
        break;
      }
      let a = e.indexOf(`}`, i + 2);
      if (a === -1) {
        r += e.substring(n);
        break;
      }
      let o = e.substring(i + 2, a),
        s = t[o];
      ((r += e.substring(n, i) + (s == null ? `<${o}?>` : String(s))), (n = a + 1));
    }
    return r;
  } catch {
    return e;
  }
}
function h(e, t) {
  if (e === t) return !0;
  let n = Object.keys(e),
    r = Object.keys(t);
  for (let i of n) {
    if (!r.includes(i)) return !1;
    let n = e[i],
      a = t[i];
    if (de(n) && de(a)) {
      if (!h(n, a)) return !1;
    } else if (n !== a) return !1;
  }
  for (let e of r) if (!n.includes(e)) return !1;
  return !0;
}
function de(e) {
  return typeof e == `object` && !!e;
}
var fe = 1e3,
  pe = 2,
  me = 144e5,
  he = 0.5;
function ge(e, t = fe, n = pe) {
  let r = t * n ** +e,
    i = Math.round(he * r * (Math.random() - 0.5) * 2);
  return Math.min(me, r + i);
}
function _e(e) {
  return e && e._delegate ? e._delegate : e;
}
var g = class {
    constructor(e, t, n) {
      ((this.name = e),
        (this.instanceFactory = t),
        (this.type = n),
        (this.multipleInstances = !1),
        (this.serviceProps = {}),
        (this.instantiationMode = `LAZY`),
        (this.onInstanceCreated = null));
    }
    setInstantiationMode(e) {
      return ((this.instantiationMode = e), this);
    }
    setMultipleInstances(e) {
      return ((this.multipleInstances = e), this);
    }
    setServiceProps(e) {
      return ((this.serviceProps = e), this);
    }
    setInstanceCreatedCallback(e) {
      return ((this.onInstanceCreated = e), this);
    }
  },
  _ = `[DEFAULT]`,
  ve = class {
    constructor(e, t) {
      ((this.name = e),
        (this.container = t),
        (this.component = null),
        (this.instances = new Map()),
        (this.instancesDeferred = new Map()),
        (this.instancesOptions = new Map()),
        (this.onInitCallbacks = new Map()));
    }
    get(e) {
      let t = this.normalizeInstanceIdentifier(e);
      if (!this.instancesDeferred.has(t)) {
        let e = new ie();
        if (
          (this.instancesDeferred.set(t, e), this.isInitialized(t) || this.shouldAutoInitialize())
        )
          try {
            let n = this.getOrInitializeService({ instanceIdentifier: t });
            n && e.resolve(n);
          } catch {}
      }
      return this.instancesDeferred.get(t).promise;
    }
    getImmediate(e) {
      let t = this.normalizeInstanceIdentifier(e?.identifier),
        n = e?.optional ?? !1;
      if (this.isInitialized(t) || this.shouldAutoInitialize())
        try {
          return this.getOrInitializeService({ instanceIdentifier: t });
        } catch (e) {
          if (n) return null;
          throw e;
        }
      if (n) return null;
      throw Error(`Service ${this.name} is not available`);
    }
    getComponent() {
      return this.component;
    }
    setComponent(e) {
      if (e.name !== this.name)
        throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
      if (this.component) throw Error(`Component for ${this.name} has already been provided`);
      if (((this.component = e), this.shouldAutoInitialize())) {
        if (be(e))
          try {
            this.getOrInitializeService({ instanceIdentifier: _ });
          } catch {}
        for (let [e, t] of this.instancesDeferred.entries()) {
          let n = this.normalizeInstanceIdentifier(e);
          try {
            let e = this.getOrInitializeService({ instanceIdentifier: n });
            t.resolve(e);
          } catch {}
        }
      }
    }
    clearInstance(e = _) {
      (this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e));
    }
    async delete() {
      let e = Array.from(this.instances.values());
      await Promise.all([
        ...e.filter((e) => `INTERNAL` in e).map((e) => e.INTERNAL.delete()),
        ...e.filter((e) => `_delete` in e).map((e) => e._delete()),
      ]);
    }
    isComponentSet() {
      return this.component != null;
    }
    isInitialized(e = _) {
      return this.instances.has(e);
    }
    getOptions(e = _) {
      return this.instancesOptions.get(e) || {};
    }
    initialize(e = {}) {
      let { options: t = {} } = e,
        n = this.normalizeInstanceIdentifier(e.instanceIdentifier);
      if (this.isInitialized(n)) throw Error(`${this.name}(${n}) has already been initialized`);
      if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
      let r = this.getOrInitializeService({ instanceIdentifier: n, options: t });
      for (let [e, t] of this.instancesDeferred.entries())
        n === this.normalizeInstanceIdentifier(e) && t.resolve(r);
      return r;
    }
    onInit(e, t) {
      let n = this.normalizeInstanceIdentifier(t),
        r = this.onInitCallbacks.get(n) ?? new Set();
      (r.add(e), this.onInitCallbacks.set(n, r));
      let i = this.instances.get(n);
      return (
        i && e(i, n),
        () => {
          r.delete(e);
        }
      );
    }
    invokeOnInitCallbacks(e, t) {
      let n = this.onInitCallbacks.get(t);
      if (n)
        for (let r of n)
          try {
            r(e, t);
          } catch {}
    }
    getOrInitializeService({ instanceIdentifier: e, options: t = {} }) {
      let n = this.instances.get(e);
      if (
        !n &&
        this.component &&
        ((n = this.component.instanceFactory(this.container, {
          instanceIdentifier: ye(e),
          options: t,
        })),
        this.instances.set(e, n),
        this.instancesOptions.set(e, t),
        this.invokeOnInitCallbacks(n, e),
        this.component.onInstanceCreated)
      )
        try {
          this.component.onInstanceCreated(this.container, e, n);
        } catch {}
      return n || null;
    }
    normalizeInstanceIdentifier(e = _) {
      return this.component ? (this.component.multipleInstances ? e : _) : e;
    }
    shouldAutoInitialize() {
      return !!this.component && this.component.instantiationMode !== `EXPLICIT`;
    }
  };
function ye(e) {
  return e === _ ? void 0 : e;
}
function be(e) {
  return e.instantiationMode === `EAGER`;
}
var xe = class {
    constructor(e) {
      ((this.name = e), (this.providers = new Map()));
    }
    addComponent(e) {
      let t = this.getProvider(e.name);
      if (t.isComponentSet())
        throw Error(`Component ${e.name} has already been registered with ${this.name}`);
      t.setComponent(e);
    }
    addOrOverwriteComponent(e) {
      (this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name),
        this.addComponent(e));
    }
    getProvider(e) {
      if (this.providers.has(e)) return this.providers.get(e);
      let t = new ve(e, this);
      return (this.providers.set(e, t), t);
    }
    getProviders() {
      return Array.from(this.providers.values());
    }
  },
  Se = [],
  v;
(function (e) {
  ((e[(e.DEBUG = 0)] = `DEBUG`),
    (e[(e.VERBOSE = 1)] = `VERBOSE`),
    (e[(e.INFO = 2)] = `INFO`),
    (e[(e.WARN = 3)] = `WARN`),
    (e[(e.ERROR = 4)] = `ERROR`),
    (e[(e.SILENT = 5)] = `SILENT`));
})((v ||= {}));
var Ce = {
    debug: v.DEBUG,
    verbose: v.VERBOSE,
    info: v.INFO,
    warn: v.WARN,
    error: v.ERROR,
    silent: v.SILENT,
  },
  we = v.INFO,
  Te = {
    [v.DEBUG]: `log`,
    [v.VERBOSE]: `log`,
    [v.INFO]: `info`,
    [v.WARN]: `warn`,
    [v.ERROR]: `error`,
  },
  Ee = (e, t, ...n) => {
    if (t < e.logLevel) return;
    let r = new Date().toISOString(),
      i = Te[t];
    if (i) console[i](`[${r}]  ${e.name}:`, ...n);
    else throw Error(`Attempted to log a message with an invalid logType (value: ${t})`);
  },
  De = class {
    constructor(e) {
      ((this.name = e),
        (this._logLevel = we),
        (this._logHandler = Ee),
        (this._userLogHandler = null),
        Se.push(this));
    }
    get logLevel() {
      return this._logLevel;
    }
    set logLevel(e) {
      if (!(e in v)) throw TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
      this._logLevel = e;
    }
    setLogLevel(e) {
      this._logLevel = typeof e == `string` ? Ce[e] : e;
    }
    get logHandler() {
      return this._logHandler;
    }
    set logHandler(e) {
      if (typeof e != `function`)
        throw TypeError("Value assigned to `logHandler` must be a function");
      this._logHandler = e;
    }
    get userLogHandler() {
      return this._userLogHandler;
    }
    set userLogHandler(e) {
      this._userLogHandler = e;
    }
    debug(...e) {
      (this._userLogHandler && this._userLogHandler(this, v.DEBUG, ...e),
        this._logHandler(this, v.DEBUG, ...e));
    }
    log(...e) {
      (this._userLogHandler && this._userLogHandler(this, v.VERBOSE, ...e),
        this._logHandler(this, v.VERBOSE, ...e));
    }
    info(...e) {
      (this._userLogHandler && this._userLogHandler(this, v.INFO, ...e),
        this._logHandler(this, v.INFO, ...e));
    }
    warn(...e) {
      (this._userLogHandler && this._userLogHandler(this, v.WARN, ...e),
        this._logHandler(this, v.WARN, ...e));
    }
    error(...e) {
      (this._userLogHandler && this._userLogHandler(this, v.ERROR, ...e),
        this._logHandler(this, v.ERROR, ...e));
    }
  },
  Oe = (e, t) => t.some((t) => e instanceof t),
  ke,
  Ae;
function je() {
  return (ke ||= [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]);
}
function Me() {
  return (Ae ||= [
    IDBCursor.prototype.advance,
    IDBCursor.prototype.continue,
    IDBCursor.prototype.continuePrimaryKey,
  ]);
}
var Ne = new WeakMap(),
  y = new WeakMap(),
  Pe = new WeakMap(),
  b = new WeakMap(),
  x = new WeakMap();
function Fe(e) {
  let t = new Promise((t, n) => {
    let r = () => {
        (e.removeEventListener(`success`, i), e.removeEventListener(`error`, a));
      },
      i = () => {
        (t(C(e.result)), r());
      },
      a = () => {
        (n(e.error), r());
      };
    (e.addEventListener(`success`, i), e.addEventListener(`error`, a));
  });
  return (
    t
      .then((t) => {
        t instanceof IDBCursor && Ne.set(t, e);
      })
      .catch(() => {}),
    x.set(t, e),
    t
  );
}
function Ie(e) {
  if (y.has(e)) return;
  let t = new Promise((t, n) => {
    let r = () => {
        (e.removeEventListener(`complete`, i),
          e.removeEventListener(`error`, a),
          e.removeEventListener(`abort`, a));
      },
      i = () => {
        (t(), r());
      },
      a = () => {
        (n(e.error || new DOMException(`AbortError`, `AbortError`)), r());
      };
    (e.addEventListener(`complete`, i),
      e.addEventListener(`error`, a),
      e.addEventListener(`abort`, a));
  });
  y.set(e, t);
}
var S = {
  get(e, t, n) {
    if (e instanceof IDBTransaction) {
      if (t === `done`) return y.get(e);
      if (t === `objectStoreNames`) return e.objectStoreNames || Pe.get(e);
      if (t === `store`)
        return n.objectStoreNames[1] ? void 0 : n.objectStore(n.objectStoreNames[0]);
    }
    return C(e[t]);
  },
  set(e, t, n) {
    return ((e[t] = n), !0);
  },
  has(e, t) {
    return (e instanceof IDBTransaction && (t === `done` || t === `store`)) || t in e;
  },
};
function Le(e) {
  S = e(S);
}
function Re(e) {
  return e === IDBDatabase.prototype.transaction &&
    !(`objectStoreNames` in IDBTransaction.prototype)
    ? function (t, ...n) {
        let r = e.call(w(this), t, ...n);
        return (Pe.set(r, t.sort ? t.sort() : [t]), C(r));
      }
    : Me().includes(e)
      ? function (...t) {
          return (e.apply(w(this), t), C(Ne.get(this)));
        }
      : function (...t) {
          return C(e.apply(w(this), t));
        };
}
function ze(e) {
  return typeof e == `function`
    ? Re(e)
    : (e instanceof IDBTransaction && Ie(e), Oe(e, je()) ? new Proxy(e, S) : e);
}
function C(e) {
  if (e instanceof IDBRequest) return Fe(e);
  if (b.has(e)) return b.get(e);
  let t = ze(e);
  return (t !== e && (b.set(e, t), x.set(t, e)), t);
}
var w = (e) => x.get(e);
function Be(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
  let o = indexedDB.open(e, t),
    s = C(o);
  return (
    r &&
      o.addEventListener(`upgradeneeded`, (e) => {
        r(C(o.result), e.oldVersion, e.newVersion, C(o.transaction), e);
      }),
    n && o.addEventListener(`blocked`, (e) => n(e.oldVersion, e.newVersion, e)),
    s
      .then((e) => {
        (a && e.addEventListener(`close`, () => a()),
          i && e.addEventListener(`versionchange`, (e) => i(e.oldVersion, e.newVersion, e)));
      })
      .catch(() => {}),
    s
  );
}
var Ve = [`get`, `getKey`, `getAll`, `getAllKeys`, `count`],
  He = [`put`, `add`, `delete`, `clear`],
  T = new Map();
function Ue(e, t) {
  if (!(e instanceof IDBDatabase && !(t in e) && typeof t == `string`)) return;
  if (T.get(t)) return T.get(t);
  let n = t.replace(/FromIndex$/, ``),
    r = t !== n,
    i = He.includes(n);
  if (!(n in (r ? IDBIndex : IDBObjectStore).prototype) || !(i || Ve.includes(n))) return;
  let a = async function (e, ...t) {
    let a = this.transaction(e, i ? `readwrite` : `readonly`),
      o = a.store;
    return (r && (o = o.index(t.shift())), (await Promise.all([o[n](...t), i && a.done]))[0]);
  };
  return (T.set(t, a), a);
}
Le((e) => ({
  ...e,
  get: (t, n, r) => Ue(t, n) || e.get(t, n, r),
  has: (t, n) => !!Ue(t, n) || e.has(t, n),
}));
var We = class {
  constructor(e) {
    this.container = e;
  }
  getPlatformInfoString() {
    return this.container
      .getProviders()
      .map((e) => {
        if (Ge(e)) {
          let t = e.getImmediate();
          return `${t.library}/${t.version}`;
        }
        return null;
      })
      .filter((e) => e)
      .join(` `);
  }
};
function Ge(e) {
  return e.getComponent()?.type === `VERSION`;
}
var E = `@firebase/app`,
  Ke = `0.16.2`,
  D = new De(`@firebase/app`),
  qe = `@firebase/app-compat`,
  Je = `@firebase/analytics-compat`,
  Ye = `@firebase/analytics`,
  Xe = `@firebase/app-check-compat`,
  Ze = `@firebase/app-check`,
  Qe = `@firebase/auth`,
  $e = `@firebase/auth-compat`,
  et = `@firebase/database`,
  tt = `@firebase/data-connect`,
  nt = `@firebase/database-compat`,
  rt = `@firebase/functions`,
  it = `@firebase/functions-compat`,
  at = `@firebase/installations`,
  ot = `@firebase/installations-compat`,
  st = `@firebase/messaging`,
  ct = `@firebase/messaging-compat`,
  lt = `@firebase/performance`,
  ut = `@firebase/performance-compat`,
  dt = `@firebase/remote-config`,
  ft = `@firebase/remote-config-compat`,
  pt = `@firebase/storage`,
  mt = `@firebase/storage-compat`,
  ht = `@firebase/firestore`,
  gt = `@firebase/ai`,
  _t = `@firebase/firestore-compat`,
  vt = `firebase`,
  yt = `[DEFAULT]`,
  bt = {
    [E]: `fire-core`,
    [qe]: `fire-core-compat`,
    [Ye]: `fire-analytics`,
    [Je]: `fire-analytics-compat`,
    [Ze]: `fire-app-check`,
    [Xe]: `fire-app-check-compat`,
    [Qe]: `fire-auth`,
    [$e]: `fire-auth-compat`,
    [et]: `fire-rtdb`,
    [tt]: `fire-data-connect`,
    [nt]: `fire-rtdb-compat`,
    [rt]: `fire-fn`,
    [it]: `fire-fn-compat`,
    [at]: `fire-iid`,
    [ot]: `fire-iid-compat`,
    [st]: `fire-fcm`,
    [ct]: `fire-fcm-compat`,
    [lt]: `fire-perf`,
    [ut]: `fire-perf-compat`,
    [dt]: `fire-rc`,
    [ft]: `fire-rc-compat`,
    [pt]: `fire-gcs`,
    [mt]: `fire-gcs-compat`,
    [ht]: `fire-fst`,
    [_t]: `fire-fst-compat`,
    [gt]: `fire-vertex`,
    "fire-js": `fire-js`,
    [vt]: `fire-js-all`,
  },
  O = new Map(),
  xt = new Map(),
  k = new Map();
function St(e, t) {
  try {
    e.container.addComponent(t);
  } catch (n) {
    D.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`, n);
  }
}
function A(e) {
  let t = e.name;
  if (k.has(t)) return (D.debug(`There were multiple attempts to register component ${t}.`), !1);
  k.set(t, e);
  for (let t of O.values()) St(t, e);
  for (let t of xt.values()) St(t, e);
  return !0;
}
function Ct(e, t) {
  let n = e.container.getProvider(`heartbeat`).getImmediate({ optional: !0 });
  return (n && n.triggerHeartbeat(), e.container.getProvider(t));
}
var j = new m(`app`, `Firebase`, {
    "no-app": `No Firebase App '{$appName}' has been created - call initializeApp() first`,
    "bad-app-name": `Illegal App name: '{$appName}'`,
    "duplicate-app": `Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.`,
    "app-deleted": `Firebase App named '{$appName}' already deleted`,
    "server-app-deleted": `Firebase Server App has been deleted`,
    "no-options": `Need to provide options, when not being deployed to hosting via source.`,
    "invalid-app-argument": `firebase.{$appName}() takes either no argument or a Firebase App instance.`,
    "invalid-log-argument": "First argument to `onLog` must be null or a function.",
    "idb-open": `Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.`,
    "idb-get": `Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.`,
    "idb-set": `Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.`,
    "idb-delete": `Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.`,
    "finalization-registry-not-supported": `FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.`,
    "invalid-server-app-environment": `FirebaseServerApp is not for use in browser environments.`,
  }),
  wt = class {
    constructor(e, t, n) {
      ((this._isDeleted = !1),
        (this._options = { ...e }),
        (this._config = { ...t }),
        (this._name = t.name),
        (this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled),
        (this._container = n),
        this.container.addComponent(new g(`app`, () => this, `PUBLIC`)));
    }
    get automaticDataCollectionEnabled() {
      return (this.checkDestroyed(), this._automaticDataCollectionEnabled);
    }
    set automaticDataCollectionEnabled(e) {
      (this.checkDestroyed(), (this._automaticDataCollectionEnabled = e));
    }
    get name() {
      return (this.checkDestroyed(), this._name);
    }
    get options() {
      return (this.checkDestroyed(), this._options);
    }
    get config() {
      return (this.checkDestroyed(), this._config);
    }
    get container() {
      return this._container;
    }
    get isDeleted() {
      return this._isDeleted;
    }
    set isDeleted(e) {
      this._isDeleted = e;
    }
    checkDestroyed() {
      if (this.isDeleted) throw j.create(`app-deleted`, { appName: this._name });
    }
  };
function Tt(e, t = {}) {
  let n = e;
  typeof t != `object` && (t = { name: t });
  let r = { name: yt, automaticDataCollectionEnabled: !0, ...t },
    i = r.name;
  if (typeof i != `string` || !i) throw j.create(`bad-app-name`, { appName: String(i) });
  if (((n ||= re()), !n)) throw j.create(`no-options`);
  let a = O.get(i);
  if (a) {
    if (!h(n, a.options))
      throw j.create(`duplicate-app`, {
        appName: i,
        mismatchedParam: `options`,
        oldValue: JSON.stringify(a.options),
        newValue: JSON.stringify(n),
      });
    if (h(r, a.config)) return a;
    throw j.create(`duplicate-app`, {
      appName: i,
      mismatchedParam: `config`,
      oldValue: JSON.stringify(a.config),
      newValue: JSON.stringify(r),
    });
  }
  let o = new xe(i);
  for (let e of k.values()) o.addComponent(e);
  let s = new wt(n, r, o);
  return (O.set(i, s), s);
}
function Et(e = yt) {
  let t = O.get(e);
  if (!t && e === `[DEFAULT]` && re()) return Tt();
  if (!t) throw j.create(`no-app`, { appName: e });
  return t;
}
function Dt() {
  return Array.from(O.values());
}
function M(e, t, n) {
  let r = bt[e] ?? e;
  n && (r += `-${n}`);
  let i = r.match(/\s|\//),
    a = t.match(/\s|\//);
  if (i || a) {
    let e = [`Unable to register library "${r}" with version "${t}":`];
    (i && e.push(`library name "${r}" contains illegal characters (whitespace or "/")`),
      i && a && e.push(`and`),
      a && e.push(`version name "${t}" contains illegal characters (whitespace or "/")`),
      D.warn(e.join(` `)));
    return;
  }
  A(new g(`${r}-version`, () => ({ library: r, version: t }), `VERSION`));
}
var Ot = `firebase-heartbeat-database`,
  kt = 1,
  N = `firebase-heartbeat-store`,
  At = null;
function jt() {
  return (
    (At ||= Be(Ot, kt, {
      upgrade: (e, t) => {
        if (t === 0)
          try {
            e.createObjectStore(N);
          } catch (e) {
            console.warn(e);
          }
      },
    }).catch((e) => {
      throw j.create(`idb-open`, { originalErrorMessage: e.message });
    })),
    At
  );
}
async function Mt(e) {
  try {
    let t = (await jt()).transaction(N),
      n = await t.objectStore(N).get(Pt(e));
    return (await t.done, n);
  } catch (e) {
    if (e instanceof p) D.warn(e.message);
    else {
      let t = j.create(`idb-get`, { originalErrorMessage: e?.message });
      D.warn(t.message);
    }
  }
}
async function Nt(e, t) {
  try {
    let n = (await jt()).transaction(N, `readwrite`);
    (await n.objectStore(N).put(t, Pt(e)), await n.done);
  } catch (e) {
    if (e instanceof p) D.warn(e.message);
    else {
      let t = j.create(`idb-set`, { originalErrorMessage: e?.message });
      D.warn(t.message);
    }
  }
}
function Pt(e) {
  return `${e.name}!${e.options.appId}`;
}
var Ft = 1024,
  It = 30,
  Lt = class {
    constructor(e) {
      ((this.container = e), (this._heartbeatsCache = null));
      let t = this.container.getProvider(`app`).getImmediate();
      ((this._storage = new Bt(t)),
        (this._heartbeatsCachePromise = this._storage
          .read()
          .then((e) => ((this._heartbeatsCache = e), e))));
    }
    async triggerHeartbeat() {
      try {
        let e = this.container
            .getProvider(`platform-logger`)
            .getImmediate()
            .getPlatformInfoString(),
          t = Rt();
        if (
          (this._heartbeatsCache?.heartbeats == null &&
            ((this._heartbeatsCache = await this._heartbeatsCachePromise),
            this._heartbeatsCache?.heartbeats == null)) ||
          this._heartbeatsCache.lastSentHeartbeatDate === t ||
          this._heartbeatsCache.heartbeats.some((e) => e.date === t)
        )
          return;
        if (
          (this._heartbeatsCache.heartbeats.push({ date: t, agent: e }),
          this._heartbeatsCache.heartbeats.length > It)
        ) {
          let e = Ht(this._heartbeatsCache.heartbeats);
          this._heartbeatsCache.heartbeats.splice(e, 1);
        }
        return this._storage.overwrite(this._heartbeatsCache);
      } catch (e) {
        D.warn(e);
      }
    }
    async getHeartbeatsHeader() {
      try {
        if (
          (this._heartbeatsCache === null && (await this._heartbeatsCachePromise),
          this._heartbeatsCache?.heartbeats == null ||
            this._heartbeatsCache.heartbeats.length === 0)
        )
          return ``;
        let e = Rt(),
          { heartbeatsToSend: t, unsentEntries: n } = zt(this._heartbeatsCache.heartbeats),
          r = l(JSON.stringify({ version: 2, heartbeats: t }));
        return (
          (this._heartbeatsCache.lastSentHeartbeatDate = e),
          n.length > 0
            ? ((this._heartbeatsCache.heartbeats = n),
              await this._storage.overwrite(this._heartbeatsCache))
            : ((this._heartbeatsCache.heartbeats = []),
              this._storage.overwrite(this._heartbeatsCache)),
          r
        );
      } catch (e) {
        return (D.warn(e), ``);
      }
    }
  };
function Rt() {
  return new Date().toISOString().substring(0, 10);
}
function zt(e, t = Ft) {
  let n = [],
    r = e.slice();
  for (let i of e) {
    let e = n.find((e) => e.agent === i.agent);
    if (!e) {
      if ((n.push({ agent: i.agent, dates: [i.date] }), Vt(n) > t)) {
        n.pop();
        break;
      }
    } else if ((e.dates.push(i.date), Vt(n) > t)) {
      e.dates.pop();
      break;
    }
    r = r.slice(1);
  }
  return { heartbeatsToSend: n, unsentEntries: r };
}
var Bt = class {
  constructor(e) {
    ((this.app = e), (this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()));
  }
  async runIndexedDBEnvironmentCheck() {
    return oe()
      ? se()
          .then(() => !0)
          .catch(() => !1)
      : !1;
  }
  async read() {
    if (await this._canUseIndexedDBPromise) {
      let e = await Mt(this.app);
      return e?.heartbeats ? e : { heartbeats: [] };
    }
    return { heartbeats: [] };
  }
  async overwrite(e) {
    if (await this._canUseIndexedDBPromise) {
      let t = await this.read();
      return Nt(this.app, {
        lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? t.lastSentHeartbeatDate,
        heartbeats: e.heartbeats,
      });
    }
  }
  async add(e) {
    if (await this._canUseIndexedDBPromise) {
      let t = await this.read();
      return Nt(this.app, {
        lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? t.lastSentHeartbeatDate,
        heartbeats: [...t.heartbeats, ...e.heartbeats],
      });
    }
  }
};
function Vt(e) {
  return l(JSON.stringify({ version: 2, heartbeats: e })).length;
}
function Ht(e) {
  if (e.length === 0) return -1;
  let t = 0,
    n = e[0].date;
  for (let r = 1; r < e.length; r++) e[r].date < n && ((n = e[r].date), (t = r));
  return t;
}
function Ut(e) {
  (A(new g(`platform-logger`, (e) => new We(e), `PRIVATE`)),
    A(new g(`heartbeat`, (e) => new Lt(e), `PRIVATE`)),
    M(E, Ke, e),
    M(E, Ke, `esm2020`),
    M(`fire-js`, ``));
}
(Ut(``), M(`firebase`, `12.19.0`, `app`));
var Wt = `@firebase/installations`,
  P = `0.6.24`,
  Gt = 1e4,
  Kt = `w:${P}`,
  qt = `FIS_v2`,
  Jt = `https://firebaseinstallations.googleapis.com/v1`,
  Yt = 36e5,
  F = new m(`installations`, `Installations`, {
    "missing-app-config-values": `Missing App configuration value: "{$valueName}"`,
    "not-registered": `Firebase Installation is not registered.`,
    "installation-not-found": `Firebase Installation not found.`,
    "request-failed": `{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"`,
    "app-offline": `Could not process request. Application offline.`,
    "delete-pending-registration": `Can't delete installation while there is a pending registration request.`,
  });
function Xt(e) {
  return e instanceof p && e.code.includes(`request-failed`);
}
function Zt({ projectId: e }) {
  return `${Jt}/projects/${e}/installations`;
}
function Qt(e) {
  return { token: e.token, requestStatus: 2, expiresIn: rn(e.expiresIn), creationTime: Date.now() };
}
async function $t(e, t) {
  let n = (await t.json()).error;
  return F.create(`request-failed`, {
    requestName: e,
    serverCode: n.code,
    serverMessage: n.message,
    serverStatus: n.status,
  });
}
function en({ apiKey: e }) {
  return new Headers({
    "Content-Type": `application/json`,
    Accept: `application/json`,
    "x-goog-api-key": e,
  });
}
function tn(e, { refreshToken: t }) {
  let n = en(e);
  return (n.append(`Authorization`, an(t)), n);
}
async function nn(e) {
  let t = await e();
  return t.status >= 500 && t.status < 600 ? e() : t;
}
function rn(e) {
  return Number(e.replace(`s`, `000`));
}
function an(e) {
  return `${qt} ${e}`;
}
async function on({ appConfig: e, heartbeatServiceProvider: t }, { fid: n }) {
  let r = Zt(e),
    i = en(e),
    a = t.getImmediate({ optional: !0 });
  if (a) {
    let e = await a.getHeartbeatsHeader();
    e && i.append(`x-firebase-client`, e);
  }
  let o = { fid: n, authVersion: qt, appId: e.appId, sdkVersion: Kt },
    s = { method: `POST`, headers: i, body: JSON.stringify(o) },
    c = await nn(() => fetch(r, s));
  if (c.ok) {
    let e = await c.json();
    return {
      fid: e.fid || n,
      registrationStatus: 2,
      refreshToken: e.refreshToken,
      authToken: Qt(e.authToken),
    };
  }
  throw await $t(`Create Installation`, c);
}
function sn(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function cn(e) {
  return btoa(String.fromCharCode(...e))
    .replace(/\+/g, `-`)
    .replace(/\//g, `_`);
}
var ln = /^[cdef][\w-]{21}$/,
  I = ``;
function un() {
  try {
    let e = new Uint8Array(17);
    ((self.crypto || self.msCrypto).getRandomValues(e), (e[0] = 112 + (e[0] % 16)));
    let t = dn(e);
    return ln.test(t) ? t : I;
  } catch {
    return I;
  }
}
function dn(e) {
  return cn(e).substr(0, 22);
}
function L(e) {
  return `${e.appName}!${e.appId}`;
}
var fn = new Map();
function pn(e, t) {
  let n = L(e);
  (mn(n, t), hn(n, t));
}
function mn(e, t) {
  let n = fn.get(e);
  if (n) for (let e of n) e(t);
}
function hn(e, t) {
  let n = gn();
  (n && n.postMessage({ key: e, fid: t }), _n());
}
var R = null;
function gn() {
  return (
    !R &&
      `BroadcastChannel` in self &&
      ((R = new BroadcastChannel(`[Firebase] FID Change`)),
      (R.onmessage = (e) => {
        mn(e.data.key, e.data.fid);
      })),
    R
  );
}
function _n() {
  fn.size === 0 && R && (R.close(), (R = null));
}
var vn = `firebase-installations-database`,
  yn = 1,
  z = `firebase-installations-store`,
  bn = null;
function B() {
  return (
    (bn ||= Be(vn, yn, {
      upgrade: (e, t) => {
        t === 0 && e.createObjectStore(z);
      },
    })),
    bn
  );
}
async function V(e, t) {
  let n = L(e),
    r = (await B()).transaction(z, `readwrite`),
    i = r.objectStore(z),
    a = await i.get(n);
  return (await i.put(t, n), await r.done, (!a || a.fid !== t.fid) && pn(e, t.fid), t);
}
async function xn(e) {
  let t = L(e),
    n = (await B()).transaction(z, `readwrite`);
  (await n.objectStore(z).delete(t), await n.done);
}
async function H(e, t) {
  let n = L(e),
    r = (await B()).transaction(z, `readwrite`),
    i = r.objectStore(z),
    a = await i.get(n),
    o = t(a);
  return (
    o === void 0 ? await i.delete(n) : await i.put(o, n),
    await r.done,
    o && (!a || a.fid !== o.fid) && pn(e, o.fid),
    o
  );
}
async function U(e) {
  let t,
    n = await H(e.appConfig, (n) => {
      let r = Cn(e, Sn(n));
      return ((t = r.registrationPromise), r.installationEntry);
    });
  return n.fid === I
    ? { installationEntry: await t }
    : { installationEntry: n, registrationPromise: t };
}
function Sn(e) {
  return Dn(e || { fid: un(), registrationStatus: 0 });
}
function Cn(e, t) {
  if (t.registrationStatus === 0) {
    if (!navigator.onLine)
      return { installationEntry: t, registrationPromise: Promise.reject(F.create(`app-offline`)) };
    let n = { fid: t.fid, registrationStatus: 1, registrationTime: Date.now() };
    return { installationEntry: n, registrationPromise: wn(e, n) };
  }
  return t.registrationStatus === 1
    ? { installationEntry: t, registrationPromise: Tn(e) }
    : { installationEntry: t };
}
async function wn(e, t) {
  try {
    let n = await on(e, t);
    return V(e.appConfig, n);
  } catch (n) {
    throw (
      Xt(n) && n.customData.serverCode === 409
        ? await xn(e.appConfig)
        : await V(e.appConfig, { fid: t.fid, registrationStatus: 0 }),
      n
    );
  }
}
async function Tn(e) {
  let t = await En(e.appConfig);
  for (; t.registrationStatus === 1;) (await sn(100), (t = await En(e.appConfig)));
  if (t.registrationStatus === 0) {
    let { installationEntry: t, registrationPromise: n } = await U(e);
    return n || t;
  }
  return t;
}
function En(e) {
  return H(e, (e) => {
    if (!e) throw F.create(`installation-not-found`);
    return Dn(e);
  });
}
function Dn(e) {
  return On(e) ? { fid: e.fid, registrationStatus: 0 } : e;
}
function On(e) {
  return e.registrationStatus === 1 && e.registrationTime + Gt < Date.now();
}
async function kn({ appConfig: e, heartbeatServiceProvider: t }, n) {
  let r = An(e, n),
    i = tn(e, n),
    a = t.getImmediate({ optional: !0 });
  if (a) {
    let e = await a.getHeartbeatsHeader();
    e && i.append(`x-firebase-client`, e);
  }
  let o = { installation: { sdkVersion: Kt, appId: e.appId } },
    s = { method: `POST`, headers: i, body: JSON.stringify(o) },
    c = await nn(() => fetch(r, s));
  if (c.ok) return Qt(await c.json());
  throw await $t(`Generate Auth Token`, c);
}
function An(e, { fid: t }) {
  return `${Zt(e)}/${t}/authTokens:generate`;
}
async function W(e, t = !1) {
  let n,
    r = await H(e.appConfig, (r) => {
      if (!Pn(r)) throw F.create(`not-registered`);
      let i = r.authToken;
      if (!t && Fn(i)) return r;
      if (i.requestStatus === 1) return ((n = jn(e, t)), r);
      {
        if (!navigator.onLine) throw F.create(`app-offline`);
        let t = Ln(r);
        return ((n = Nn(e, t)), t);
      }
    });
  return n ? await n : r.authToken;
}
async function jn(e, t) {
  let n = await Mn(e.appConfig);
  for (; n.authToken.requestStatus === 1;) (await sn(100), (n = await Mn(e.appConfig)));
  let r = n.authToken;
  return r.requestStatus === 0 ? W(e, t) : r;
}
function Mn(e) {
  return H(e, (e) => {
    if (!Pn(e)) throw F.create(`not-registered`);
    let t = e.authToken;
    return Rn(t) ? { ...e, authToken: { requestStatus: 0 } } : e;
  });
}
async function Nn(e, t) {
  try {
    let n = await kn(e, t),
      r = { ...t, authToken: n };
    return (await V(e.appConfig, r), n);
  } catch (n) {
    if (Xt(n) && (n.customData.serverCode === 401 || n.customData.serverCode === 404))
      await xn(e.appConfig);
    else {
      let n = { ...t, authToken: { requestStatus: 0 } };
      await V(e.appConfig, n);
    }
    throw n;
  }
}
function Pn(e) {
  return e !== void 0 && e.registrationStatus === 2;
}
function Fn(e) {
  return e.requestStatus === 2 && !In(e);
}
function In(e) {
  let t = Date.now();
  return t < e.creationTime || e.creationTime + e.expiresIn < t + Yt;
}
function Ln(e) {
  let t = { requestStatus: 1, requestTime: Date.now() };
  return { ...e, authToken: t };
}
function Rn(e) {
  return e.requestStatus === 1 && e.requestTime + Gt < Date.now();
}
async function zn(e) {
  let t = e,
    { installationEntry: n, registrationPromise: r } = await U(t);
  return (r ? r.catch(console.error) : W(t).catch(console.error), n.fid);
}
async function Bn(e, t = !1) {
  let n = e;
  return (await Vn(n), (await W(n, t)).token);
}
async function Vn(e) {
  let { registrationPromise: t } = await U(e);
  t && (await t);
}
function Hn(e) {
  if (!e || !e.options) throw G(`App Configuration`);
  if (!e.name) throw G(`App Name`);
  for (let t of [`projectId`, `apiKey`, `appId`]) if (!e.options[t]) throw G(t);
  return {
    appName: e.name,
    projectId: e.options.projectId,
    apiKey: e.options.apiKey,
    appId: e.options.appId,
  };
}
function G(e) {
  return F.create(`missing-app-config-values`, { valueName: e });
}
var Un = `installations`,
  Wn = `installations-internal`,
  Gn = (e) => {
    let t = e.getProvider(`app`).getImmediate();
    return {
      app: t,
      appConfig: Hn(t),
      heartbeatServiceProvider: Ct(t, `heartbeat`),
      _delete: () => Promise.resolve(),
    };
  },
  Kn = (e) => {
    let t = Ct(e.getProvider(`app`).getImmediate(), Un).getImmediate();
    return { getId: () => zn(t), getToken: (e) => Bn(t, e) };
  };
function qn() {
  (A(new g(Un, Gn, `PUBLIC`)), A(new g(Wn, Kn, `PRIVATE`)));
}
(qn(), M(Wt, P), M(Wt, P, `esm2020`));
var Jn = `analytics`,
  Yn = `firebase_id`,
  Xn = `origin`,
  Zn = 6e4,
  Qn = `https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig`,
  K = `https://www.googletagmanager.com/gtag/js`,
  q = new De(`@firebase/analytics`),
  J = new m(`analytics`, `Analytics`, {
    "already-exists": `A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.`,
    "already-initialized": `initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.`,
    "already-initialized-settings": `Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.`,
    "interop-component-reg-failed": `Firebase Analytics Interop Component failed to instantiate: {$reason}`,
    "invalid-analytics-context": `Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}`,
    "indexeddb-unavailable": `IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}`,
    "fetch-throttle": `The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.`,
    "config-fetch-failed": `Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}`,
    "no-api-key": `The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.`,
    "no-app-id": `The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.`,
    "no-client-id": `The "client_id" field is empty.`,
    "invalid-gtag-resource": `Trusted Types detected an invalid gtag resource: {$gtagURL}.`,
  });
function $n(e) {
  if (!e.startsWith(K)) {
    let t = J.create(`invalid-gtag-resource`, { gtagURL: e });
    return (q.warn(t.message), ``);
  }
  return e;
}
function er(e) {
  return Promise.all(e.map((e) => e.catch((e) => e)));
}
function tr(e, t) {
  let n;
  return (window.trustedTypes && (n = window.trustedTypes.createPolicy(e, t)), n);
}
function nr(e, t) {
  let n = tr(`firebase-js-sdk-policy`, { createScriptURL: $n }),
    r = document.createElement(`script`),
    i = `${K}?l=${e}&id=${t}`;
  ((r.src = n ? n?.createScriptURL(i) : i), (r.async = !0), document.head.appendChild(r));
}
function rr(e) {
  let t = [];
  return (Array.isArray(window[e]) ? (t = window[e]) : (window[e] = t), t);
}
async function ir(e, t, n, r, i, a) {
  let o = r[i];
  try {
    if (o) await t[o];
    else {
      let e = (await er(n)).find((e) => e.measurementId === i);
      e && (await t[e.appId]);
    }
  } catch (e) {
    q.error(e);
  }
  e(`config`, i, a);
}
async function ar(e, t, n, r, i) {
  try {
    let a = [];
    if (i && i.send_to) {
      let e = i.send_to;
      Array.isArray(e) || (e = [e]);
      let r = await er(n);
      for (let n of e) {
        let e = r.find((e) => e.measurementId === n),
          i = e && t[e.appId];
        if (i) a.push(i);
        else {
          a = [];
          break;
        }
      }
    }
    (a.length === 0 && (a = Object.values(t)), await Promise.all(a), e(`event`, r, i || {}));
  } catch (e) {
    q.error(e);
  }
}
function or(e, t, n, r) {
  async function i(i, ...a) {
    try {
      if (i === `event`) {
        let [r, i] = a;
        await ar(e, t, n, r, i);
      } else if (i === `config`) {
        let [i, o] = a;
        await ir(e, t, n, r, i, o);
      } else if (i === `consent`) {
        let [t, n] = a;
        e(`consent`, t, n);
      } else if (i === `get`) {
        let [t, n, r] = a;
        e(`get`, t, n, r);
      } else if (i === `set`) {
        let [t] = a;
        e(`set`, t);
      } else e(i, ...a);
    } catch (e) {
      q.error(e);
    }
  }
  return i;
}
function sr(e, t, n, r, i) {
  let a = function (...e) {
    window[r].push(arguments);
  };
  return (
    window[i] && typeof window[i] == `function` && (a = window[i]),
    (window[i] = or(a, e, t, n)),
    { gtagCore: a, wrappedGtag: window[i] }
  );
}
function cr(e) {
  let t = window.document.getElementsByTagName(`script`);
  for (let n of Object.values(t)) if (n.src && n.src.includes(K) && n.src.includes(e)) return n;
  return null;
}
var lr = 30,
  ur = 1e3,
  dr = new (class {
    constructor(e = {}, t = ur) {
      ((this.throttleMetadata = e), (this.intervalMillis = t));
    }
    getThrottleMetadata(e) {
      return this.throttleMetadata[e];
    }
    setThrottleMetadata(e, t) {
      this.throttleMetadata[e] = t;
    }
    deleteThrottleMetadata(e) {
      delete this.throttleMetadata[e];
    }
  })();
function fr(e) {
  return new Headers({ Accept: `application/json`, "x-goog-api-key": e });
}
async function pr(e) {
  let { appId: t, apiKey: n } = e,
    r = { method: `GET`, headers: fr(n) },
    i = Qn.replace(`{app-id}`, t),
    a = await fetch(i, r);
  if (a.status !== 200 && a.status !== 304) {
    let e = ``;
    try {
      let t = await a.json();
      t.error?.message && (e = t.error.message);
    } catch {}
    throw J.create(`config-fetch-failed`, { httpStatus: a.status, responseMessage: e });
  }
  return a.json();
}
async function mr(e, t = dr, n) {
  let { appId: r, apiKey: i, measurementId: a } = e.options;
  if (!r) throw J.create(`no-app-id`);
  if (!i) {
    if (a) return { measurementId: a, appId: r };
    throw J.create(`no-api-key`);
  }
  let o = t.getThrottleMetadata(r) || { backoffCount: 0, throttleEndTimeMillis: Date.now() },
    s = new vr();
  return (
    setTimeout(async () => {
      s.abort();
    }, Zn),
    hr({ appId: r, apiKey: i, measurementId: a }, o, s, t)
  );
}
async function hr(e, { throttleEndTimeMillis: t, backoffCount: n }, r, i = dr) {
  let { appId: a, measurementId: o } = e;
  try {
    await gr(r, t);
  } catch (e) {
    if (o)
      return (
        q.warn(
          `Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${o} provided in the "measurementId" field in the local Firebase config. [${e?.message}]`,
        ),
        { appId: a, measurementId: o }
      );
    throw e;
  }
  try {
    let t = await pr(e);
    return (i.deleteThrottleMetadata(a), t);
  } catch (t) {
    let s = t;
    if (!_r(s)) {
      if ((i.deleteThrottleMetadata(a), o))
        return (
          q.warn(
            `Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${o} provided in the "measurementId" field in the local Firebase config. [${s?.message}]`,
          ),
          { appId: a, measurementId: o }
        );
      throw t;
    }
    let c =
        Number(s?.customData?.httpStatus) === 503
          ? ge(n, i.intervalMillis, lr)
          : ge(n, i.intervalMillis),
      l = { throttleEndTimeMillis: Date.now() + c, backoffCount: n + 1 };
    return (
      i.setThrottleMetadata(a, l),
      q.debug(`Calling attemptFetch again in ${c} millis`),
      hr(e, l, r, i)
    );
  }
}
function gr(e, t) {
  return new Promise((n, r) => {
    let i = Math.max(t - Date.now(), 0),
      a = setTimeout(n, i);
    e.addEventListener(() => {
      (clearTimeout(a), r(J.create(`fetch-throttle`, { throttleEndTimeMillis: t })));
    });
  });
}
function _r(e) {
  if (!(e instanceof p) || !e.customData) return !1;
  let t = Number(e.customData.httpStatus);
  return t === 429 || t === 500 || t === 503 || t === 504;
}
var vr = class {
    constructor() {
      this.listeners = [];
    }
    addEventListener(e) {
      this.listeners.push(e);
    }
    abort() {
      this.listeners.forEach((e) => e());
    }
  },
  Y;
async function yr(e, t, n, r, i) {
  if (i && i.global) {
    e(`event`, n, r);
    return;
  }
  {
    let i = await t;
    e(`event`, n, { ...r, send_to: i });
  }
}
async function br(e, t, n, r) {
  if (r && r.global) {
    let t = {};
    for (let e of Object.keys(n)) t[`user_properties.${e}`] = n[e];
    return (e(`set`, t), Promise.resolve());
  }
  e(`config`, await t, { update: !0, user_properties: n });
}
var X;
function xr(e) {
  X = e;
}
function Sr(e) {
  Y = e;
}
async function Cr() {
  if (oe())
    try {
      await se();
    } catch (e) {
      return (q.warn(J.create(`indexeddb-unavailable`, { errorInfo: e?.toString() }).message), !1);
    }
  else
    return (
      q.warn(
        J.create(`indexeddb-unavailable`, {
          errorInfo: `IndexedDB is not available in this environment.`,
        }).message,
      ),
      !1
    );
  return !0;
}
async function wr(e, t, n, r, i, a, o) {
  let s = mr(e);
  (s
    .then((t) => {
      ((n[t.measurementId] = t.appId),
        e.options.measurementId &&
          t.measurementId !== e.options.measurementId &&
          q.warn(
            `The measurement ID in the local Firebase config (${e.options.measurementId}) does not match the measurement ID fetched from the server (${t.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`,
          ));
    })
    .catch((e) => q.error(e)),
    t.push(s));
  let c = Cr().then((e) => {
      if (e) return r.getId();
    }),
    [l, u] = await Promise.all([s, c]);
  (cr(a) || nr(a, l.measurementId),
    X && (i(`consent`, `default`, X), xr(void 0)),
    i(`js`, new Date()));
  let d = o?.config ?? {};
  return (
    (d[Xn] = `firebase`),
    (d.update = !0),
    u != null && (d[Yn] = u),
    i(`config`, l.measurementId, d),
    Y && (i(`set`, Y), Sr(void 0)),
    l.measurementId
  );
}
var Tr = class {
    constructor(e) {
      this.app = e;
    }
    _delete() {
      return (delete Z[this.app.options.appId], Promise.resolve());
    }
  },
  Z = {},
  Er = [],
  Dr = {},
  Q = `dataLayer`,
  Or = `gtag`,
  kr,
  $,
  Ar = !1;
function jr() {
  let e = [];
  if (
    (ae() && e.push(`This is a browser extension environment.`),
    ce() || e.push(`Cookies are not available.`),
    e.length > 0)
  ) {
    let t = e.map((e, t) => `(${t + 1}) ${e}`).join(` `),
      n = J.create(`invalid-analytics-context`, { errorInfo: t });
    q.warn(n.message);
  }
}
function Mr(e, t, n) {
  jr();
  let r = e.options.appId;
  if (!r) throw J.create(`no-app-id`);
  if (!e.options.apiKey) {
    if (e.options.measurementId)
      q.warn(
        `The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${e.options.measurementId} provided in the "measurementId" field in the local Firebase config.`,
      );
    else throw J.create(`no-api-key`);
  }
  if (Z[r] != null) throw J.create(`already-exists`, { id: r });
  if (!Ar) {
    rr(Q);
    let { wrappedGtag: e, gtagCore: t } = sr(Z, Er, Dr, Q, Or);
    (($ = e), (kr = t), (Ar = !0));
  }
  return ((Z[r] = wr(e, Er, Dr, t, kr, Q, n)), new Tr(e));
}
function Nr(e, t, n) {
  ((e = _e(e)), br($, Z[e.app.options.appId], t, n).catch((e) => q.error(e)));
}
function Pr(e, t, n, r) {
  ((e = _e(e)), yr($, Z[e.app.options.appId], t, n, r).catch((e) => q.error(e)));
}
var Fr = `@firebase/analytics`,
  Ir = `0.10.25`;
function Lr() {
  (A(
    new g(
      Jn,
      (e, { options: t }) =>
        Mr(
          e.getProvider(`app`).getImmediate(),
          e.getProvider(`installations-internal`).getImmediate(),
          t,
        ),
      `PUBLIC`,
    ),
  ),
    A(new g(`analytics-internal`, e, `PRIVATE`)),
    M(Fr, Ir),
    M(Fr, Ir, `esm2020`));
  function e(e) {
    try {
      let t = e.getProvider(Jn).getImmediate();
      return { logEvent: (e, n, r) => Pr(t, e, n, r), setUserProperties: (e, n) => Nr(t, e, n) };
    } catch (e) {
      throw J.create(`interop-component-reg-failed`, { reason: e });
    }
  }
}
// Firebase web config. The RECOVERED deployment had these values inlined at
// build time; this template reads them from NEXT_PUBLIC_FIREBASE_* env vars
// and disables analytics when they are not configured (see docs/REUSE-GUIDE.md).
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

(Lr(),
  Dt().length > 0
    ? Et()
    : firebaseConfig.apiKey && firebaseConfig.appId
      ? Tt(firebaseConfig)
      : console.warn(
          "[FirebaseAnalytics] Firebase env vars are not set — analytics disabled",
        ));
function Rr() {
  return ((0, n.useEffect)(() => {}, []), null);
}
export { Rr as default };
