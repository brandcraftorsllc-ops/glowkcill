import {
  a as e,
  c as t,
  d as n,
  f as r,
  g as i,
  h as a,
  i as o,
  l as s,
  m as c,
  n as l,
  o as u,
  p as d,
  r as f,
  s as p,
  t as m,
  u as h,
} from "./index-DKQYErWN.js";
function g(e) {
  if (Array.isArray(e)) return e.flatMap((e) => g(e));
  if (typeof e != `string`) return [];
  let t = [],
    n = 0,
    r,
    i,
    a,
    o,
    s,
    c = () => {
      for (; n < e.length && /\s/.test(e.charAt(n));) n += 1;
      return n < e.length;
    },
    l = () => ((i = e.charAt(n)), i !== `=` && i !== `;` && i !== `,`);
  for (; n < e.length;) {
    for (r = n, s = !1; c();)
      if (((i = e.charAt(n)), i === `,`)) {
        for (a = n, n += 1, c(), o = n; n < e.length && l();) n += 1;
        n < e.length && e.charAt(n) === `=`
          ? ((s = !0), (n = o), t.push(e.slice(r, a)), (r = n))
          : (n = a + 1);
      } else n += 1;
    (!s || n >= e.length) && t.push(e.slice(r));
  }
  return t;
}
function _(e) {
  return e instanceof Headers
    ? e
    : Array.isArray(e) || typeof e == `object`
      ? new Headers(e)
      : null;
}
function v(...e) {
  return e.reduce((e, t) => {
    let n = _(t);
    if (!n) return e;
    for (let [t, r] of n.entries())
      t === `set-cookie`
        ? g(r).forEach((t) => e.append(`set-cookie`, t))
        : e.set(t, r);
    return e;
  }, new Headers());
}
function y(t) {
  let n = e();
  return o(n.stores.location, f(t, n));
}
function b(e) {
  return e !== `__proto__` && e !== `constructor` && e !== `prototype`;
}
function x(e, t) {
  let n = Object.create(null);
  if (e) for (let t of Object.keys(e)) b(t) && (n[t] = e[t]);
  if (t && typeof t == `object`)
    for (let e of Object.keys(t)) b(e) && (n[e] = t[e]);
  return n;
}
function S(e) {
  if (!e) return Object.create(null);
  let t = Object.create(null);
  for (let n of Object.keys(e)) b(n) && (t[n] = e[n]);
  return t;
}
var C = () => {
    throw Error(
      `createServerOnlyFn() functions can only be called on the server!`,
    );
  },
  ee = (e, t) => {
    let r = t || e || {};
    r.method === void 0 && (r.method = `GET`);
    let i = (e) => ee(void 0, { ...r, validator: e, inputValidator: e });
    return Object.assign((e) => ee(void 0, { ...r, ...e }), {
      options: r,
      middleware: (e) => {
        let t = [...(r.middleware || [])];
        e.forEach((e) => {
          n in e
            ? e.options.middleware && t.push(...e.options.middleware)
            : t.push(e);
        });
        let i = ee(void 0, { ...r, middleware: t });
        return ((i[n] = !0), i);
      },
      validator: i,
      inputValidator: i,
      handler: (...e) => {
        let [t, n] = e,
          i = { ...r, extractedFn: t, serverFn: n },
          a = [...(i.middleware || []), ie(i)];
        return (
          (t.method = r.method),
          Object.assign(
            async (e) => {
              let n = await te(a, `client`, {
                  ...t,
                  ...i,
                  data: e?.data,
                  headers: e?.headers,
                  signal: e?.signal,
                  fetch: e?.fetch,
                  context: S(),
                }),
                r = s(n.error);
              if (r) throw r;
              if (n.error) throw n.error;
              return n.result;
            },
            {
              ...t,
              method: r.method,
              __executeServer: async (e) => {
                let n = C(),
                  i = n.contextAfterGlobalMiddlewares;
                return await te(a, `server`, {
                  ...t,
                  data: e.data,
                  method: e.method ?? r.method,
                  serverFnMeta: t.serverFnMeta,
                  context: x(e.context, i),
                  request: n.request,
                }).then((e) => ({
                  result: e.result,
                  error: e.error,
                  context: e.sendContext,
                }));
              },
            },
          )
        );
      },
    });
  };
async function te(e, n, r) {
  let i = ne([...(h()?.functionMiddleware || []), ...e]);
  if (n === `server`) {
    let e = C({ throwIfNotFound: !1 });
    e?.executedRequestMiddlewares &&
      (i = i.filter((t) => !e.executedRequestMiddlewares.has(t)));
  }
  let a = async (e) => {
    let r = i.shift();
    if (!r) return e;
    try {
      let i = `validator` in r.options ? r.options.validator : void 0;
      (!i && `inputValidator` in r.options && (i = r.options.inputValidator),
        i && n === `server` && (e.data = await re(i, e.data)));
      let o;
      if (
        (n === `client`
          ? `client` in r.options && (o = r.options.client)
          : `server` in r.options && (o = r.options.server),
        o)
      ) {
        let n = async (t = {}) => {
            let n = await a({
              ...e,
              ...t,
              context: x(e.context, t.context),
              sendContext: x(e.sendContext, t.sendContext),
              headers: v(e.headers, t.headers),
              _callSiteFetch: e._callSiteFetch,
              fetch: e._callSiteFetch ?? t.fetch ?? e.fetch,
              result:
                t.result === void 0
                  ? t instanceof Response
                    ? t
                    : e.result
                  : t.result,
              error: t.error ?? e.error,
            });
            if (n.error) throw n.error;
            return n;
          },
          r = await o({ ...e, next: n });
        if (t(r)) return { ...e, error: r };
        if (r instanceof Response) return { ...e, result: r };
        if (!r)
          throw Error(
            `User middleware returned undefined. You must call next() or return a result in your middlewares.`,
          );
        return r;
      }
      return a(e);
    } catch (t) {
      return { ...e, error: t };
    }
  };
  return a({
    ...r,
    headers: r.headers || {},
    sendContext: r.sendContext || {},
    context: r.context || S(),
    _callSiteFetch: r.fetch,
  });
}
function ne(e, t = 100) {
  let n = new Set(),
    r = [],
    i = (e, a) => {
      if (a > t)
        throw Error(
          `Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`,
        );
      e.forEach((e) => {
        (e.options.middleware && i(e.options.middleware, a + 1),
          n.has(e) || (n.add(e), r.push(e)));
      });
    };
  return (i(e, 0), r);
}
async function re(e, t) {
  if (e == null) return {};
  if (`~standard` in e) {
    let n = await e[`~standard`].validate(t);
    if (n.issues) throw Error(JSON.stringify(n.issues, void 0, 2));
    return n.value;
  }
  if (`parse` in e) return e.parse(t);
  if (typeof e == `function`) return e(t);
  throw Error(`Invalid validator type!`);
}
function ie(e) {
  return {
    "~types": void 0,
    options: {
      inputValidator: e.validator ?? e.inputValidator,
      client: async ({ next: t, sendContext: n, fetch: r, ...i }) => {
        let a = { ...i, context: n, fetch: r };
        return t(await e.extractedFn?.(a));
      },
      server: async ({ next: t, ...n }) => {
        let r = await e.serverFn?.(n);
        return t({ ...n, result: r });
      },
    },
  };
}
var w = u(),
  T = i(r(), 1),
  ae = (0, T.createContext)({});
function oe(e) {
  let t = (0, T.useRef)(null);
  return (t.current === null && (t.current = e()), t.current);
}
var se = (0, T.createContext)(null),
  ce = (0, T.createContext)({
    transformPagePoint: (e) => e,
    isStatic: !1,
    reducedMotion: `never`,
  }),
  le = class extends T.Component {
    getSnapshotBeforeUpdate(e) {
      let t = this.props.childRef.current;
      if (t && e.isPresent && !this.props.isPresent) {
        let e = this.props.sizeRef.current;
        ((e.height = t.offsetHeight || 0),
          (e.width = t.offsetWidth || 0),
          (e.top = t.offsetTop),
          (e.left = t.offsetLeft));
      }
      return null;
    }
    componentDidUpdate() {}
    render() {
      return this.props.children;
    }
  };
function ue({ children: e, isPresent: t }) {
  let n = (0, T.useId)(),
    r = (0, T.useRef)(null),
    i = (0, T.useRef)({ width: 0, height: 0, top: 0, left: 0 }),
    { nonce: a } = (0, T.useContext)(ce);
  return (
    (0, T.useInsertionEffect)(() => {
      let { width: e, height: o, top: s, left: c } = i.current;
      if (t || !r.current || !e || !o) return;
      r.current.dataset.motionPopId = n;
      let l = document.createElement(`style`);
      return (
        a && (l.nonce = a),
        document.head.appendChild(l),
        l.sheet &&
          l.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${o}px !important;
            top: ${s}px !important;
            left: ${c}px !important;
          }
        `),
        () => {
          document.head.removeChild(l);
        }
      );
    }, [t]),
    (0, w.jsx)(le, {
      isPresent: t,
      childRef: r,
      sizeRef: i,
      children: T.cloneElement(e, { ref: r }),
    })
  );
}
var de = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: i,
  presenceAffectsLayout: a,
  mode: o,
}) => {
  let s = oe(fe),
    c = (0, T.useId)(),
    l = (0, T.useCallback)(
      (e) => {
        s.set(e, !0);
        for (let e of s.values()) if (!e) return;
        r && r();
      },
      [s, r],
    ),
    u = (0, T.useMemo)(
      () => ({
        id: c,
        initial: t,
        isPresent: n,
        custom: i,
        onExitComplete: l,
        register: (e) => (s.set(e, !1), () => s.delete(e)),
      }),
      a ? [Math.random(), l] : [n, l],
    );
  return (
    (0, T.useMemo)(() => {
      s.forEach((e, t) => s.set(t, !1));
    }, [n]),
    T.useEffect(() => {
      !n && !s.size && r && r();
    }, [n]),
    o === `popLayout` && (e = (0, w.jsx)(ue, { isPresent: n, children: e })),
    (0, w.jsx)(se.Provider, { value: u, children: e })
  );
};
function fe() {
  return new Map();
}
function pe(e = !0) {
  let t = (0, T.useContext)(se);
  if (t === null) return [!0, null];
  let { isPresent: n, onExitComplete: r, register: i } = t,
    a = (0, T.useId)();
  (0, T.useEffect)(() => {
    e && i(a);
  }, [e]);
  let o = (0, T.useCallback)(() => e && r && r(a), [a, r, e]);
  return !n && r ? [!1, o] : [!0];
}
var me = (e) => e.key || ``;
function he(e) {
  let t = [];
  return (
    T.Children.forEach(e, (e) => {
      (0, T.isValidElement)(e) && t.push(e);
    }),
    t
  );
}
var ge = typeof window < `u`,
  _e = ge ? T.useLayoutEffect : T.useEffect,
  ve = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: r,
    presenceAffectsLayout: i = !0,
    mode: a = `sync`,
    propagate: o = !1,
  }) => {
    let [s, c] = pe(o),
      l = (0, T.useMemo)(() => he(e), [e]),
      u = o && !s ? [] : l.map(me),
      d = (0, T.useRef)(!0),
      f = (0, T.useRef)(l),
      p = oe(() => new Map()),
      [m, h] = (0, T.useState)(l),
      [g, _] = (0, T.useState)(l);
    _e(() => {
      ((d.current = !1), (f.current = l));
      for (let e = 0; e < g.length; e++) {
        let t = me(g[e]);
        u.includes(t) ? p.delete(t) : p.get(t) !== !0 && p.set(t, !1);
      }
    }, [g, u.length, u.join(`-`)]);
    let v = [];
    if (l !== m) {
      let e = [...l];
      for (let t = 0; t < g.length; t++) {
        let n = g[t],
          r = me(n);
        u.includes(r) || (e.splice(t, 0, n), v.push(n));
      }
      (a === `wait` && v.length && (e = v), _(he(e)), h(l));
      return;
    }
    let { forceRender: y } = (0, T.useContext)(ae);
    return (0, w.jsx)(w.Fragment, {
      children: g.map((e) => {
        let m = me(e),
          h = o && !s ? !1 : l === g || u.includes(m);
        return (0, w.jsx)(
          de,
          {
            isPresent: h,
            initial: !d.current || n ? void 0 : !1,
            custom: h ? void 0 : t,
            presenceAffectsLayout: i,
            mode: a,
            onExitComplete: h
              ? void 0
              : () => {
                  if (p.has(m)) p.set(m, !0);
                  else return;
                  let e = !0;
                  (p.forEach((t) => {
                    t || (e = !1);
                  }),
                    e && (y?.(), _(f.current), o && c?.(), r && r()));
                },
            children: e,
          },
          m,
        );
      }),
    });
  },
  E = (e) => e,
  ye = E,
  be = E;
function xe(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
var D = (e, t, n) => {
    let r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  },
  O = (e) => e * 1e3,
  k = (e) => e / 1e3,
  Se = { skipAnimations: !1, useManualTiming: !1 };
function Ce(e) {
  let t = new Set(),
    n = new Set(),
    r = !1,
    i = !1,
    a = new WeakSet(),
    o = { delta: 0, timestamp: 0, isProcessing: !1 };
  function s(t) {
    (a.has(t) && (c.schedule(t), e()), t(o));
  }
  let c = {
    schedule: (e, i = !1, o = !1) => {
      let s = o && r ? t : n;
      return (i && a.add(e), s.has(e) || s.add(e), e);
    },
    cancel: (e) => {
      (n.delete(e), a.delete(e));
    },
    process: (e) => {
      ((o = e),
        r
          ? (i = !0)
          : ((r = !0),
            ([t, n] = [n, t]),
            t.forEach(s),
            t.clear(),
            (r = !1),
            i && ((i = !1), c.process(e))));
    },
  };
  return c;
}
var we = [
    `read`,
    `resolveKeyframes`,
    `update`,
    `preRender`,
    `render`,
    `postRender`,
  ],
  Te = 40;
function Ee(e, t) {
  let n = !1,
    r = !0,
    i = { delta: 0, timestamp: 0, isProcessing: !1 },
    a = () => (n = !0),
    o = we.reduce((e, t) => ((e[t] = Ce(a)), e), {}),
    {
      read: s,
      resolveKeyframes: c,
      update: l,
      preRender: u,
      render: d,
      postRender: f,
    } = o,
    p = () => {
      let a = Se.useManualTiming ? i.timestamp : performance.now();
      ((n = !1),
        (i.delta = r ? 1e3 / 60 : Math.max(Math.min(a - i.timestamp, Te), 1)),
        (i.timestamp = a),
        (i.isProcessing = !0),
        s.process(i),
        c.process(i),
        l.process(i),
        u.process(i),
        d.process(i),
        f.process(i),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(p)));
    },
    m = () => {
      ((n = !0), (r = !0), i.isProcessing || e(p));
    };
  return {
    schedule: we.reduce((e, t) => {
      let r = o[t];
      return (
        (e[t] = (e, t = !1, i = !1) => (n || m(), r.schedule(e, t, i))),
        e
      );
    }, {}),
    cancel: (e) => {
      for (let t = 0; t < we.length; t++) o[we[t]].cancel(e);
    },
    state: i,
    steps: o,
  };
}
var {
    schedule: A,
    cancel: j,
    state: M,
    steps: De,
  } = Ee(typeof requestAnimationFrame < `u` ? requestAnimationFrame : E, !0),
  Oe = (0, T.createContext)({ strict: !1 }),
  ke = {
    animation: [
      `animate`,
      `variants`,
      `whileHover`,
      `whileTap`,
      `exit`,
      `whileInView`,
      `whileFocus`,
      `whileDrag`,
    ],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`],
  },
  Ae = {};
for (let e in ke) Ae[e] = { isEnabled: (t) => ke[e].some((e) => !!t[e]) };
function je(e) {
  for (let t in e) Ae[t] = { ...Ae[t], ...e[t] };
}
var Me = new Set(
  `animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.ignoreStrict.viewport`.split(
    `.`,
  ),
);
function Ne(e) {
  return (
    e.startsWith(`while`) ||
    (e.startsWith(`drag`) && e !== `draggable`) ||
    e.startsWith(`layout`) ||
    e.startsWith(`onTap`) ||
    e.startsWith(`onPan`) ||
    e.startsWith(`onLayout`) ||
    Me.has(e)
  );
}
var Pe = c({ default: () => Fe }),
  Fe,
  Ie = d(() => {
    throw (
      (Fe = {}),
      Error(
        `Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`,
      )
    );
  }),
  Le = (e) => !Ne(e);
function Re(e) {
  e && (Le = (t) => (t.startsWith(`on`) ? !Ne(t) : e(t)));
}
try {
  Re((Ie(), a(Pe)).default);
} catch {}
function ze(e, t, n) {
  let r = {};
  for (let i in e)
    (i !== `values` || typeof e.values != `object`) &&
      (Le(i) ||
        (n === !0 && Ne(i)) ||
        (!t && !Ne(i)) ||
        (e.draggable && i.startsWith(`onDrag`))) &&
      (r[i] = e[i]);
  return r;
}
function Be(e) {
  if (typeof Proxy > `u`) return e;
  let t = new Map();
  return new Proxy((...t) => e(...t), {
    get: (n, r) =>
      r === `create` ? e : (t.has(r) || t.set(r, e(r)), t.get(r)),
  });
}
var Ve = (0, T.createContext)({});
function He(e) {
  return typeof e == `string` || Array.isArray(e);
}
function Ue(e) {
  return typeof e == `object` && !!e && typeof e.start == `function`;
}
var We = [
    `animate`,
    `whileInView`,
    `whileFocus`,
    `whileHover`,
    `whileTap`,
    `whileDrag`,
    `exit`,
  ],
  Ge = [`initial`, ...We];
function Ke(e) {
  return Ue(e.animate) || Ge.some((t) => He(e[t]));
}
function qe(e) {
  return !!(Ke(e) || e.variants);
}
function Je(e, t) {
  if (Ke(e)) {
    let { initial: t, animate: n } = e;
    return {
      initial: t === !1 || He(t) ? t : void 0,
      animate: He(n) ? n : void 0,
    };
  }
  return e.inherit === !1 ? {} : t;
}
function Ye(e) {
  let { initial: t, animate: n } = Je(e, (0, T.useContext)(Ve));
  return (0, T.useMemo)(() => ({ initial: t, animate: n }), [Xe(t), Xe(n)]);
}
function Xe(e) {
  return Array.isArray(e) ? e.join(` `) : e;
}
var Ze = Symbol.for(`motionComponentSymbol`);
function Qe(e) {
  return (
    e &&
    typeof e == `object` &&
    Object.prototype.hasOwnProperty.call(e, `current`)
  );
}
function $e(e, t, n) {
  return (0, T.useCallback)(
    (r) => {
      (r && e.onMount && e.onMount(r),
        t && (r ? t.mount(r) : t.unmount()),
        n && (typeof n == `function` ? n(r) : Qe(n) && (n.current = r)));
    },
    [t],
  );
}
var et = (e) => e.replace(/([a-z])([A-Z])/gu, `$1-$2`).toLowerCase(),
  tt = `data-` + et(`framerAppearId`),
  { schedule: nt, cancel: rt } = Ee(queueMicrotask, !1),
  it = (0, T.createContext)({});
function at(e, t, n, r, i) {
  let { visualElement: a } = (0, T.useContext)(Ve),
    o = (0, T.useContext)(Oe),
    s = (0, T.useContext)(se),
    c = (0, T.useContext)(ce).reducedMotion,
    l = (0, T.useRef)(null);
  ((r ||= o.renderer),
    !l.current &&
      r &&
      (l.current = r(e, {
        visualState: t,
        parent: a,
        props: n,
        presenceContext: s,
        blockInitialAnimation: s ? s.initial === !1 : !1,
        reducedMotionConfig: c,
      })));
  let u = l.current,
    d = (0, T.useContext)(it);
  u &&
    !u.projection &&
    i &&
    (u.type === `html` || u.type === `svg`) &&
    ot(l.current, n, i, d);
  let f = (0, T.useRef)(!1);
  (0, T.useInsertionEffect)(() => {
    u && f.current && u.update(n, s);
  });
  let p = n[tt],
    m = (0, T.useRef)(
      !!p &&
        !window.MotionHandoffIsComplete?.call(window, p) &&
        window.MotionHasOptimisedAnimation?.call(window, p),
    );
  return (
    _e(() => {
      u &&
        ((f.current = !0),
        (window.MotionIsMounted = !0),
        u.updateFeatures(),
        nt.render(u.render),
        m.current && u.animationState && u.animationState.animateChanges());
    }),
    (0, T.useEffect)(() => {
      u &&
        (!m.current && u.animationState && u.animationState.animateChanges(),
        (m.current &&=
          (queueMicrotask(() => {
            var e;
            (e = window.MotionHandoffMarkAsComplete) == null ||
              e.call(window, p);
          }),
          !1)));
    }),
    u
  );
}
function ot(e, t, n, r) {
  let {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: s,
    layoutScroll: c,
    layoutRoot: l,
  } = t;
  ((e.projection = new n(
    e.latestValues,
    t[`data-framer-portal-id`] ? void 0 : st(e.parent),
  )),
    e.projection.setOptions({
      layoutId: i,
      layout: a,
      alwaysMeasureLayout: !!o || (s && Qe(s)),
      visualElement: e,
      animationType: typeof a == `string` ? a : `both`,
      initialPromotionConfig: r,
      layoutScroll: c,
      layoutRoot: l,
    }));
}
function st(e) {
  if (e) return e.options.allowProjection === !1 ? st(e.parent) : e.projection;
}
function ct({
  preloadedFeatures: e,
  createVisualElement: t,
  useRender: n,
  useVisualState: r,
  Component: i,
}) {
  e && je(e);
  function a(a, o) {
    let s,
      c = { ...(0, T.useContext)(ce), ...a, layoutId: lt(a) },
      { isStatic: l } = c,
      u = Ye(a),
      d = r(a, l);
    if (!l && ge) {
      ut(c, e);
      let n = dt(c);
      ((s = n.MeasureLayout),
        (u.visualElement = at(i, d, c, t, n.ProjectionNode)));
    }
    return (0, w.jsxs)(Ve.Provider, {
      value: u,
      children: [
        s && u.visualElement
          ? (0, w.jsx)(s, { visualElement: u.visualElement, ...c })
          : null,
        n(i, a, $e(d, u.visualElement, o), d, l, u.visualElement),
      ],
    });
  }
  a.displayName = `motion.${typeof i == `string` ? i : `create(${i.displayName ?? i.name ?? ``})`}`;
  let o = (0, T.forwardRef)(a);
  return ((o[Ze] = i), o);
}
function lt({ layoutId: e }) {
  let t = (0, T.useContext)(ae).id;
  return t && e !== void 0 ? t + `-` + e : e;
}
function ut(e, t) {
  (0, T.useContext)(Oe).strict;
}
function dt(e) {
  let { drag: t, layout: n } = Ae;
  if (!t && !n) return {};
  let r = { ...t, ...n };
  return {
    MeasureLayout:
      t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
var ft = [
  `animate`,
  `circle`,
  `defs`,
  `desc`,
  `ellipse`,
  `g`,
  `image`,
  `line`,
  `filter`,
  `marker`,
  `mask`,
  `metadata`,
  `path`,
  `pattern`,
  `polygon`,
  `polyline`,
  `rect`,
  `stop`,
  `switch`,
  `symbol`,
  `svg`,
  `text`,
  `tspan`,
  `use`,
  `view`,
];
function pt(e) {
  return typeof e != `string` || e.includes(`-`)
    ? !1
    : !!(ft.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function mt(e) {
  let t = [{}, {}];
  return (
    e?.values.forEach((e, n) => {
      ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
    }),
    t
  );
}
function ht(e, t, n, r) {
  if (typeof t == `function`) {
    let [i, a] = mt(r);
    t = t(n === void 0 ? e.custom : n, i, a);
  }
  if (
    (typeof t == `string` && (t = e.variants && e.variants[t]),
    typeof t == `function`)
  ) {
    let [i, a] = mt(r);
    t = t(n === void 0 ? e.custom : n, i, a);
  }
  return t;
}
var gt = (e) => Array.isArray(e),
  _t = (e) => !!(e && typeof e == `object` && e.mix && e.toValue),
  vt = (e) => (gt(e) ? e[e.length - 1] || 0 : e),
  N = (e) => !!(e && e.getVelocity);
function yt(e) {
  let t = N(e) ? e.get() : e;
  return _t(t) ? t.toValue() : t;
}
function bt(
  { scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n },
  r,
  i,
  a,
) {
  let o = { latestValues: St(r, i, a, e), renderState: t() };
  return (
    n &&
      ((o.onMount = (e) => n({ props: r, current: e, ...o })),
      (o.onUpdate = (e) => n(e))),
    o
  );
}
var xt = (e) => (t, n) => {
  let r = (0, T.useContext)(Ve),
    i = (0, T.useContext)(se),
    a = () => bt(e, t, r, i);
  return n ? a() : oe(a);
};
function St(e, t, n, r) {
  let i = {},
    a = r(e, {});
  for (let e in a) i[e] = yt(a[e]);
  let { initial: o, animate: s } = e,
    c = Ke(e),
    l = qe(e);
  t &&
    l &&
    !c &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
  let u = n ? n.initial === !1 : !1;
  u ||= o === !1;
  let d = u ? s : o;
  if (d && typeof d != `boolean` && !Ue(d)) {
    let t = Array.isArray(d) ? d : [d];
    for (let n = 0; n < t.length; n++) {
      let r = ht(e, t[n]);
      if (r) {
        let { transitionEnd: e, transition: t, ...n } = r;
        for (let e in n) {
          let t = n[e];
          if (Array.isArray(t)) {
            let e = u ? t.length - 1 : 0;
            t = t[e];
          }
          t !== null && (i[e] = t);
        }
        for (let t in e) i[t] = e[t];
      }
    }
  }
  return i;
}
var Ct = [
    `transformPerspective`,
    `x`,
    `y`,
    `z`,
    `translateX`,
    `translateY`,
    `translateZ`,
    `scale`,
    `scaleX`,
    `scaleY`,
    `rotate`,
    `rotateX`,
    `rotateY`,
    `rotateZ`,
    `skew`,
    `skewX`,
    `skewY`,
  ],
  P = new Set(Ct),
  wt = (e) => (t) => typeof t == `string` && t.startsWith(e),
  Tt = wt(`--`),
  Et = wt(`var(--`),
  Dt = (e) => (Et(e) ? Ot.test(e.split(`/*`)[0].trim()) : !1),
  Ot =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  kt = (e, t) => (t && typeof e == `number` ? t.transform(e) : e),
  F = (e, t, n) => (n > t ? t : n < e ? e : n),
  At = {
    test: (e) => typeof e == `number`,
    parse: parseFloat,
    transform: (e) => e,
  },
  jt = { ...At, transform: (e) => F(0, 1, e) },
  Mt = { ...At, default: 1 },
  Nt = (e) => ({
    test: (t) =>
      typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  I = Nt(`deg`),
  L = Nt(`%`),
  R = Nt(`px`),
  Pt = Nt(`vh`),
  Ft = Nt(`vw`),
  It = {
    ...L,
    parse: (e) => L.parse(e) / 100,
    transform: (e) => L.transform(e * 100),
  },
  Lt = {
    borderWidth: R,
    borderTopWidth: R,
    borderRightWidth: R,
    borderBottomWidth: R,
    borderLeftWidth: R,
    borderRadius: R,
    radius: R,
    borderTopLeftRadius: R,
    borderTopRightRadius: R,
    borderBottomRightRadius: R,
    borderBottomLeftRadius: R,
    width: R,
    maxWidth: R,
    height: R,
    maxHeight: R,
    top: R,
    right: R,
    bottom: R,
    left: R,
    padding: R,
    paddingTop: R,
    paddingRight: R,
    paddingBottom: R,
    paddingLeft: R,
    margin: R,
    marginTop: R,
    marginRight: R,
    marginBottom: R,
    marginLeft: R,
    backgroundPositionX: R,
    backgroundPositionY: R,
  },
  Rt = {
    rotate: I,
    rotateX: I,
    rotateY: I,
    rotateZ: I,
    scale: Mt,
    scaleX: Mt,
    scaleY: Mt,
    scaleZ: Mt,
    skew: I,
    skewX: I,
    skewY: I,
    distance: R,
    translateX: R,
    translateY: R,
    translateZ: R,
    x: R,
    y: R,
    z: R,
    perspective: R,
    transformPerspective: R,
    opacity: jt,
    originX: It,
    originY: It,
    originZ: R,
  },
  zt = { ...At, transform: Math.round },
  Bt = {
    ...Lt,
    ...Rt,
    zIndex: zt,
    size: R,
    fillOpacity: jt,
    strokeOpacity: jt,
    numOctaves: zt,
  },
  Vt = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`,
  },
  Ht = Ct.length;
function Ut(e, t, n) {
  let r = ``,
    i = !0;
  for (let a = 0; a < Ht; a++) {
    let o = Ct[a],
      s = e[o];
    if (s === void 0) continue;
    let c = !0;
    if (
      ((c =
        typeof s == `number`
          ? s === +!!o.startsWith(`scale`)
          : parseFloat(s) === 0),
      !c || n)
    ) {
      let e = kt(s, Bt[o]);
      if (!c) {
        i = !1;
        let t = Vt[o] || o;
        r += `${t}(${e}) `;
      }
      n && (t[o] = e);
    }
  }
  return ((r = r.trim()), n ? (r = n(t, i ? `` : r)) : i && (r = `none`), r);
}
function Wt(e, t, n) {
  let { style: r, vars: i, transformOrigin: a } = e,
    o = !1,
    s = !1;
  for (let e in t) {
    let n = t[e];
    if (P.has(e)) o = !0;
    else if (Tt(e)) i[e] = n;
    else {
      let t = kt(n, Bt[e]);
      e.startsWith(`origin`) ? ((s = !0), (a[e] = t)) : (r[e] = t);
    }
  }
  if (
    (t.transform ||
      (o || n
        ? (r.transform = Ut(t, e.transform, n))
        : (r.transform &&= `none`)),
    s)
  ) {
    let { originX: e = `50%`, originY: t = `50%`, originZ: n = 0 } = a;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
var Gt = { offset: `stroke-dashoffset`, array: `stroke-dasharray` },
  Kt = { offset: `strokeDashoffset`, array: `strokeDasharray` };
function qt(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  let a = i ? Gt : Kt;
  e[a.offset] = R.transform(-r);
  let o = R.transform(t),
    s = R.transform(n);
  e[a.array] = `${o} ${s}`;
}
function Jt(e, t, n) {
  return typeof e == `string` ? e : R.transform(t + n * e);
}
function Yt(e, t, n) {
  return `${Jt(t, e.x, e.width)} ${Jt(n, e.y, e.height)}`;
}
function Xt(
  e,
  {
    attrX: t,
    attrY: n,
    attrScale: r,
    originX: i,
    originY: a,
    pathLength: o,
    pathSpacing: s = 1,
    pathOffset: c = 0,
    ...l
  },
  u,
  d,
) {
  if ((Wt(e, l, d), u)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  let { attrs: f, style: p, dimensions: m } = e;
  (f.transform && (m && (p.transform = f.transform), delete f.transform),
    m &&
      (i !== void 0 || a !== void 0 || p.transform) &&
      (p.transformOrigin = Yt(
        m,
        i === void 0 ? 0.5 : i,
        a === void 0 ? 0.5 : a,
      )),
    t !== void 0 && (f.x = t),
    n !== void 0 && (f.y = n),
    r !== void 0 && (f.scale = r),
    o !== void 0 && qt(f, o, s, c, !1));
}
var Zt = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }),
  Qt = () => ({ ...Zt(), attrs: {} }),
  $t = (e) => typeof e == `string` && e.toLowerCase() === `svg`;
function en(e, { style: t, vars: n }, r, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(r));
  for (let t in n) e.style.setProperty(t, n[t]);
}
var tn = new Set([
  `baseFrequency`,
  `diffuseConstant`,
  `kernelMatrix`,
  `kernelUnitLength`,
  `keySplines`,
  `keyTimes`,
  `limitingConeAngle`,
  `markerHeight`,
  `markerWidth`,
  `numOctaves`,
  `targetX`,
  `targetY`,
  `surfaceScale`,
  `specularConstant`,
  `specularExponent`,
  `stdDeviation`,
  `tableValues`,
  `viewBox`,
  `gradientTransform`,
  `pathLength`,
  `startOffset`,
  `textLength`,
  `lengthAdjust`,
]);
function nn(e, t, n, r) {
  en(e, t, void 0, r);
  for (let n in t.attrs) e.setAttribute(tn.has(n) ? n : et(n), t.attrs[n]);
}
var rn = {};
function an(e) {
  Object.assign(rn, e);
}
function on(e, { layout: t, layoutId: n }) {
  return (
    P.has(e) ||
    e.startsWith(`origin`) ||
    ((t || n !== void 0) && (!!rn[e] || e === `opacity`))
  );
}
function sn(e, t, n) {
  let { style: r } = e,
    i = {};
  for (let a in r)
    (N(r[a]) ||
      (t.style && N(t.style[a])) ||
      on(a, e) ||
      n?.getValue(a)?.liveStyle !== void 0) &&
      (i[a] = r[a]);
  return i;
}
function cn(e, t, n) {
  let r = sn(e, t, n);
  for (let n in e)
    if (N(e[n]) || N(t[n])) {
      let t =
        Ct.indexOf(n) === -1
          ? n
          : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
      r[t] = e[n];
    }
  return r;
}
function ln(e, t) {
  try {
    t.dimensions =
      typeof e.getBBox == `function` ? e.getBBox() : e.getBoundingClientRect();
  } catch {
    t.dimensions = { x: 0, y: 0, width: 0, height: 0 };
  }
}
var un = [`x`, `y`, `width`, `height`, `cx`, `cy`, `r`],
  dn = {
    useVisualState: xt({
      scrapeMotionValuesFromProps: cn,
      createRenderState: Qt,
      onUpdate: ({
        props: e,
        prevProps: t,
        current: n,
        renderState: r,
        latestValues: i,
      }) => {
        if (!n) return;
        let a = !!e.drag;
        if (!a) {
          for (let e in i)
            if (P.has(e)) {
              a = !0;
              break;
            }
        }
        if (!a) return;
        let o = !t;
        if (t)
          for (let n = 0; n < un.length; n++) {
            let r = un[n];
            e[r] !== t[r] && (o = !0);
          }
        o &&
          A.read(() => {
            (ln(n, r),
              A.render(() => {
                (Xt(r, i, $t(n.tagName), e.transformTemplate), nn(n, r));
              }));
          });
      },
    }),
  },
  fn = {
    useVisualState: xt({
      scrapeMotionValuesFromProps: sn,
      createRenderState: Zt,
    }),
  };
function pn(e, t, n) {
  for (let r in t) !N(t[r]) && !on(r, n) && (e[r] = t[r]);
}
function mn({ transformTemplate: e }, t) {
  return (0, T.useMemo)(() => {
    let n = Zt();
    return (Wt(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function hn(e, t) {
  let n = e.style || {},
    r = {};
  return (pn(r, n, e), Object.assign(r, mn(e, t)), r);
}
function gn(e, t) {
  let n = {},
    r = hn(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`),
      (r.touchAction =
        e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`)),
    e.tabIndex === void 0 &&
      (e.onTap || e.onTapStart || e.whileTap) &&
      (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
function _n(e, t, n, r) {
  let i = (0, T.useMemo)(() => {
    let n = Qt();
    return (
      Xt(n, t, $t(r), e.transformTemplate),
      { ...n.attrs, style: { ...n.style } }
    );
  }, [t]);
  if (e.style) {
    let t = {};
    (pn(t, e.style, e), (i.style = { ...t, ...i.style }));
  }
  return i;
}
function vn(e = !1) {
  return (t, n, r, { latestValues: i }, a) => {
    let o = (pt(t) ? _n : gn)(n, i, a, t),
      s = ze(n, typeof t == `string`, e),
      c = t === T.Fragment ? {} : { ...s, ...o, ref: r },
      { children: l } = n,
      u = (0, T.useMemo)(() => (N(l) ? l.get() : l), [l]);
    return (0, T.createElement)(t, { ...c, children: u });
  };
}
function yn(e, t) {
  return function (n, { forwardMotionProps: r } = { forwardMotionProps: !1 }) {
    return ct({
      ...(pt(n) ? dn : fn),
      preloadedFeatures: e,
      useRender: vn(r),
      createVisualElement: t,
      Component: n,
    });
  };
}
function bn(e, t) {
  if (!Array.isArray(t)) return !1;
  let n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
function xn(e, t, n) {
  let r = e.getProps();
  return ht(r, t, n === void 0 ? r.custom : n, e);
}
var Sn = xe(() => window.ScrollTimeline !== void 0),
  Cn = class {
    constructor(e) {
      ((this.stop = () => this.runAll(`stop`)),
        (this.animations = e.filter(Boolean)));
    }
    get finished() {
      return Promise.all(
        this.animations.map((e) => (`finished` in e ? e.finished : e)),
      );
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t) {
      for (let n = 0; n < this.animations.length; n++)
        this.animations[n][e] = t;
    }
    attachTimeline(e, t) {
      let n = this.animations.map((n) => {
        if (Sn() && n.attachTimeline) return n.attachTimeline(e);
        if (typeof t == `function`) return t(n);
      });
      return () => {
        n.forEach((e, t) => {
          (e && e(), this.animations[t].stop());
        });
      };
    }
    get time() {
      return this.getAll(`time`);
    }
    set time(e) {
      this.setAll(`time`, e);
    }
    get speed() {
      return this.getAll(`speed`);
    }
    set speed(e) {
      this.setAll(`speed`, e);
    }
    get startTime() {
      return this.getAll(`startTime`);
    }
    get duration() {
      let e = 0;
      for (let t = 0; t < this.animations.length; t++)
        e = Math.max(e, this.animations[t].duration);
      return e;
    }
    runAll(e) {
      this.animations.forEach((t) => t[e]());
    }
    flatten() {
      this.runAll(`flatten`);
    }
    play() {
      this.runAll(`play`);
    }
    pause() {
      this.runAll(`pause`);
    }
    cancel() {
      this.runAll(`cancel`);
    }
    complete() {
      this.runAll(`complete`);
    }
  },
  wn = class extends Cn {
    then(e, t) {
      return Promise.all(this.animations).then(e).catch(t);
    }
  };
function Tn(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
var En = 2e4;
function Dn(e) {
  let t = 0,
    n = e.next(t);
  for (; !n.done && t < 2e4;) ((t += 50), (n = e.next(t)));
  return t >= 2e4 ? 1 / 0 : t;
}
function On(e) {
  return typeof e == `function`;
}
function kn(e, t) {
  ((e.timeline = t), (e.onfinish = null));
}
var An = (e) => Array.isArray(e) && typeof e[0] == `number`,
  jn = { linearEasing: void 0 };
function Mn(e, t) {
  let n = xe(e);
  return () => jn[t] ?? n();
}
var Nn = Mn(() => {
    try {
      document
        .createElement(`div`)
        .animate({ opacity: 0 }, { easing: `linear(0, 1)` });
    } catch {
      return !1;
    }
    return !0;
  }, `linearEasing`),
  Pn = (e, t, n = 10) => {
    let r = ``,
      i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++) r += e(D(0, i - 1, t)) + `, `;
    return `linear(${r.substring(0, r.length - 2)})`;
  };
function Fn(e) {
  return !!(
    (typeof e == `function` && Nn()) ||
    !e ||
    (typeof e == `string` && (e in Ln || Nn())) ||
    An(e) ||
    (Array.isArray(e) && e.every(Fn))
  );
}
var In = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  Ln = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: In([0, 0.65, 0.55, 1]),
    circOut: In([0.55, 0, 1, 0.45]),
    backIn: In([0.31, 0.01, 0.66, -0.59]),
    backOut: In([0.33, 1.53, 0.69, 0.99]),
  };
function Rn(e, t) {
  if (e)
    return typeof e == `function` && Nn()
      ? Pn(e, t)
      : An(e)
        ? In(e)
        : Array.isArray(e)
          ? e.map((e) => Rn(e, t) || Ln.easeOut)
          : Ln[e];
}
var z = { x: !1, y: !1 };
function zn() {
  return z.x || z.y;
}
function Bn(e, t, n) {
  if (e instanceof Element) return [e];
  if (typeof e == `string`) {
    let r = document;
    t && (r = t.current);
    let i = n?.[e] ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e);
}
function Vn(e, t) {
  let n = Bn(e),
    r = new AbortController();
  return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
}
function Hn(e) {
  return (t) => {
    t.pointerType === `touch` || zn() || e(t);
  };
}
function Un(e, t, n = {}) {
  let [r, i, a] = Vn(e, n),
    o = Hn((e) => {
      let { target: n } = e,
        r = t(e);
      if (typeof r != `function` || !n) return;
      let a = Hn((e) => {
        (r(e), n.removeEventListener(`pointerleave`, a));
      });
      n.addEventListener(`pointerleave`, a, i);
    });
  return (
    r.forEach((e) => {
      e.addEventListener(`pointerenter`, o, i);
    }),
    a
  );
}
var Wn = (e, t) => (t ? e === t || Wn(e, t.parentElement) : !1),
  Gn = (e) =>
    e.pointerType === `mouse`
      ? typeof e.button != `number` || e.button <= 0
      : e.isPrimary !== !1,
  Kn = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function qn(e) {
  return Kn.has(e.tagName) || e.tabIndex !== -1;
}
var Jn = new WeakSet();
function Yn(e) {
  return (t) => {
    t.key === `Enter` && e(t);
  };
}
function Xn(e, t) {
  e.dispatchEvent(
    new PointerEvent(`pointer` + t, { isPrimary: !0, bubbles: !0 }),
  );
}
var Zn = (e, t) => {
  let n = e.currentTarget;
  if (!n) return;
  let r = Yn(() => {
    if (Jn.has(n)) return;
    Xn(n, `down`);
    let e = Yn(() => {
      Xn(n, `up`);
    });
    (n.addEventListener(`keyup`, e, t),
      n.addEventListener(`blur`, () => Xn(n, `cancel`), t));
  });
  (n.addEventListener(`keydown`, r, t),
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t));
};
function Qn(e) {
  return Gn(e) && !zn();
}
function $n(e, t, n = {}) {
  let [r, i, a] = Vn(e, n),
    o = (e) => {
      let r = e.currentTarget;
      if (!Qn(e) || Jn.has(r)) return;
      Jn.add(r);
      let a = t(e),
        o = (e, t) => {
          (window.removeEventListener(`pointerup`, s),
            window.removeEventListener(`pointercancel`, c),
            Qn(e) &&
              Jn.has(r) &&
              (Jn.delete(r), typeof a == `function` && a(e, { success: t })));
        },
        s = (e) => {
          o(e, n.useGlobalTarget || Wn(r, e.target));
        },
        c = (e) => {
          o(e, !1);
        };
      (window.addEventListener(`pointerup`, s, i),
        window.addEventListener(`pointercancel`, c, i));
    };
  return (
    r.forEach((e) => {
      (!qn(e) && e.getAttribute(`tabindex`) === null && (e.tabIndex = 0),
        (n.useGlobalTarget ? window : e).addEventListener(`pointerdown`, o, i),
        e.addEventListener(`focus`, (e) => Zn(e, i), i));
    }),
    a
  );
}
function er(e) {
  return e === `x` || e === `y`
    ? z[e]
      ? null
      : ((z[e] = !0),
        () => {
          z[e] = !1;
        })
    : z.x || z.y
      ? null
      : ((z.x = z.y = !0),
        () => {
          z.x = z.y = !1;
        });
}
var tr = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...Ct]),
  nr;
function rr() {
  nr = void 0;
}
var B = {
  now: () => (
    nr === void 0 &&
      B.set(
        M.isProcessing || Se.useManualTiming ? M.timestamp : performance.now(),
      ),
    nr
  ),
  set: (e) => {
    ((nr = e), queueMicrotask(rr));
  },
};
function ir(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ar(e, t) {
  let n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
var or = class {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return (ir(this.subscriptions, e), () => ar(this.subscriptions, e));
  }
  notify(e, t, n) {
    let r = this.subscriptions.length;
    if (r) {
      if (r === 1) this.subscriptions[0](e, t, n);
      else
        for (let i = 0; i < r; i++) {
          let r = this.subscriptions[i];
          r && r(e, t, n);
        }
    }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
};
function sr(e, t) {
  return t ? (1e3 / t) * e : 0;
}
var cr = 30,
  lr = (e) => !isNaN(parseFloat(e)),
  ur = { current: void 0 },
  dr = class {
    constructor(e, t = {}) {
      ((this.version = `11.18.2`),
        (this.canTrackVelocity = null),
        (this.events = {}),
        (this.updateAndNotify = (e, t = !0) => {
          let n = B.now();
          (this.updatedAt !== n && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(e),
            this.current !== this.prev &&
              this.events.change &&
              this.events.change.notify(this.current),
            t &&
              this.events.renderRequest &&
              this.events.renderRequest.notify(this.current));
        }),
        (this.hasAnimated = !1),
        this.setCurrent(e),
        (this.owner = t.owner));
    }
    setCurrent(e) {
      ((this.current = e),
        (this.updatedAt = B.now()),
        this.canTrackVelocity === null &&
          e !== void 0 &&
          (this.canTrackVelocity = lr(this.current)));
    }
    setPrevFrameValue(e = this.current) {
      ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
    }
    onChange(e) {
      return this.on(`change`, e);
    }
    on(e, t) {
      this.events[e] || (this.events[e] = new or());
      let n = this.events[e].add(t);
      return e === `change`
        ? () => {
            (n(),
              A.read(() => {
                this.events.change.getSize() || this.stop();
              }));
          }
        : n;
    }
    clearListeners() {
      for (let e in this.events) this.events[e].clear();
    }
    attach(e, t) {
      ((this.passiveEffect = e), (this.stopPassiveEffect = t));
    }
    set(e, t = !0) {
      !t || !this.passiveEffect
        ? this.updateAndNotify(e, t)
        : this.passiveEffect(e, this.updateAndNotify);
    }
    setWithVelocity(e, t, n) {
      (this.set(t),
        (this.prev = void 0),
        (this.prevFrameValue = e),
        (this.prevUpdatedAt = this.updatedAt - n));
    }
    jump(e, t = !0) {
      (this.updateAndNotify(e),
        (this.prev = e),
        (this.prevUpdatedAt = this.prevFrameValue = void 0),
        t && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
    get() {
      return (ur.current && ur.current.push(this), this.current);
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let e = B.now();
      if (
        !this.canTrackVelocity ||
        this.prevFrameValue === void 0 ||
        e - this.updatedAt > cr
      )
        return 0;
      let t = Math.min(this.updatedAt - this.prevUpdatedAt, cr);
      return sr(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      return (
        this.stop(),
        new Promise((t) => {
          ((this.hasAnimated = !0),
            (this.animation = e(t)),
            this.events.animationStart && this.events.animationStart.notify());
        }).then(() => {
          (this.events.animationComplete &&
            this.events.animationComplete.notify(),
            this.clearAnimation());
        })
      );
    }
    stop() {
      (this.animation &&
        (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation());
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      (this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect());
    }
  };
function fr(e, t) {
  return new dr(e, t);
}
function pr(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, fr(n));
}
function mr(e, t) {
  let { transitionEnd: n = {}, transition: r = {}, ...i } = xn(e, t) || {};
  i = { ...i, ...n };
  for (let t in i) pr(e, t, vt(i[t]));
}
function hr(e) {
  return !!(N(e) && e.add);
}
function gr(e, t) {
  let n = e.getValue(`willChange`);
  if (hr(n)) return n.add(t);
}
function _r(e) {
  return e.props[tt];
}
var vr = { current: !1 },
  yr = (e, t, n) =>
    (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  br = 1e-7,
  xr = 12;
function Sr(e, t, n, r, i) {
  let a,
    o,
    s = 0;
  do ((o = t + (n - t) / 2), (a = yr(o, r, i) - e), a > 0 ? (n = o) : (t = o));
  while (Math.abs(a) > br && ++s < xr);
  return o;
}
function Cr(e, t, n, r) {
  if (e === t && n === r) return E;
  let i = (t) => Sr(t, 0, 1, e, n);
  return (e) => (e === 0 || e === 1 ? e : yr(i(e), t, r));
}
var wr = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  Tr = (e) => (t) => 1 - e(1 - t),
  Er = Cr(0.33, 1.53, 0.69, 0.99),
  Dr = Tr(Er),
  Or = wr(Dr),
  kr = (e) => ((e *= 2) < 1 ? 0.5 * Dr(e) : 0.5 * (2 - 2 ** (-10 * (e - 1)))),
  Ar = (e) => 1 - Math.sin(Math.acos(e)),
  jr = Tr(Ar),
  Mr = wr(Ar),
  Nr = (e) => /^0[^.\s]+$/u.test(e);
function Pr(e) {
  return typeof e == `number`
    ? e === 0
    : e === null || e === `none` || e === `0` || Nr(e);
}
var Fr = (e) => Math.round(e * 1e5) / 1e5,
  Ir = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Lr(e) {
  return e == null;
}
var Rr =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  zr = (e, t) => (n) =>
    !!(
      (typeof n == `string` && Rr.test(n) && n.startsWith(e)) ||
      (t && !Lr(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  Br = (e, t, n) => (r) => {
    if (typeof r != `string`) return r;
    let [i, a, o, s] = r.match(Ir);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(a),
      [n]: parseFloat(o),
      alpha: s === void 0 ? 1 : parseFloat(s),
    };
  },
  Vr = (e) => F(0, 255, e),
  Hr = { ...At, transform: (e) => Math.round(Vr(e)) },
  V = {
    test: zr(`rgb`, `red`),
    parse: Br(`red`, `green`, `blue`),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      `rgba(` +
      Hr.transform(e) +
      `, ` +
      Hr.transform(t) +
      `, ` +
      Hr.transform(n) +
      `, ` +
      Fr(jt.transform(r)) +
      `)`,
  };
function Ur(e) {
  let t = ``,
    n = ``,
    r = ``,
    i = ``;
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
var Wr = { test: zr(`#`), parse: Ur, transform: V.transform },
  Gr = {
    test: zr(`hsl`, `hue`),
    parse: Br(`hue`, `saturation`, `lightness`),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      `hsla(` +
      Math.round(e) +
      `, ` +
      L.transform(Fr(t)) +
      `, ` +
      L.transform(Fr(n)) +
      `, ` +
      Fr(jt.transform(r)) +
      `)`,
  },
  H = {
    test: (e) => V.test(e) || Wr.test(e) || Gr.test(e),
    parse: (e) =>
      V.test(e) ? V.parse(e) : Gr.test(e) ? Gr.parse(e) : Wr.parse(e),
    transform: (e) =>
      typeof e == `string`
        ? e
        : e.hasOwnProperty(`red`)
          ? V.transform(e)
          : Gr.transform(e),
  },
  Kr =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function qr(e) {
  return (
    isNaN(e) &&
    typeof e == `string` &&
    (e.match(Ir)?.length || 0) + (e.match(Kr)?.length || 0) > 0
  );
}
var Jr = `number`,
  Yr = `color`,
  Xr = `var`,
  Zr = `var(`,
  Qr = "${}",
  $r =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ei(e) {
  let t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [],
    a = 0;
  return {
    values: n,
    split: t
      .replace(
        $r,
        (e) => (
          H.test(e)
            ? (r.color.push(a), i.push(Yr), n.push(H.parse(e)))
            : e.startsWith(Zr)
              ? (r.var.push(a), i.push(Xr), n.push(e))
              : (r.number.push(a), i.push(Jr), n.push(parseFloat(e))),
          ++a,
          Qr
        ),
      )
      .split(Qr),
    indexes: r,
    types: i,
  };
}
function ti(e) {
  return ei(e).values;
}
function ni(e) {
  let { split: t, types: n } = ei(e),
    r = t.length;
  return (e) => {
    let i = ``;
    for (let a = 0; a < r; a++)
      if (((i += t[a]), e[a] !== void 0)) {
        let t = n[a];
        i += t === Jr ? Fr(e[a]) : t === Yr ? H.transform(e[a]) : e[a];
      }
    return i;
  };
}
var ri = (e) => (typeof e == `number` ? 0 : e);
function ii(e) {
  let t = ti(e);
  return ni(e)(t.map(ri));
}
var U = { test: qr, parse: ti, createTransformer: ni, getAnimatableNone: ii },
  ai = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function oi(e) {
  let [t, n] = e.slice(0, -1).split(`(`);
  if (t === `drop-shadow`) return e;
  let [r] = n.match(Ir) || [];
  if (!r) return e;
  let i = n.replace(r, ``),
    a = +!!ai.has(t);
  return (r !== n && (a *= 100), t + `(` + a + i + `)`);
}
var si = /\b([a-z-]*)\(.*?\)/gu,
  ci = {
    ...U,
    getAnimatableNone: (e) => {
      let t = e.match(si);
      return t ? t.map(oi).join(` `) : e;
    },
  },
  li = {
    ...Bt,
    color: H,
    backgroundColor: H,
    outlineColor: H,
    fill: H,
    stroke: H,
    borderColor: H,
    borderTopColor: H,
    borderRightColor: H,
    borderBottomColor: H,
    borderLeftColor: H,
    filter: ci,
    WebkitFilter: ci,
  },
  ui = (e) => li[e];
function di(e, t) {
  let n = ui(e);
  return (
    n !== ci && (n = U),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
  );
}
var fi = new Set([`auto`, `none`, `0`]);
function pi(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i;) {
    let t = e[r];
    (typeof t == `string` && !fi.has(t) && ei(t).values.length && (i = e[r]),
      r++);
  }
  if (i && n) for (let r of t) e[r] = di(n, i);
}
var mi = (e) => e === At || e === R,
  hi = (e, t) => parseFloat(e.split(`, `)[t]),
  gi =
    (e, t) =>
    (n, { transform: r }) => {
      if (r === `none` || !r) return 0;
      let i = r.match(/^matrix3d\((.+)\)$/u);
      if (i) return hi(i[1], t);
      {
        let t = r.match(/^matrix\((.+)\)$/u);
        return t ? hi(t[1], e) : 0;
      }
    },
  _i = new Set([`x`, `y`, `z`]),
  vi = Ct.filter((e) => !_i.has(e));
function yi(e) {
  let t = [];
  return (
    vi.forEach((n) => {
      let r = e.getValue(n);
      r !== void 0 && (t.push([n, r.get()]), r.set(+!!n.startsWith(`scale`)));
    }),
    t
  );
}
var bi = {
  width: ({ x: e }, { paddingLeft: t = `0`, paddingRight: n = `0` }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = `0`, paddingBottom: n = `0` }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: gi(4, 13),
  y: gi(5, 14),
};
((bi.translateX = bi.x), (bi.translateY = bi.y));
var xi = new Set(),
  Si = !1,
  Ci = !1;
function wi() {
  if (Ci) {
    let e = Array.from(xi).filter((e) => e.needsMeasurement),
      t = new Set(e.map((e) => e.element)),
      n = new Map();
    (t.forEach((e) => {
      let t = yi(e);
      t.length && (n.set(e, t), e.render());
    }),
      e.forEach((e) => e.measureInitialState()),
      t.forEach((e) => {
        e.render();
        let t = n.get(e);
        t &&
          t.forEach(([t, n]) => {
            var r;
            (r = e.getValue(t)) == null || r.set(n);
          });
      }),
      e.forEach((e) => e.measureEndState()),
      e.forEach((e) => {
        e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
      }));
  }
  ((Ci = !1), (Si = !1), xi.forEach((e) => e.complete()), xi.clear());
}
function Ti() {
  xi.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (Ci = !0));
  });
}
function Ei() {
  (Ti(), wi());
}
var Di = class {
    constructor(e, t, n, r, i, a = !1) {
      ((this.isComplete = !1),
        (this.isAsync = !1),
        (this.needsMeasurement = !1),
        (this.isScheduled = !1),
        (this.unresolvedKeyframes = [...e]),
        (this.onComplete = t),
        (this.name = n),
        (this.motionValue = r),
        (this.element = i),
        (this.isAsync = a));
    }
    scheduleResolve() {
      ((this.isScheduled = !0),
        this.isAsync
          ? (xi.add(this),
            Si || ((Si = !0), A.read(Ti), A.resolveKeyframes(wi)))
          : (this.readKeyframes(), this.complete()));
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: e,
        name: t,
        element: n,
        motionValue: r,
      } = this;
      for (let i = 0; i < e.length; i++)
        if (e[i] === null) {
          if (i === 0) {
            let i = r?.get(),
              a = e[e.length - 1];
            if (i !== void 0) e[0] = i;
            else if (n && t) {
              let r = n.readValue(t, a);
              r != null && (e[0] = r);
            }
            (e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]));
          } else e[i] = e[i - 1];
        }
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete() {
      ((this.isComplete = !0),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe),
        xi.delete(this));
    }
    cancel() {
      this.isComplete || ((this.isScheduled = !1), xi.delete(this));
    }
    resume() {
      this.isComplete || this.scheduleResolve();
    }
  },
  Oi = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
  ki = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Ai(e) {
  let t = ki.exec(e);
  if (!t) return [,];
  let [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
var ji = 4;
function Mi(e, t, n = 1) {
  be(
    n <= ji,
    `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
  );
  let [r, i] = Ai(e);
  if (!r) return;
  let a = window.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    let e = a.trim();
    return Oi(e) ? parseFloat(e) : e;
  }
  return Dt(i) ? Mi(i, t, n + 1) : i;
}
var Ni = (e) => (t) => t.test(e),
  Pi = [At, R, L, I, Ft, Pt, { test: (e) => e === `auto`, parse: (e) => e }],
  Fi = (e) => Pi.find(Ni(e)),
  Ii = class extends Di {
    constructor(e, t, n, r, i) {
      super(e, t, n, r, i, !0);
    }
    readKeyframes() {
      let { unresolvedKeyframes: e, element: t, name: n } = this;
      if (!t || !t.current) return;
      super.readKeyframes();
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (typeof r == `string` && ((r = r.trim()), Dt(r))) {
          let i = Mi(r, t.current);
          (i !== void 0 && (e[n] = i),
            n === e.length - 1 && (this.finalKeyframe = r));
        }
      }
      if ((this.resolveNoneKeyframes(), !tr.has(n) || e.length !== 2)) return;
      let [r, i] = e,
        a = Fi(r),
        o = Fi(i);
      if (a !== o) {
        if (mi(a) && mi(o))
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            typeof n == `string` && (e[t] = parseFloat(n));
          }
        else this.needsMeasurement = !0;
      }
    }
    resolveNoneKeyframes() {
      let { unresolvedKeyframes: e, name: t } = this,
        n = [];
      for (let t = 0; t < e.length; t++) Pr(e[t]) && n.push(t);
      n.length && pi(e, n, t);
    }
    measureInitialState() {
      let { element: e, unresolvedKeyframes: t, name: n } = this;
      if (!e || !e.current) return;
      (n === `height` && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = bi[n](
          e.measureViewportBox(),
          window.getComputedStyle(e.current),
        )),
        (t[0] = this.measuredOrigin));
      let r = t[t.length - 1];
      r !== void 0 && e.getValue(n, r).jump(r, !1);
    }
    measureEndState() {
      let { element: e, name: t, unresolvedKeyframes: n } = this;
      if (!e || !e.current) return;
      let r = e.getValue(t);
      r && r.jump(this.measuredOrigin, !1);
      let i = n.length - 1,
        a = n[i];
      ((n[i] = bi[t](
        e.measureViewportBox(),
        window.getComputedStyle(e.current),
      )),
        a !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = a),
        this.removedTransforms?.length &&
          this.removedTransforms.forEach(([t, n]) => {
            e.getValue(t).set(n);
          }),
        this.resolveNoneKeyframes());
    }
  },
  Li = (e, t) =>
    t !== `zIndex` &&
    !!(
      typeof e == `number` ||
      Array.isArray(e) ||
      (typeof e == `string` &&
        (U.test(e) || e === `0`) &&
        !e.startsWith(`url(`))
    );
function Ri(e) {
  let t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function zi(e, t, n, r) {
  let i = e[0];
  if (i === null) return !1;
  if (t === `display` || t === `visibility`) return !0;
  let a = e[e.length - 1],
    o = Li(i, t),
    s = Li(a, t);
  return (
    ye(
      o === s,
      `You are trying to animate ${t} from "${i}" to "${a}". ${i} is not an animatable value - to enable this animation set ${i} to a value animatable to ${a} via the \`style\` property.`,
    ),
    !o || !s ? !1 : Ri(e) || ((n === `spring` || On(n)) && r)
  );
}
var Bi = (e) => e !== null;
function Vi(e, { repeat: t, repeatType: n = `loop` }, r) {
  let i = e.filter(Bi),
    a = t && n !== `loop` && t % 2 == 1 ? 0 : i.length - 1;
  return !a || r === void 0 ? i[a] : r;
}
var Hi = 40,
  Ui = class {
    constructor({
      autoplay: e = !0,
      delay: t = 0,
      type: n = `keyframes`,
      repeat: r = 0,
      repeatDelay: i = 0,
      repeatType: a = `loop`,
      ...o
    }) {
      ((this.isStopped = !1),
        (this.hasAttemptedResolve = !1),
        (this.createdAt = B.now()),
        (this.options = {
          autoplay: e,
          delay: t,
          type: n,
          repeat: r,
          repeatDelay: i,
          repeatType: a,
          ...o,
        }),
        this.updateFinishedPromise());
    }
    calcStartTime() {
      return this.resolvedAt && this.resolvedAt - this.createdAt > Hi
        ? this.resolvedAt
        : this.createdAt;
    }
    get resolved() {
      return (
        !this._resolved && !this.hasAttemptedResolve && Ei(),
        this._resolved
      );
    }
    onKeyframesResolved(e, t) {
      ((this.resolvedAt = B.now()), (this.hasAttemptedResolve = !0));
      let {
        name: n,
        type: r,
        velocity: i,
        delay: a,
        onComplete: o,
        onUpdate: s,
        isGenerator: c,
      } = this.options;
      if (!c && !zi(e, n, r, i)) {
        if (vr.current || !a) {
          (s && s(Vi(e, this.options, t)),
            o && o(),
            this.resolveFinishedPromise());
          return;
        }
        this.options.duration = 0;
      }
      let l = this.initPlayback(e, t);
      l !== !1 &&
        ((this._resolved = { keyframes: e, finalKeyframe: t, ...l }),
        this.onPostResolved());
    }
    onPostResolved() {}
    then(e, t) {
      return this.currentFinishedPromise.then(e, t);
    }
    flatten() {
      ((this.options.type = `keyframes`), (this.options.ease = `linear`));
    }
    updateFinishedPromise() {
      this.currentFinishedPromise = new Promise((e) => {
        this.resolveFinishedPromise = e;
      });
    }
  },
  W = (e, t, n) => e + (t - e) * n;
function Wi(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6
      ? e + (t - e) * 6 * n
      : n < 1 / 2
        ? t
        : n < 2 / 3
          ? e + (t - e) * (2 / 3 - n) * 6
          : e
  );
}
function Gi({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    a = 0,
    o = 0;
  if (!t) i = a = o = n;
  else {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - r;
    ((i = Wi(s, r, e + 1 / 3)), (a = Wi(s, r, e)), (o = Wi(s, r, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function Ki(e, t) {
  return (n) => (n > 0 ? t : e);
}
var qi = (e, t, n) => {
    let r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  Ji = [Wr, V, Gr],
  Yi = (e) => Ji.find((t) => t.test(e));
function Xi(e) {
  let t = Yi(e);
  if (
    (ye(
      !!t,
      `'${e}' is not an animatable color. Use the equivalent color code instead.`,
    ),
    !t)
  )
    return !1;
  let n = t.parse(e);
  return (t === Gr && (n = Gi(n)), n);
}
var Zi = (e, t) => {
    let n = Xi(e),
      r = Xi(t);
    if (!n || !r) return Ki(e, t);
    let i = { ...n };
    return (e) => (
      (i.red = qi(n.red, r.red, e)),
      (i.green = qi(n.green, r.green, e)),
      (i.blue = qi(n.blue, r.blue, e)),
      (i.alpha = W(n.alpha, r.alpha, e)),
      V.transform(i)
    );
  },
  Qi = (e, t) => (n) => t(e(n)),
  $i = (...e) => e.reduce(Qi),
  ea = new Set([`none`, `hidden`]);
function ta(e, t) {
  return ea.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function na(e, t) {
  return (n) => W(e, t, n);
}
function ra(e) {
  return typeof e == `number`
    ? na
    : typeof e == `string`
      ? Dt(e)
        ? Ki
        : H.test(e)
          ? Zi
          : sa
      : Array.isArray(e)
        ? ia
        : typeof e == `object`
          ? H.test(e)
            ? Zi
            : aa
          : Ki;
}
function ia(e, t) {
  let n = [...e],
    r = n.length,
    i = e.map((e, n) => ra(e)(e, t[n]));
  return (e) => {
    for (let t = 0; t < r; t++) n[t] = i[t](e);
    return n;
  };
}
function aa(e, t) {
  let n = { ...e, ...t },
    r = {};
  for (let i in n)
    e[i] !== void 0 && t[i] !== void 0 && (r[i] = ra(e[i])(e[i], t[i]));
  return (e) => {
    for (let t in r) n[t] = r[t](e);
    return n;
  };
}
function oa(e, t) {
  let n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    let a = t.types[i],
      o = e.indexes[a][r[a]],
      s = e.values[o] ?? 0;
    ((n[i] = s), r[a]++);
  }
  return n;
}
var sa = (e, t) => {
  let n = U.createTransformer(t),
    r = ei(e),
    i = ei(t);
  return r.indexes.var.length === i.indexes.var.length &&
    r.indexes.color.length === i.indexes.color.length &&
    r.indexes.number.length >= i.indexes.number.length
    ? (ea.has(e) && !i.values.length) || (ea.has(t) && !r.values.length)
      ? ta(e, t)
      : $i(ia(oa(r, i), i.values), n)
    : (ye(
        !0,
        `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
      ),
      Ki(e, t));
};
function ca(e, t, n) {
  return typeof e == `number` && typeof t == `number` && typeof n == `number`
    ? W(e, t, n)
    : ra(e)(e, t);
}
var la = 5;
function ua(e, t, n) {
  let r = Math.max(t - la, 0);
  return sr(n - e(r), t - r);
}
var G = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  da = 0.001;
function fa({
  duration: e = G.duration,
  bounce: t = G.bounce,
  velocity: n = G.velocity,
  mass: r = G.mass,
}) {
  let i, a;
  ye(e <= O(G.maxDuration), `Spring duration must be 10 seconds or less`);
  let o = 1 - t;
  ((o = F(G.minDamping, G.maxDamping, o)),
    (e = F(G.minDuration, G.maxDuration, k(e))),
    o < 1
      ? ((i = (t) => {
          let r = t * o,
            i = r * e,
            a = r - n,
            s = ha(t, o),
            c = Math.exp(-i);
          return da - (a / s) * c;
        }),
        (a = (t) => {
          let r = t * o * e,
            a = r * n + n,
            s = o ** 2 * t ** 2 * e,
            c = Math.exp(-r),
            l = ha(t ** 2, o);
          return ((-i(t) + da > 0 ? -1 : 1) * ((a - s) * c)) / l;
        }))
      : ((i = (t) => -0.001 + Math.exp(-t * e) * ((t - n) * e + 1)),
        (a = (t) => Math.exp(-t * e) * ((n - t) * (e * e)))));
  let s = 5 / e,
    c = ma(i, a, s);
  if (((e = O(e)), isNaN(c)))
    return { stiffness: G.stiffness, damping: G.damping, duration: e };
  {
    let t = c ** 2 * r;
    return { stiffness: t, damping: o * 2 * Math.sqrt(r * t), duration: e };
  }
}
var pa = 12;
function ma(e, t, n) {
  let r = n;
  for (let n = 1; n < pa; n++) r -= e(r) / t(r);
  return r;
}
function ha(e, t) {
  return e * Math.sqrt(1 - t * t);
}
var ga = [`duration`, `bounce`],
  _a = [`stiffness`, `damping`, `mass`];
function va(e, t) {
  return t.some((t) => e[t] !== void 0);
}
function ya(e) {
  let t = {
    velocity: G.velocity,
    stiffness: G.stiffness,
    damping: G.damping,
    mass: G.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!va(e, _a) && va(e, ga)) {
    if (e.visualDuration) {
      let n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        i = r * r,
        a = 2 * F(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = { ...t, mass: G.mass, stiffness: i, damping: a };
    } else {
      let n = fa(e);
      ((t = { ...t, ...n, mass: G.mass }), (t.isResolvedFromDuration = !0));
    }
  }
  return t;
}
function ba(e = G.visualDuration, t = G.bounce) {
  let n =
      typeof e == `object`
        ? e
        : { visualDuration: e, keyframes: [0, 1], bounce: t },
    { restSpeed: r, restDelta: i } = n,
    a = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    s = { done: !1, value: a },
    {
      stiffness: c,
      damping: l,
      mass: u,
      duration: d,
      velocity: f,
      isResolvedFromDuration: p,
    } = ya({ ...n, velocity: -k(n.velocity || 0) }),
    m = f || 0,
    h = l / (2 * Math.sqrt(c * u)),
    g = o - a,
    _ = k(Math.sqrt(c / u)),
    v = Math.abs(g) < 5;
  ((r ||= v ? G.restSpeed.granular : G.restSpeed.default),
    (i ||= v ? G.restDelta.granular : G.restDelta.default));
  let y;
  if (h < 1) {
    let e = ha(_, h);
    y = (t) => {
      let n = Math.exp(-h * _ * t);
      return (
        o - n * (((m + h * _ * g) / e) * Math.sin(e * t) + g * Math.cos(e * t))
      );
    };
  } else if (h === 1) y = (e) => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
  else {
    let e = _ * Math.sqrt(h * h - 1);
    y = (t) => {
      let n = Math.exp(-h * _ * t),
        r = Math.min(e * t, 300);
      return (
        o - (n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r))) / e
      );
    };
  }
  let b = {
    calculatedDuration: (p && d) || null,
    next: (e) => {
      let t = y(e);
      if (p) s.done = e >= d;
      else {
        let n = 0;
        h < 1 && (n = e === 0 ? O(m) : ua(y, e, t));
        let a = Math.abs(n) <= r,
          c = Math.abs(o - t) <= i;
        s.done = a && c;
      }
      return ((s.value = s.done ? o : t), s);
    },
    toString: () => {
      let e = Math.min(Dn(b), En),
        t = Pn((t) => b.next(e * t).value, e, 30);
      return e + `ms ` + t;
    },
  };
  return b;
}
function xa({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: s,
  max: c,
  restDelta: l = 0.5,
  restSpeed: u,
}) {
  let d = e[0],
    f = { done: !1, value: d },
    p = (e) => (s !== void 0 && e < s) || (c !== void 0 && e > c),
    m = (e) =>
      s === void 0
        ? c
        : c === void 0 || Math.abs(s - e) < Math.abs(c - e)
          ? s
          : c,
    h = n * t,
    g = d + h,
    _ = o === void 0 ? g : o(g);
  _ !== g && (h = _ - d);
  let v = (e) => -h * Math.exp(-e / r),
    y = (e) => _ + v(e),
    b = (e) => {
      let t = v(e),
        n = y(e);
      ((f.done = Math.abs(t) <= l), (f.value = f.done ? _ : n));
    },
    x,
    S,
    C = (e) => {
      p(f.value) &&
        ((x = e),
        (S = ba({
          keyframes: [f.value, m(f.value)],
          velocity: ua(y, e, f.value),
          damping: i,
          stiffness: a,
          restDelta: l,
          restSpeed: u,
        })));
    };
  return (
    C(0),
    {
      calculatedDuration: null,
      next: (e) => {
        let t = !1;
        return (
          !S && x === void 0 && ((t = !0), b(e), C(e)),
          x !== void 0 && e >= x ? S.next(e - x) : (!t && b(e), f)
        );
      },
    }
  );
}
var Sa = Cr(0.42, 0, 1, 1),
  Ca = Cr(0, 0, 0.58, 1),
  wa = Cr(0.42, 0, 0.58, 1),
  Ta = (e) => Array.isArray(e) && typeof e[0] != `number`,
  Ea = {
    linear: E,
    easeIn: Sa,
    easeInOut: wa,
    easeOut: Ca,
    circIn: Ar,
    circInOut: Mr,
    circOut: jr,
    backIn: Dr,
    backInOut: Or,
    backOut: Er,
    anticipate: kr,
  },
  Da = (e) => {
    if (An(e)) {
      be(
        e.length === 4,
        `Cubic bezier arrays must contain four numerical values.`,
      );
      let [t, n, r, i] = e;
      return Cr(t, n, r, i);
    }
    return typeof e == `string`
      ? (be(Ea[e] !== void 0, `Invalid easing type '${e}'`), Ea[e])
      : e;
  };
function Oa(e, t, n) {
  let r = [],
    i = n || ca,
    a = e.length - 1;
  for (let n = 0; n < a; n++) {
    let a = i(e[n], e[n + 1]);
    (t && (a = $i(Array.isArray(t) ? t[n] || E : t, a)), r.push(a));
  }
  return r;
}
function ka(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  let a = e.length;
  if (
    (be(a === t.length, `Both input and output ranges must be the same length`),
    a === 1)
  )
    return () => t[0];
  if (a === 2 && t[0] === t[1]) return () => t[1];
  let o = e[0] === e[1];
  e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  let s = Oa(t, r, i),
    c = s.length,
    l = (n) => {
      if (o && n < e[0]) return t[0];
      let r = 0;
      if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
      let i = D(e[r], e[r + 1], n);
      return s[r](i);
    };
  return n ? (t) => l(F(e[0], e[a - 1], t)) : l;
}
function Aa(e, t) {
  let n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    let i = D(0, t, r);
    e.push(W(n, 1, i));
  }
}
function ja(e) {
  let t = [0];
  return (Aa(t, e.length - 1), t);
}
function Ma(e, t) {
  return e.map((e) => e * t);
}
function Na(e, t) {
  return e.map(() => t || wa).splice(0, e.length - 1);
}
function Pa({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = `easeInOut`,
}) {
  let i = Ta(r) ? r.map(Da) : Da(r),
    a = { done: !1, value: t[0] },
    o = ka(Ma(n && n.length === t.length ? n : ja(t), e), t, {
      ease: Array.isArray(i) ? i : Na(t, i),
    });
  return {
    calculatedDuration: e,
    next: (t) => ((a.value = o(t)), (a.done = t >= e), a),
  };
}
var Fa = (e) => {
    let t = ({ timestamp: t }) => e(t);
    return {
      start: () => A.update(t, !0),
      stop: () => j(t),
      now: () => (M.isProcessing ? M.timestamp : B.now()),
    };
  },
  Ia = { decay: xa, inertia: xa, tween: Pa, keyframes: Pa, spring: ba },
  La = (e) => e / 100,
  Ra = class extends Ui {
    constructor(e) {
      (super(e),
        (this.holdTime = null),
        (this.cancelTime = null),
        (this.currentTime = 0),
        (this.playbackSpeed = 1),
        (this.pendingPlayState = `running`),
        (this.startTime = null),
        (this.state = `idle`),
        (this.stop = () => {
          if (
            (this.resolver.cancel(),
            (this.isStopped = !0),
            this.state === `idle`)
          )
            return;
          this.teardown();
          let { onStop: e } = this.options;
          e && e();
        }));
      let { name: t, motionValue: n, element: r, keyframes: i } = this.options,
        a = r?.KeyframeResolver || Di,
        o = (e, t) => this.onKeyframesResolved(e, t);
      ((this.resolver = new a(i, o, t, n, r)), this.resolver.scheduleResolve());
    }
    flatten() {
      (super.flatten(),
        this._resolved &&
          Object.assign(
            this._resolved,
            this.initPlayback(this._resolved.keyframes),
          ));
    }
    initPlayback(e) {
      let {
          type: t = `keyframes`,
          repeat: n = 0,
          repeatDelay: r = 0,
          repeatType: i,
          velocity: a = 0,
        } = this.options,
        o = On(t) ? t : Ia[t] || Pa,
        s,
        c;
      o !== Pa &&
        typeof e[0] != `number` &&
        ((s = $i(La, ca(e[0], e[1]))), (e = [0, 100]));
      let l = o({ ...this.options, keyframes: e });
      (i === `mirror` &&
        (c = o({ ...this.options, keyframes: [...e].reverse(), velocity: -a })),
        l.calculatedDuration === null && (l.calculatedDuration = Dn(l)));
      let { calculatedDuration: u } = l,
        d = u + r,
        f = d * (n + 1) - r;
      return {
        generator: l,
        mirroredGenerator: c,
        mapPercentToKeyframes: s,
        calculatedDuration: u,
        resolvedDuration: d,
        totalDuration: f,
      };
    }
    onPostResolved() {
      let { autoplay: e = !0 } = this.options;
      (this.play(),
        this.pendingPlayState === `paused` || !e
          ? this.pause()
          : (this.state = this.pendingPlayState));
    }
    tick(e, t = !1) {
      let { resolved: n } = this;
      if (!n) {
        let { keyframes: e } = this.options;
        return { done: !0, value: e[e.length - 1] };
      }
      let {
        finalKeyframe: r,
        generator: i,
        mirroredGenerator: a,
        mapPercentToKeyframes: o,
        keyframes: s,
        calculatedDuration: c,
        totalDuration: l,
        resolvedDuration: u,
      } = n;
      if (this.startTime === null) return i.next(0);
      let {
        delay: d,
        repeat: f,
        repeatType: p,
        repeatDelay: m,
        onUpdate: h,
      } = this.options;
      (this.speed > 0
        ? (this.startTime = Math.min(this.startTime, e))
        : this.speed < 0 &&
          (this.startTime = Math.min(e - l / this.speed, this.startTime)),
        (this.currentTime = t
          ? e
          : this.holdTime === null
            ? Math.round(e - this.startTime) * this.speed
            : this.holdTime));
      let g = this.currentTime - d * (this.speed >= 0 ? 1 : -1),
        _ = this.speed >= 0 ? g < 0 : g > l;
      ((this.currentTime = Math.max(g, 0)),
        this.state === `finished` &&
          this.holdTime === null &&
          (this.currentTime = l));
      let v = this.currentTime,
        y = i;
      if (f) {
        let e = Math.min(this.currentTime, l) / u,
          t = Math.floor(e),
          n = e % 1;
        (!n && e >= 1 && (n = 1),
          n === 1 && t--,
          (t = Math.min(t, f + 1)),
          t % 2 &&
            (p === `reverse`
              ? ((n = 1 - n), m && (n -= m / u))
              : p === `mirror` && (y = a)),
          (v = F(0, 1, n) * u));
      }
      let b = _ ? { done: !1, value: s[0] } : y.next(v);
      o && (b.value = o(b.value));
      let { done: x } = b;
      !_ &&
        c !== null &&
        (x = this.speed >= 0 ? this.currentTime >= l : this.currentTime <= 0);
      let S =
        this.holdTime === null &&
        (this.state === `finished` || (this.state === `running` && x));
      return (
        S && r !== void 0 && (b.value = Vi(s, this.options, r)),
        h && h(b.value),
        S && this.finish(),
        b
      );
    }
    get duration() {
      let { resolved: e } = this;
      return e ? k(e.calculatedDuration) : 0;
    }
    get time() {
      return k(this.currentTime);
    }
    set time(e) {
      ((e = O(e)),
        (this.currentTime = e),
        this.holdTime !== null || this.speed === 0
          ? (this.holdTime = e)
          : this.driver &&
            (this.startTime = this.driver.now() - e / this.speed));
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      let t = this.playbackSpeed !== e;
      ((this.playbackSpeed = e), t && (this.time = k(this.currentTime)));
    }
    play() {
      if (
        (this.resolver.isScheduled || this.resolver.resume(), !this._resolved)
      ) {
        this.pendingPlayState = `running`;
        return;
      }
      if (this.isStopped) return;
      let { driver: e = Fa, onPlay: t, startTime: n } = this.options;
      ((this.driver ||= e((e) => this.tick(e))), t && t());
      let r = this.driver.now();
      (this.holdTime === null
        ? this.startTime
          ? this.state === `finished` && (this.startTime = r)
          : (this.startTime = n ?? this.calcStartTime())
        : (this.startTime = r - this.holdTime),
        this.state === `finished` && this.updateFinishedPromise(),
        (this.cancelTime = this.startTime),
        (this.holdTime = null),
        (this.state = `running`),
        this.driver.start());
    }
    pause() {
      this._resolved
        ? ((this.state = `paused`), (this.holdTime = this.currentTime ?? 0))
        : (this.pendingPlayState = `paused`);
    }
    complete() {
      (this.state !== `running` && this.play(),
        (this.pendingPlayState = this.state = `finished`),
        (this.holdTime = null));
    }
    finish() {
      (this.teardown(), (this.state = `finished`));
      let { onComplete: e } = this.options;
      e && e();
    }
    cancel() {
      (this.cancelTime !== null && this.tick(this.cancelTime),
        this.teardown(),
        this.updateFinishedPromise());
    }
    teardown() {
      ((this.state = `idle`),
        this.stopDriver(),
        this.resolveFinishedPromise(),
        this.updateFinishedPromise(),
        (this.startTime = this.cancelTime = null),
        this.resolver.cancel());
    }
    stopDriver() {
      this.driver &&= (this.driver.stop(), void 0);
    }
    sample(e) {
      return ((this.startTime = 0), this.tick(e, !0));
    }
  },
  za = new Set([`opacity`, `clipPath`, `filter`, `transform`]);
function Ba(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: a = 0,
    repeatType: o = `loop`,
    ease: s = `easeInOut`,
    times: c,
  } = {},
) {
  let l = { [t]: n };
  c && (l.offset = c);
  let u = Rn(s, i);
  return (
    Array.isArray(u) && (l.easing = u),
    e.animate(l, {
      delay: r,
      duration: i,
      easing: Array.isArray(u) ? `linear` : u,
      fill: `both`,
      iterations: a + 1,
      direction: o === `reverse` ? `alternate` : `normal`,
    })
  );
}
var Va = xe(() => Object.hasOwnProperty.call(Element.prototype, `animate`)),
  Ha = 10,
  Ua = 2e4;
function Wa(e) {
  return On(e.type) || e.type === `spring` || !Fn(e.ease);
}
function Ga(e, t) {
  let n = new Ra({ ...t, keyframes: e, repeat: 0, delay: 0, isGenerator: !0 }),
    r = { done: !1, value: e[0] },
    i = [],
    a = 0;
  for (; !r.done && a < Ua;) ((r = n.sample(a)), i.push(r.value), (a += Ha));
  return { times: void 0, keyframes: i, duration: a - Ha, ease: `linear` };
}
var Ka = { anticipate: kr, backInOut: Or, circInOut: Mr };
function qa(e) {
  return e in Ka;
}
var Ja = class extends Ui {
    constructor(e) {
      super(e);
      let { name: t, motionValue: n, element: r, keyframes: i } = this.options;
      ((this.resolver = new Ii(
        i,
        (e, t) => this.onKeyframesResolved(e, t),
        t,
        n,
        r,
      )),
        this.resolver.scheduleResolve());
    }
    initPlayback(e, t) {
      let {
        duration: n = 300,
        times: r,
        ease: i,
        type: a,
        motionValue: o,
        name: s,
        startTime: c,
      } = this.options;
      if (!o.owner || !o.owner.current) return !1;
      if (
        (typeof i == `string` && Nn() && qa(i) && (i = Ka[i]), Wa(this.options))
      ) {
        let {
            onComplete: t,
            onUpdate: o,
            motionValue: s,
            element: c,
            ...l
          } = this.options,
          u = Ga(e, l);
        ((e = u.keyframes),
          e.length === 1 && (e[1] = e[0]),
          (n = u.duration),
          (r = u.times),
          (i = u.ease),
          (a = `keyframes`));
      }
      let l = Ba(o.owner.current, s, e, {
        ...this.options,
        duration: n,
        times: r,
        ease: i,
      });
      return (
        (l.startTime = c ?? this.calcStartTime()),
        this.pendingTimeline
          ? (kn(l, this.pendingTimeline), (this.pendingTimeline = void 0))
          : (l.onfinish = () => {
              let { onComplete: n } = this.options;
              (o.set(Vi(e, this.options, t)),
                n && n(),
                this.cancel(),
                this.resolveFinishedPromise());
            }),
        { animation: l, duration: n, times: r, type: a, ease: i, keyframes: e }
      );
    }
    get duration() {
      let { resolved: e } = this;
      if (!e) return 0;
      let { duration: t } = e;
      return k(t);
    }
    get time() {
      let { resolved: e } = this;
      if (!e) return 0;
      let { animation: t } = e;
      return k(t.currentTime || 0);
    }
    set time(e) {
      let { resolved: t } = this;
      if (!t) return;
      let { animation: n } = t;
      n.currentTime = O(e);
    }
    get speed() {
      let { resolved: e } = this;
      if (!e) return 1;
      let { animation: t } = e;
      return t.playbackRate;
    }
    set speed(e) {
      let { resolved: t } = this;
      if (!t) return;
      let { animation: n } = t;
      n.playbackRate = e;
    }
    get state() {
      let { resolved: e } = this;
      if (!e) return `idle`;
      let { animation: t } = e;
      return t.playState;
    }
    get startTime() {
      let { resolved: e } = this;
      if (!e) return null;
      let { animation: t } = e;
      return t.startTime;
    }
    attachTimeline(e) {
      if (!this._resolved) this.pendingTimeline = e;
      else {
        let { resolved: t } = this;
        if (!t) return E;
        let { animation: n } = t;
        kn(n, e);
      }
      return E;
    }
    play() {
      if (this.isStopped) return;
      let { resolved: e } = this;
      if (!e) return;
      let { animation: t } = e;
      (t.playState === `finished` && this.updateFinishedPromise(), t.play());
    }
    pause() {
      let { resolved: e } = this;
      if (!e) return;
      let { animation: t } = e;
      t.pause();
    }
    stop() {
      if (
        (this.resolver.cancel(), (this.isStopped = !0), this.state === `idle`)
      )
        return;
      (this.resolveFinishedPromise(), this.updateFinishedPromise());
      let { resolved: e } = this;
      if (!e) return;
      let {
        animation: t,
        keyframes: n,
        duration: r,
        type: i,
        ease: a,
        times: o,
      } = e;
      if (t.playState === `idle` || t.playState === `finished`) return;
      if (this.time) {
        let {
            motionValue: e,
            onUpdate: t,
            onComplete: s,
            element: c,
            ...l
          } = this.options,
          u = new Ra({
            ...l,
            keyframes: n,
            duration: r,
            type: i,
            ease: a,
            times: o,
            isGenerator: !0,
          }),
          d = O(this.time);
        e.setWithVelocity(u.sample(d - Ha).value, u.sample(d).value, Ha);
      }
      let { onStop: s } = this.options;
      (s && s(), this.cancel());
    }
    complete() {
      let { resolved: e } = this;
      e && e.animation.finish();
    }
    cancel() {
      let { resolved: e } = this;
      e && e.animation.cancel();
    }
    static supports(e) {
      let {
        motionValue: t,
        name: n,
        repeatDelay: r,
        repeatType: i,
        damping: a,
        type: o,
      } = e;
      if (!t || !t.owner || !(t.owner.current instanceof HTMLElement))
        return !1;
      let { onUpdate: s, transformTemplate: c } = t.owner.getProps();
      return (
        Va() &&
        n &&
        za.has(n) &&
        !s &&
        !c &&
        !r &&
        i !== `mirror` &&
        a !== 0 &&
        o !== `inertia`
      );
    }
  },
  Ya = { type: `spring`, stiffness: 500, damping: 25, restSpeed: 10 },
  Xa = (e) => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  Za = { type: `keyframes`, duration: 0.8 },
  Qa = { type: `keyframes`, ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  $a = (e, { keyframes: t }) =>
    t.length > 2 ? Za : P.has(e) ? (e.startsWith(`scale`) ? Xa(t[1]) : Ya) : Qa;
function eo({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: r,
  staggerDirection: i,
  repeat: a,
  repeatType: o,
  repeatDelay: s,
  from: c,
  elapsed: l,
  ...u
}) {
  return !!Object.keys(u).length;
}
var to =
  (e, t, n, r = {}, i, a) =>
  (o) => {
    let s = Tn(r, e) || {},
      c = s.delay || r.delay || 0,
      { elapsed: l = 0 } = r;
    l -= O(c);
    let u = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: `easeOut`,
      velocity: t.getVelocity(),
      ...s,
      delay: -l,
      onUpdate: (e) => {
        (t.set(e), s.onUpdate && s.onUpdate(e));
      },
      onComplete: () => {
        (o(), s.onComplete && s.onComplete());
      },
      name: e,
      motionValue: t,
      element: a ? void 0 : i,
    };
    (eo(s) || (u = { ...u, ...$a(e, u) }),
      u.duration && (u.duration = O(u.duration)),
      u.repeatDelay && (u.repeatDelay = O(u.repeatDelay)),
      u.from !== void 0 && (u.keyframes[0] = u.from));
    let d = !1;
    if (
      ((u.type === !1 || (u.duration === 0 && !u.repeatDelay)) &&
        ((u.duration = 0), u.delay === 0 && (d = !0)),
      (vr.current || Se.skipAnimations) &&
        ((d = !0), (u.duration = 0), (u.delay = 0)),
      d && !a && t.get() !== void 0)
    ) {
      let e = Vi(u.keyframes, s);
      if (e !== void 0)
        return (
          A.update(() => {
            (u.onUpdate(e), u.onComplete());
          }),
          new wn([])
        );
    }
    return !a && Ja.supports(u) ? new Ja(u) : new Ra(u);
  };
function no({ protectedKeys: e, needsAnimating: t }, n) {
  let r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function ro(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: a = e.getDefaultTransition(), transitionEnd: o, ...s } = t;
  r && (a = r);
  let c = [],
    l = i && e.animationState && e.animationState.getState()[i];
  for (let t in s) {
    let r = e.getValue(t, e.latestValues[t] ?? null),
      i = s[t];
    if (i === void 0 || (l && no(l, t))) continue;
    let o = { delay: n, ...Tn(a || {}, t) },
      u = !1;
    if (window.MotionHandoffAnimation) {
      let n = _r(e);
      if (n) {
        let e = window.MotionHandoffAnimation(n, t, A);
        e !== null && ((o.startTime = e), (u = !0));
      }
    }
    (gr(e, t),
      r.start(
        to(t, r, i, e.shouldReduceMotion && tr.has(t) ? { type: !1 } : o, e, u),
      ));
    let d = r.animation;
    d && c.push(d);
  }
  return (
    o &&
      Promise.all(c).then(() => {
        A.update(() => {
          o && mr(e, o);
        });
      }),
    c
  );
}
function io(e, t, n = {}) {
  let r = xn(e, t, n.type === `exit` ? e.presenceContext?.custom : void 0),
    { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  let a = r ? () => Promise.all(ro(e, r, n)) : () => Promise.resolve(),
    o =
      e.variantChildren && e.variantChildren.size
        ? (r = 0) => {
            let {
              delayChildren: a = 0,
              staggerChildren: o,
              staggerDirection: s,
            } = i;
            return ao(e, t, a + r, o, s, n);
          }
        : () => Promise.resolve(),
    { when: s } = i;
  if (s) {
    let [e, t] = s === `beforeChildren` ? [a, o] : [o, a];
    return e().then(() => t());
  }
  return Promise.all([a(), o(n.delay)]);
}
function ao(e, t, n = 0, r = 0, i = 1, a) {
  let o = [],
    s = (e.variantChildren.size - 1) * r,
    c = i === 1 ? (e = 0) => e * r : (e = 0) => s - e * r;
  return (
    Array.from(e.variantChildren)
      .sort(oo)
      .forEach((e, r) => {
        (e.notify(`AnimationStart`, t),
          o.push(
            io(e, t, { ...a, delay: n + c(r) }).then(() =>
              e.notify(`AnimationComplete`, t),
            ),
          ));
      }),
    Promise.all(o)
  );
}
function oo(e, t) {
  return e.sortNodePosition(t);
}
function so(e, t, n = {}) {
  e.notify(`AnimationStart`, t);
  let r;
  if (Array.isArray(t)) {
    let i = t.map((t) => io(e, t, n));
    r = Promise.all(i);
  } else if (typeof t == `string`) r = io(e, t, n);
  else {
    let i = typeof t == `function` ? xn(e, t, n.custom) : t;
    r = Promise.all(ro(e, i, n));
  }
  return r.then(() => {
    e.notify(`AnimationComplete`, t);
  });
}
var co = Ge.length;
function lo(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    let t = (e.parent && lo(e.parent)) || {};
    return (e.props.initial !== void 0 && (t.initial = e.props.initial), t);
  }
  let t = {};
  for (let n = 0; n < co; n++) {
    let r = Ge[n],
      i = e.props[r];
    (He(i) || i === !1) && (t[r] = i);
  }
  return t;
}
var uo = [...We].reverse(),
  fo = We.length;
function po(e) {
  return (t) =>
    Promise.all(t.map(({ animation: t, options: n }) => so(e, t, n)));
}
function mo(e) {
  let t = po(e),
    n = _o(),
    r = !0,
    i = (t) => (n, r) => {
      let i = xn(e, r, t === `exit` ? e.presenceContext?.custom : void 0);
      if (i) {
        let { transition: e, transitionEnd: t, ...r } = i;
        n = { ...n, ...r, ...t };
      }
      return n;
    };
  function a(n) {
    t = n(e);
  }
  function o(a) {
    let { props: o } = e,
      s = lo(e.parent) || {},
      c = [],
      l = new Set(),
      u = {},
      d = 1 / 0;
    for (let t = 0; t < fo; t++) {
      let f = uo[t],
        p = n[f],
        m = o[f] === void 0 ? s[f] : o[f],
        h = He(m),
        g = f === a ? p.isActive : null;
      g === !1 && (d = t);
      let _ = m === s[f] && m !== o[f] && h;
      if (
        (_ && r && e.manuallyAnimateOnMount && (_ = !1),
        (p.protectedKeys = { ...u }),
        (!p.isActive && g === null) ||
          (!m && !p.prevProp) ||
          Ue(m) ||
          typeof m == `boolean`)
      )
        continue;
      let v = ho(p.prevProp, m),
        y = v || (f === a && p.isActive && !_ && h) || (t > d && h),
        b = !1,
        x = Array.isArray(m) ? m : [m],
        S = x.reduce(i(f), {});
      g === !1 && (S = {});
      let { prevResolvedValues: C = {} } = p,
        ee = { ...C, ...S },
        te = (t) => {
          ((y = !0),
            l.has(t) && ((b = !0), l.delete(t)),
            (p.needsAnimating[t] = !0));
          let n = e.getValue(t);
          n && (n.liveStyle = !1);
        };
      for (let e in ee) {
        let t = S[e],
          n = C[e];
        if (u.hasOwnProperty(e)) continue;
        let r = !1;
        ((r = gt(t) && gt(n) ? !bn(t, n) : t !== n),
          r
            ? t == null
              ? l.add(e)
              : te(e)
            : t !== void 0 && l.has(e)
              ? te(e)
              : (p.protectedKeys[e] = !0));
      }
      ((p.prevProp = m),
        (p.prevResolvedValues = S),
        p.isActive && (u = { ...u, ...S }),
        r && e.blockInitialAnimation && (y = !1),
        y &&
          (!(_ && v) || b) &&
          c.push(...x.map((e) => ({ animation: e, options: { type: f } }))));
    }
    if (l.size) {
      let t = {};
      (l.forEach((n) => {
        let r = e.getBaseTarget(n),
          i = e.getValue(n);
        (i && (i.liveStyle = !0), (t[n] = r ?? null));
      }),
        c.push({ animation: t }));
    }
    let f = !!c.length;
    return (
      r &&
        (o.initial === !1 || o.initial === o.animate) &&
        !e.manuallyAnimateOnMount &&
        (f = !1),
      (r = !1),
      f ? t(c) : Promise.resolve()
    );
  }
  function s(t, r) {
    var i;
    if (n[t].isActive === r) return Promise.resolve();
    ((i = e.variantChildren) == null ||
      i.forEach((e) => e.animationState?.setActive(t, r)),
      (n[t].isActive = r));
    let a = o(t);
    for (let e in n) n[e].protectedKeys = {};
    return a;
  }
  return {
    animateChanges: o,
    setActive: s,
    setAnimateFunction: a,
    getState: () => n,
    reset: () => {
      ((n = _o()), (r = !0));
    },
  };
}
function ho(e, t) {
  return typeof t == `string` ? t !== e : Array.isArray(t) ? !bn(t, e) : !1;
}
function go(e = !1) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function _o() {
  return {
    animate: go(!0),
    whileInView: go(),
    whileHover: go(),
    whileTap: go(),
    whileDrag: go(),
    whileFocus: go(),
    exit: go(),
  };
}
var K = class {
    constructor(e) {
      ((this.isMounted = !1), (this.node = e));
    }
    update() {}
  },
  vo = class extends K {
    constructor(e) {
      (super(e), (e.animationState ||= mo(e)));
    }
    updateAnimationControlsSubscription() {
      let { animate: e } = this.node.getProps();
      Ue(e) && (this.unmountControls = e.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let { animate: e } = this.node.getProps(),
        { animate: t } = this.node.prevProps || {};
      e !== t && this.updateAnimationControlsSubscription();
    }
    unmount() {
      var e;
      (this.node.animationState.reset(),
        (e = this.unmountControls) == null || e.call(this));
    }
  },
  yo = 0,
  bo = {
    animation: { Feature: vo },
    exit: {
      Feature: class extends K {
        constructor() {
          (super(...arguments), (this.id = yo++));
        }
        update() {
          if (!this.node.presenceContext) return;
          let { isPresent: e, onExitComplete: t } = this.node.presenceContext,
            { isPresent: n } = this.node.prevPresenceContext || {};
          if (!this.node.animationState || e === n) return;
          let r = this.node.animationState.setActive(`exit`, !e);
          t && !e && r.then(() => t(this.id));
        }
        mount() {
          let { register: e } = this.node.presenceContext || {};
          e && (this.unmount = e(this.id));
        }
        unmount() {}
      },
    },
  };
function xo(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
}
function So(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
var Co = (e) => (t) => Gn(t) && e(t, So(t));
function wo(e, t, n, r) {
  return xo(e, t, Co(n), r);
}
var To = (e, t) => Math.abs(e - t);
function Eo(e, t) {
  let n = To(e.x, t.x),
    r = To(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
var Do = class {
  constructor(
    e,
    t,
    { transformPagePoint: n, contextWindow: r, dragSnapToOrigin: i = !1 } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        let e = Ao(this.lastMoveEventInfo, this.history),
          t = this.startEvent !== null,
          n = Eo(e.offset, { x: 0, y: 0 }) >= 3;
        if (!t && !n) return;
        let { point: r } = e,
          { timestamp: i } = M;
        this.history.push({ ...r, timestamp: i });
        let { onStart: a, onMove: o } = this.handlers;
        (t ||
          (a && a(this.lastMoveEvent, e),
          (this.startEvent = this.lastMoveEvent)),
          o && o(this.lastMoveEvent, e));
      }),
      (this.handlePointerMove = (e, t) => {
        ((this.lastMoveEvent = e),
          (this.lastMoveEventInfo = Oo(t, this.transformPagePoint)),
          A.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (e, t) => {
        this.end();
        let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
        if (
          (this.dragSnapToOrigin && i && i(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        let a = Ao(
          e.type === `pointercancel`
            ? this.lastMoveEventInfo
            : Oo(t, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && n && n(e, a), r && r(e, a));
      }),
      !Gn(e))
    )
      return;
    ((this.dragSnapToOrigin = i),
      (this.handlers = t),
      (this.transformPagePoint = n),
      (this.contextWindow = r || window));
    let a = Oo(So(e), this.transformPagePoint),
      { point: o } = a,
      { timestamp: s } = M;
    this.history = [{ ...o, timestamp: s }];
    let { onSessionStart: c } = t;
    (c && c(e, Ao(a, this.history)),
      (this.removeListeners = $i(
        wo(this.contextWindow, `pointermove`, this.handlePointerMove),
        wo(this.contextWindow, `pointerup`, this.handlePointerUp),
        wo(this.contextWindow, `pointercancel`, this.handlePointerUp),
      )));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    (this.removeListeners && this.removeListeners(), j(this.updatePoint));
  }
};
function Oo(e, t) {
  return t ? { point: t(e.point) } : e;
}
function ko(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Ao({ point: e }, t) {
  return {
    point: e,
    delta: ko(e, Mo(t)),
    offset: ko(e, jo(t)),
    velocity: No(t, 0.1),
  };
}
function jo(e) {
  return e[0];
}
function Mo(e) {
  return e[e.length - 1];
}
function No(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null,
    i = Mo(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > O(t)));) n--;
  if (!r) return { x: 0, y: 0 };
  let a = k(i.timestamp - r.timestamp);
  if (a === 0) return { x: 0, y: 0 };
  let o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
var Po = 0.9999,
  Fo = 1.0001,
  Io = -0.01,
  Lo = 0.01;
function q(e) {
  return e.max - e.min;
}
function Ro(e, t, n) {
  return Math.abs(e - t) <= n;
}
function zo(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = W(t.min, t.max, e.origin)),
    (e.scale = q(n) / q(t)),
    (e.translate = W(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= Po && e.scale <= Fo) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= Io && e.translate <= Lo) || isNaN(e.translate)) &&
      (e.translate = 0));
}
function Bo(e, t, n, r) {
  (zo(e.x, t.x, n.x, r ? r.originX : void 0),
    zo(e.y, t.y, n.y, r ? r.originY : void 0));
}
function Vo(e, t, n) {
  ((e.min = n.min + t.min), (e.max = e.min + q(t)));
}
function Ho(e, t, n) {
  (Vo(e.x, t.x, n.x), Vo(e.y, t.y, n.y));
}
function Uo(e, t, n) {
  ((e.min = t.min - n.min), (e.max = e.min + q(t)));
}
function Wo(e, t, n) {
  (Uo(e.x, t.x, n.x), Uo(e.y, t.y, n.y));
}
function Go(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? W(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? W(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function Ko(e, t, n) {
  return {
    min: t === void 0 ? void 0 : e.min + t,
    max: n === void 0 ? void 0 : e.max + n - (e.max - e.min),
  };
}
function qo(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: Ko(e.x, n, i), y: Ko(e.y, t, r) };
}
function Jo(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (
    t.max - t.min < e.max - e.min && ([n, r] = [r, n]),
    { min: n, max: r }
  );
}
function Yo(e, t) {
  return { x: Jo(e.x, t.x), y: Jo(e.y, t.y) };
}
function Xo(e, t) {
  let n = 0.5,
    r = q(e),
    i = q(t);
  return (
    i > r
      ? (n = D(t.min, t.max - r, e.min))
      : r > i && (n = D(e.min, e.max - i, t.min)),
    F(0, 1, n)
  );
}
function Zo(e, t) {
  let n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
var Qo = 0.35;
function $o(e = Qo) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = Qo),
    { x: es(e, `left`, `right`), y: es(e, `top`, `bottom`) }
  );
}
function es(e, t, n) {
  return { min: ts(e, t), max: ts(e, n) };
}
function ts(e, t) {
  return typeof e == `number` ? e : e[t] || 0;
}
var ns = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  rs = () => ({ x: ns(), y: ns() }),
  is = () => ({ min: 0, max: 0 }),
  J = () => ({ x: is(), y: is() });
function Y(e) {
  return [e(`x`), e(`y`)];
}
function as({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function os({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function ss(e, t) {
  if (!t) return e;
  let n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function cs(e) {
  return e === void 0 || e === 1;
}
function ls({ scale: e, scaleX: t, scaleY: n }) {
  return !cs(e) || !cs(t) || !cs(n);
}
function us(e) {
  return (
    ls(e) ||
    ds(e) ||
    e.z ||
    e.rotate ||
    e.rotateX ||
    e.rotateY ||
    e.skewX ||
    e.skewY
  );
}
function ds(e) {
  return fs(e.x) || fs(e.y);
}
function fs(e) {
  return e && e !== `0%`;
}
function ps(e, t, n) {
  return n + t * (e - n);
}
function ms(e, t, n, r, i) {
  return (i !== void 0 && (e = ps(e, i, r)), ps(e, n, r) + t);
}
function hs(e, t = 0, n = 1, r, i) {
  ((e.min = ms(e.min, t, n, r, i)), (e.max = ms(e.max, t, n, r, i)));
}
function gs(e, { x: t, y: n }) {
  (hs(e.x, t.translate, t.scale, t.originPoint),
    hs(e.y, n.translate, n.scale, n.originPoint));
}
var _s = 0.999999999999,
  vs = 1.0000000000001;
function ys(e, t, n, r = !1) {
  let i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let a, o;
  for (let s = 0; s < i; s++) {
    ((a = n[s]), (o = a.projectionDelta));
    let { visualElement: i } = a.options;
    (i && i.props.style && i.props.style.display === `contents`) ||
      (r &&
        a.options.layoutScroll &&
        a.scroll &&
        a !== a.root &&
        Ss(e, { x: -a.scroll.offset.x, y: -a.scroll.offset.y }),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), gs(e, o)),
      r && us(a.latestValues) && Ss(e, a.latestValues));
  }
  (t.x < vs && t.x > _s && (t.x = 1), t.y < vs && t.y > _s && (t.y = 1));
}
function bs(e, t) {
  ((e.min += t), (e.max += t));
}
function xs(e, t, n, r, i = 0.5) {
  hs(e, t, n, W(e.min, e.max, i), r);
}
function Ss(e, t) {
  (xs(e.x, t.x, t.scaleX, t.scale, t.originX),
    xs(e.y, t.y, t.scaleY, t.scale, t.originY));
}
function Cs(e, t) {
  return as(ss(e.getBoundingClientRect(), t));
}
function ws(e, t, n) {
  let r = Cs(e, n),
    { scroll: i } = t;
  return (i && (bs(r.x, i.offset.x), bs(r.y, i.offset.y)), r);
}
var Ts = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  Es = new WeakMap(),
  Ds = class {
    constructor(e) {
      ((this.openDragLock = null),
        (this.isDragging = !1),
        (this.currentDirection = null),
        (this.originPoint = { x: 0, y: 0 }),
        (this.constraints = !1),
        (this.hasMutatedConstraints = !1),
        (this.elastic = J()),
        (this.visualElement = e));
    }
    start(e, { snapToCursor: t = !1 } = {}) {
      let { presenceContext: n } = this.visualElement;
      if (n && n.isPresent === !1) return;
      let r = (e) => {
          let { dragSnapToOrigin: n } = this.getProps();
          (n ? this.pauseAnimation() : this.stopAnimation(),
            t && this.snapToCursor(So(e).point));
        },
        i = (e, t) => {
          let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
          if (
            n &&
            !r &&
            (this.openDragLock && this.openDragLock(),
            (this.openDragLock = er(n)),
            !this.openDragLock)
          )
            return;
          ((this.isDragging = !0),
            (this.currentDirection = null),
            this.resolveConstraints(),
            this.visualElement.projection &&
              ((this.visualElement.projection.isAnimationBlocked = !0),
              (this.visualElement.projection.target = void 0)),
            Y((e) => {
              let t = this.getAxisMotionValue(e).get() || 0;
              if (L.test(t)) {
                let { projection: n } = this.visualElement;
                if (n && n.layout) {
                  let r = n.layout.layoutBox[e];
                  r && (t = q(r) * (parseFloat(t) / 100));
                }
              }
              this.originPoint[e] = t;
            }),
            i && A.postRender(() => i(e, t)),
            gr(this.visualElement, `transform`));
          let { animationState: a } = this.visualElement;
          a && a.setActive(`whileDrag`, !0);
        },
        a = (e, t) => {
          let {
            dragPropagation: n,
            dragDirectionLock: r,
            onDirectionLock: i,
            onDrag: a,
          } = this.getProps();
          if (!n && !this.openDragLock) return;
          let { offset: o } = t;
          r && this.currentDirection === null
            ? ((this.currentDirection = ks(o)),
              this.currentDirection !== null && i && i(this.currentDirection))
            : (this.updateAxis(`x`, t.point, o),
              this.updateAxis(`y`, t.point, o),
              this.visualElement.render(),
              a && a(e, t));
        },
        o = (e, t) => this.stop(e, t),
        s = () =>
          Y(
            (e) =>
              this.getAnimationState(e) === `paused` &&
              this.getAxisMotionValue(e).animation?.play(),
          ),
        { dragSnapToOrigin: c } = this.getProps();
      this.panSession = new Do(
        e,
        {
          onSessionStart: r,
          onStart: i,
          onMove: a,
          onSessionEnd: o,
          resumeAnimation: s,
        },
        {
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin: c,
          contextWindow: Ts(this.visualElement),
        },
      );
    }
    stop(e, t) {
      let n = this.isDragging;
      if ((this.cancel(), !n)) return;
      let { velocity: r } = t;
      this.startAnimation(r);
      let { onDragEnd: i } = this.getProps();
      i && A.postRender(() => i(e, t));
    }
    cancel() {
      this.isDragging = !1;
      let { projection: e, animationState: t } = this.visualElement;
      (e && (e.isAnimationBlocked = !1),
        this.panSession && this.panSession.end(),
        (this.panSession = void 0));
      let { dragPropagation: n } = this.getProps();
      (!n &&
        this.openDragLock &&
        (this.openDragLock(), (this.openDragLock = null)),
        t && t.setActive(`whileDrag`, !1));
    }
    updateAxis(e, t, n) {
      let { drag: r } = this.getProps();
      if (!n || !Os(e, r, this.currentDirection)) return;
      let i = this.getAxisMotionValue(e),
        a = this.originPoint[e] + n[e];
      (this.constraints &&
        this.constraints[e] &&
        (a = Go(a, this.constraints[e], this.elastic[e])),
        i.set(a));
    }
    resolveConstraints() {
      let { dragConstraints: e, dragElastic: t } = this.getProps(),
        n =
          this.visualElement.projection && !this.visualElement.projection.layout
            ? this.visualElement.projection.measure(!1)
            : this.visualElement.projection?.layout,
        r = this.constraints;
      (e && Qe(e)
        ? (this.constraints ||= this.resolveRefConstraints())
        : (this.constraints = e && n ? qo(n.layoutBox, e) : !1),
        (this.elastic = $o(t)),
        r !== this.constraints &&
          n &&
          this.constraints &&
          !this.hasMutatedConstraints &&
          Y((e) => {
            this.constraints !== !1 &&
              this.getAxisMotionValue(e) &&
              (this.constraints[e] = Zo(n.layoutBox[e], this.constraints[e]));
          }));
    }
    resolveRefConstraints() {
      let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
      if (!e || !Qe(e)) return !1;
      let n = e.current;
      be(
        n !== null,
        "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
      );
      let { projection: r } = this.visualElement;
      if (!r || !r.layout) return !1;
      let i = ws(n, r.root, this.visualElement.getTransformPagePoint()),
        a = Yo(r.layout.layoutBox, i);
      if (t) {
        let e = t(os(a));
        ((this.hasMutatedConstraints = !!e), e && (a = as(e)));
      }
      return a;
    }
    startAnimation(e) {
      let {
          drag: t,
          dragMomentum: n,
          dragElastic: r,
          dragTransition: i,
          dragSnapToOrigin: a,
          onDragTransitionEnd: o,
        } = this.getProps(),
        s = this.constraints || {},
        c = Y((o) => {
          if (!Os(o, t, this.currentDirection)) return;
          let c = (s && s[o]) || {};
          a && (c = { min: 0, max: 0 });
          let l = r ? 200 : 1e6,
            u = r ? 40 : 1e7,
            d = {
              type: `inertia`,
              velocity: n ? e[o] : 0,
              bounceStiffness: l,
              bounceDamping: u,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...i,
              ...c,
            };
          return this.startAxisValueAnimation(o, d);
        });
      return Promise.all(c).then(o);
    }
    startAxisValueAnimation(e, t) {
      let n = this.getAxisMotionValue(e);
      return (
        gr(this.visualElement, e),
        n.start(to(e, n, 0, t, this.visualElement, !1))
      );
    }
    stopAnimation() {
      Y((e) => this.getAxisMotionValue(e).stop());
    }
    pauseAnimation() {
      Y((e) => this.getAxisMotionValue(e).animation?.pause());
    }
    getAnimationState(e) {
      return this.getAxisMotionValue(e).animation?.state;
    }
    getAxisMotionValue(e) {
      let t = `_drag${e.toUpperCase()}`,
        n = this.visualElement.getProps();
      return (
        n[t] ||
        this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0)
      );
    }
    snapToCursor(e) {
      Y((t) => {
        let { drag: n } = this.getProps();
        if (!Os(t, n, this.currentDirection)) return;
        let { projection: r } = this.visualElement,
          i = this.getAxisMotionValue(t);
        if (r && r.layout) {
          let { min: n, max: a } = r.layout.layoutBox[t];
          i.set(e[t] - W(n, a, 0.5));
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      let { drag: e, dragConstraints: t } = this.getProps(),
        { projection: n } = this.visualElement;
      if (!Qe(t) || !n || !this.constraints) return;
      this.stopAnimation();
      let r = { x: 0, y: 0 };
      Y((e) => {
        let t = this.getAxisMotionValue(e);
        if (t && this.constraints !== !1) {
          let n = t.get();
          r[e] = Xo({ min: n, max: n }, this.constraints[e]);
        }
      });
      let { transformTemplate: i } = this.visualElement.getProps();
      ((this.visualElement.current.style.transform = i ? i({}, ``) : `none`),
        n.root && n.root.updateScroll(),
        n.updateLayout(),
        this.resolveConstraints(),
        Y((t) => {
          if (!Os(t, e, null)) return;
          let n = this.getAxisMotionValue(t),
            { min: i, max: a } = this.constraints[t];
          n.set(W(i, a, r[t]));
        }));
    }
    addListeners() {
      if (!this.visualElement.current) return;
      Es.set(this.visualElement, this);
      let e = this.visualElement.current,
        t = wo(e, `pointerdown`, (e) => {
          let { drag: t, dragListener: n = !0 } = this.getProps();
          t && n && this.start(e);
        }),
        n = () => {
          let { dragConstraints: e } = this.getProps();
          Qe(e) &&
            e.current &&
            (this.constraints = this.resolveRefConstraints());
        },
        { projection: r } = this.visualElement,
        i = r.addEventListener(`measure`, n);
      (r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()),
        A.read(n));
      let a = xo(window, `resize`, () => this.scalePositionWithinConstraints()),
        o = r.addEventListener(
          `didUpdate`,
          ({ delta: e, hasLayoutChanged: t }) => {
            this.isDragging &&
              t &&
              (Y((t) => {
                let n = this.getAxisMotionValue(t);
                n &&
                  ((this.originPoint[t] += e[t].translate),
                  n.set(n.get() + e[t].translate));
              }),
              this.visualElement.render());
          },
        );
      return () => {
        (a(), t(), i(), o && o());
      };
    }
    getProps() {
      let e = this.visualElement.getProps(),
        {
          drag: t = !1,
          dragDirectionLock: n = !1,
          dragPropagation: r = !1,
          dragConstraints: i = !1,
          dragElastic: a = Qo,
          dragMomentum: o = !0,
        } = e;
      return {
        ...e,
        drag: t,
        dragDirectionLock: n,
        dragPropagation: r,
        dragConstraints: i,
        dragElastic: a,
        dragMomentum: o,
      };
    }
  };
function Os(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function ks(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = `y`) : Math.abs(e.x) > t && (n = `x`), n);
}
var As = class extends K {
    constructor(e) {
      (super(e),
        (this.removeGroupControls = E),
        (this.removeListeners = E),
        (this.controls = new Ds(e)));
    }
    mount() {
      let { dragControls: e } = this.node.getProps();
      (e && (this.removeGroupControls = e.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || E));
    }
    unmount() {
      (this.removeGroupControls(), this.removeListeners());
    }
  },
  js = (e) => (t, n) => {
    e && A.postRender(() => e(t, n));
  },
  Ms = class extends K {
    constructor() {
      (super(...arguments), (this.removePointerDownListener = E));
    }
    onPointerDown(e) {
      this.session = new Do(e, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: Ts(this.node),
      });
    }
    createPanHandlers() {
      let {
        onPanSessionStart: e,
        onPanStart: t,
        onPan: n,
        onPanEnd: r,
      } = this.node.getProps();
      return {
        onSessionStart: js(e),
        onStart: js(t),
        onMove: n,
        onEnd: (e, t) => {
          (delete this.session, r && A.postRender(() => r(e, t)));
        },
      };
    }
    mount() {
      this.removePointerDownListener = wo(
        this.node.current,
        `pointerdown`,
        (e) => this.onPointerDown(e),
      );
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      (this.removePointerDownListener(), this.session && this.session.end());
    }
  },
  Ns = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function Ps(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
var Fs = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == `string`) {
        if (R.test(e)) e = parseFloat(e);
        else return e;
      }
      return `${Ps(e, t.target.x)}% ${Ps(e, t.target.y)}%`;
    },
  },
  Is = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      let r = e,
        i = U.parse(e);
      if (i.length > 5) return r;
      let a = U.createTransformer(e),
        o = typeof i[0] == `number` ? 0 : 1,
        s = n.x.scale * t.x,
        c = n.y.scale * t.y;
      ((i[0 + o] /= s), (i[1 + o] /= c));
      let l = W(s, c, 0.5);
      return (
        typeof i[2 + o] == `number` && (i[2 + o] /= l),
        typeof i[3 + o] == `number` && (i[3 + o] /= l),
        a(i)
      );
    },
  },
  Ls = class extends T.Component {
    componentDidMount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
          layoutId: r,
        } = this.props,
        { projection: i } = e;
      (an(zs),
        i &&
          (t.group && t.group.add(i),
          n && n.register && r && n.register(i),
          i.root.didUpdate(),
          i.addEventListener(`animationComplete`, () => {
            this.safeToRemove();
          }),
          i.setOptions({
            ...i.options,
            onExitComplete: () => this.safeToRemove(),
          })),
        (Ns.hasEverUpdated = !0));
    }
    getSnapshotBeforeUpdate(e) {
      let {
          layoutDependency: t,
          visualElement: n,
          drag: r,
          isPresent: i,
        } = this.props,
        a = n.projection;
      return (
        a &&
          ((a.isPresent = i),
          r || e.layoutDependency !== t || t === void 0
            ? a.willUpdate()
            : this.safeToRemove(),
          e.isPresent !== i &&
            (i
              ? a.promote()
              : a.relegate() ||
                A.postRender(() => {
                  let e = a.getStack();
                  (e && e.members.length) || this.safeToRemove();
                }))),
        null
      );
    }
    componentDidUpdate() {
      let { projection: e } = this.props.visualElement;
      e &&
        (e.root.didUpdate(),
        nt.postRender(() => {
          !e.currentAnimation && e.isLead() && this.safeToRemove();
        }));
    }
    componentWillUnmount() {
      let {
          visualElement: e,
          layoutGroup: t,
          switchLayoutGroup: n,
        } = this.props,
        { projection: r } = e;
      r &&
        (r.scheduleCheckAfterUnmount(),
        t && t.group && t.group.remove(r),
        n && n.deregister && n.deregister(r));
    }
    safeToRemove() {
      let { safeToRemove: e } = this.props;
      e && e();
    }
    render() {
      return null;
    }
  };
function Rs(e) {
  let [t, n] = pe(),
    r = (0, T.useContext)(ae);
  return (0, w.jsx)(Ls, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: (0, T.useContext)(it),
    isPresent: t,
    safeToRemove: n,
  });
}
var zs = {
  borderRadius: {
    ...Fs,
    applyTo: [
      `borderTopLeftRadius`,
      `borderTopRightRadius`,
      `borderBottomLeftRadius`,
      `borderBottomRightRadius`,
    ],
  },
  borderTopLeftRadius: Fs,
  borderTopRightRadius: Fs,
  borderBottomLeftRadius: Fs,
  borderBottomRightRadius: Fs,
  boxShadow: Is,
};
function Bs(e, t, n) {
  let r = N(e) ? e : fr(e);
  return (r.start(to(``, r, t, n)), r.animation);
}
function Vs(e) {
  return e instanceof SVGElement && e.tagName !== `svg`;
}
var Hs = (e, t) => e.depth - t.depth,
  Us = class {
    constructor() {
      ((this.children = []), (this.isDirty = !1));
    }
    add(e) {
      (ir(this.children, e), (this.isDirty = !0));
    }
    remove(e) {
      (ar(this.children, e), (this.isDirty = !0));
    }
    forEach(e) {
      (this.isDirty && this.children.sort(Hs),
        (this.isDirty = !1),
        this.children.forEach(e));
    }
  };
function Ws(e, t) {
  let n = B.now(),
    r = ({ timestamp: i }) => {
      let a = i - n;
      a >= t && (j(r), e(a - t));
    };
  return (A.read(r, !0), () => j(r));
}
var Gs = [`TopLeft`, `TopRight`, `BottomLeft`, `BottomRight`],
  Ks = Gs.length,
  qs = (e) => (typeof e == `string` ? parseFloat(e) : e),
  Js = (e) => typeof e == `number` || R.test(e);
function Ys(e, t, n, r, i, a) {
  i
    ? ((e.opacity = W(0, n.opacity === void 0 ? 1 : n.opacity, Zs(r))),
      (e.opacityExit = W(t.opacity === void 0 ? 1 : t.opacity, 0, Qs(r))))
    : a &&
      (e.opacity = W(
        t.opacity === void 0 ? 1 : t.opacity,
        n.opacity === void 0 ? 1 : n.opacity,
        r,
      ));
  for (let i = 0; i < Ks; i++) {
    let a = `border${Gs[i]}Radius`,
      o = Xs(t, a),
      s = Xs(n, a);
    (o !== void 0 || s !== void 0) &&
      ((o ||= 0),
      (s ||= 0),
      o === 0 || s === 0 || Js(o) === Js(s)
        ? ((e[a] = Math.max(W(qs(o), qs(s), r), 0)),
          (L.test(s) || L.test(o)) && (e[a] += `%`))
        : (e[a] = s));
  }
  (t.rotate || n.rotate) && (e.rotate = W(t.rotate || 0, n.rotate || 0, r));
}
function Xs(e, t) {
  return e[t] === void 0 ? e.borderRadius : e[t];
}
var Zs = $s(0, 0.5, jr),
  Qs = $s(0.5, 0.95, E);
function $s(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(D(e, t, r)));
}
function ec(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function X(e, t) {
  (ec(e.x, t.x), ec(e.y, t.y));
}
function tc(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
function nc(e, t, n, r, i) {
  return (
    (e -= t),
    (e = ps(e, 1 / n, r)),
    i !== void 0 && (e = ps(e, 1 / i, r)),
    e
  );
}
function rc(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (
    (L.test(t) && ((t = parseFloat(t)), (t = W(o.min, o.max, t / 100) - o.min)),
    typeof t != `number`)
  )
    return;
  let s = W(a.min, a.max, r);
  (e === a && (s -= t),
    (e.min = nc(e.min, t, n, s, i)),
    (e.max = nc(e.max, t, n, s, i)));
}
function ic(e, t, [n, r, i], a, o) {
  rc(e, t[n], t[r], t[i], t.scale, a, o);
}
var ac = [`x`, `scaleX`, `originX`],
  oc = [`y`, `scaleY`, `originY`];
function sc(e, t, n, r) {
  (ic(e.x, t, ac, n ? n.x : void 0, r ? r.x : void 0),
    ic(e.y, t, oc, n ? n.y : void 0, r ? r.y : void 0));
}
function cc(e) {
  return e.translate === 0 && e.scale === 1;
}
function lc(e) {
  return cc(e.x) && cc(e.y);
}
function uc(e, t) {
  return e.min === t.min && e.max === t.max;
}
function dc(e, t) {
  return uc(e.x, t.x) && uc(e.y, t.y);
}
function fc(e, t) {
  return (
    Math.round(e.min) === Math.round(t.min) &&
    Math.round(e.max) === Math.round(t.max)
  );
}
function pc(e, t) {
  return fc(e.x, t.x) && fc(e.y, t.y);
}
function mc(e) {
  return q(e.x) / q(e.y);
}
function hc(e, t) {
  return (
    e.translate === t.translate &&
    e.scale === t.scale &&
    e.originPoint === t.originPoint
  );
}
var gc = class {
  constructor() {
    this.members = [];
  }
  add(e) {
    (ir(this.members, e), e.scheduleRender());
  }
  remove(e) {
    if (
      (ar(this.members, e),
      e === this.prevLead && (this.prevLead = void 0),
      e === this.lead)
    ) {
      let e = this.members[this.members.length - 1];
      e && this.promote(e);
    }
  }
  relegate(e) {
    let t = this.members.findIndex((t) => e === t);
    if (t === 0) return !1;
    let n;
    for (let e = t; e >= 0; e--) {
      let t = this.members[e];
      if (t.isPresent !== !1) {
        n = t;
        break;
      }
    }
    return n ? (this.promote(n), !0) : !1;
  }
  promote(e, t) {
    let n = this.lead;
    if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
      (n.instance && n.scheduleRender(),
        e.scheduleRender(),
        (e.resumeFrom = n),
        t && (e.resumeFrom.preserveOpacity = !0),
        n.snapshot &&
          ((e.snapshot = n.snapshot),
          (e.snapshot.latestValues = n.animationValues || n.latestValues)),
        e.root && e.root.isUpdating && (e.isLayoutDirty = !0));
      let { crossfade: r } = e.options;
      r === !1 && n.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      let { options: t, resumingFrom: n } = e;
      (t.onExitComplete && t.onExitComplete(),
        n && n.options.onExitComplete && n.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((e) => {
      e.instance && e.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
};
function _c(e, t, n) {
  let r = ``,
    i = e.x.translate / t.x,
    a = e.y.translate / t.y,
    o = n?.z || 0;
  if (
    ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    let {
      transformPerspective: e,
      rotate: t,
      rotateX: i,
      rotateY: a,
      skewX: o,
      skewY: s,
    } = n;
    (e && (r = `perspective(${e}px) ${r}`),
      t && (r += `rotate(${t}deg) `),
      i && (r += `rotateX(${i}deg) `),
      a && (r += `rotateY(${a}deg) `),
      o && (r += `skewX(${o}deg) `),
      s && (r += `skewY(${s}deg) `));
  }
  let s = e.x.scale * t.x,
    c = e.y.scale * t.y;
  return ((s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || `none`);
}
var vc = {
    type: `projectionFrame`,
    totalNodes: 0,
    resolvedTargetDeltas: 0,
    recalculatedProjection: 0,
  },
  yc = typeof window < `u` && window.MotionDebug !== void 0,
  bc = [``, `X`, `Y`, `Z`],
  xc = { visibility: `hidden` },
  Sc = 1e3,
  Cc = 0;
function wc(e, t, n, r) {
  let { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Tc(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  let { visualElement: t } = e.options;
  if (!t) return;
  let n = _r(t);
  if (window.MotionHasOptimisedAnimation(n, `transform`)) {
    let { layout: t, layoutId: r } = e.options;
    window.MotionCancelOptimisedAnimation(n, `transform`, A, !(t || r));
  }
  let { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Tc(r);
}
function Ec({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(e = {}, n = t?.()) {
      ((this.id = Cc++),
        (this.animationId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            yc &&
              (vc.totalNodes =
                vc.resolvedTargetDeltas =
                vc.recalculatedProjection =
                  0),
            this.nodes.forEach(kc),
            this.nodes.forEach(Ic),
            this.nodes.forEach(Lc),
            this.nodes.forEach(Ac),
            yc && window.MotionDebug.record(vc));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = e),
        (this.root = n ? n.root || n : this),
        (this.path = n ? [...n.path, n] : []),
        (this.parent = n),
        (this.depth = n ? n.depth + 1 : 0));
      for (let e = 0; e < this.path.length; e++)
        this.path[e].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Us());
    }
    addEventListener(e, t) {
      return (
        this.eventHandlers.has(e) || this.eventHandlers.set(e, new or()),
        this.eventHandlers.get(e).add(t)
      );
    }
    notifyListeners(e, ...t) {
      let n = this.eventHandlers.get(e);
      n && n.notify(...t);
    }
    hasListeners(e) {
      return this.eventHandlers.has(e);
    }
    mount(t, n = this.root.hasTreeAnimated) {
      if (this.instance) return;
      ((this.isSVG = Vs(t)), (this.instance = t));
      let { layoutId: r, layout: i, visualElement: a } = this.options;
      if (
        (a && !a.current && a.mount(t),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        n && (i || r) && (this.isLayoutDirty = !0),
        e)
      ) {
        let n,
          r = () => (this.root.updateBlockedByResize = !1);
        e(t, () => {
          ((this.root.updateBlockedByResize = !0),
            n && n(),
            (n = Ws(r, 250)),
            Ns.hasAnimatedSinceResize &&
              ((Ns.hasAnimatedSinceResize = !1), this.nodes.forEach(Fc)));
        });
      }
      (r && this.root.registerSharedNode(r, this),
        this.options.animate !== !1 &&
          a &&
          (r || i) &&
          this.addEventListener(
            `didUpdate`,
            ({
              delta: e,
              hasLayoutChanged: t,
              hasRelativeTargetChanged: n,
              layout: r,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              let i = this.options.transition || a.getDefaultTransition() || Wc,
                { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } =
                  a.getProps(),
                c = !this.targetLayout || !pc(this.targetLayout, r) || n,
                l = !t && n;
              if (
                this.options.layoutRoot ||
                (this.resumeFrom && this.resumeFrom.instance) ||
                l ||
                (t && (c || !this.currentAnimation))
              ) {
                (this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0)),
                  this.setAnimationOrigin(e, l));
                let t = { ...Tn(i, `layout`), onPlay: o, onComplete: s };
                ((a.shouldReduceMotion || this.options.layoutRoot) &&
                  ((t.delay = 0), (t.type = !1)),
                  this.startAnimation(t));
              } else
                (t || Fc(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = r;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      let e = this.getStack();
      (e && e.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        j(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(Rc),
        this.animationId++);
    }
    getTransformTemplate() {
      let { visualElement: e } = this.options;
      return e && e.getProps().transformTemplate;
    }
    willUpdate(e = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Tc(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let e = 0; e < this.path.length; e++) {
        let t = this.path[e];
        ((t.shouldResetTransform = !0),
          t.updateScroll(`snapshot`),
          t.options.layoutRoot && t.willUpdate(!1));
      }
      let { layoutId: t, layout: n } = this.options;
      if (t === void 0 && !n) return;
      let r = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = r
        ? r(this.latestValues, ``)
        : void 0),
        this.updateSnapshot(),
        e && this.notifyListeners(`willUpdate`));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(),
          this.clearAllSnapshots(),
          this.nodes.forEach(Mc));
        return;
      }
      (this.isUpdating || this.nodes.forEach(Nc),
        (this.isUpdating = !1),
        this.nodes.forEach(Pc),
        this.nodes.forEach(Dc),
        this.nodes.forEach(Oc),
        this.clearAllSnapshots());
      let e = B.now();
      ((M.delta = F(0, 1e3 / 60, e - M.timestamp)),
        (M.timestamp = e),
        (M.isProcessing = !0),
        De.update.process(M),
        De.preRender.process(M),
        De.render.process(M),
        (M.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), nt.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(jc), this.sharedNodes.forEach(zc));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        A.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      A.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      !this.snapshot && this.instance && (this.snapshot = this.measure());
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
      let e = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected = J()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners(`measure`, this.layout.layoutBox));
      let { visualElement: t } = this.options;
      t &&
        t.notify(
          `LayoutMeasure`,
          this.layout.layoutBox,
          e ? e.layoutBox : void 0,
        );
    }
    updateScroll(e = `measure`) {
      let t = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === e &&
          (t = !1),
        t)
      ) {
        let t = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: e,
          isRoot: t,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : t,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      let e =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        t = this.projectionDelta && !lc(this.projectionDelta),
        n = this.getTransformTemplate(),
        r = n ? n(this.latestValues, ``) : void 0,
        a = r !== this.prevTransformTemplateValue;
      e &&
        (t || us(this.latestValues) || a) &&
        (i(this.instance, r),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(e = !0) {
      let t = this.measurePageBox(),
        n = this.removeElementScroll(t);
      return (
        e && (n = this.removeTransform(n)),
        Jc(n),
        {
          animationId: this.root.animationId,
          measuredBox: t,
          layoutBox: n,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      let { visualElement: e } = this.options;
      if (!e) return J();
      let t = e.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Xc))) {
        let { scroll: e } = this.root;
        e && (bs(t.x, e.offset.x), bs(t.y, e.offset.y));
      }
      return t;
    }
    removeElementScroll(e) {
      let t = J();
      if ((X(t, e), this.scroll?.wasRoot)) return t;
      for (let n = 0; n < this.path.length; n++) {
        let r = this.path[n],
          { scroll: i, options: a } = r;
        r !== this.root &&
          i &&
          a.layoutScroll &&
          (i.wasRoot && X(t, e), bs(t.x, i.offset.x), bs(t.y, i.offset.y));
      }
      return t;
    }
    applyTransform(e, t = !1) {
      let n = J();
      X(n, e);
      for (let e = 0; e < this.path.length; e++) {
        let r = this.path[e];
        (!t &&
          r.options.layoutScroll &&
          r.scroll &&
          r !== r.root &&
          Ss(n, { x: -r.scroll.offset.x, y: -r.scroll.offset.y }),
          us(r.latestValues) && Ss(n, r.latestValues));
      }
      return (us(this.latestValues) && Ss(n, this.latestValues), n);
    }
    removeTransform(e) {
      let t = J();
      X(t, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!n.instance || !us(n.latestValues)) continue;
        ls(n.latestValues) && n.updateSnapshot();
        let r = J();
        (X(r, n.measurePageBox()),
          sc(t, n.latestValues, n.snapshot ? n.snapshot.layoutBox : void 0, r));
      }
      return (us(this.latestValues) && sc(t, this.latestValues), t);
    }
    setTargetDelta(e) {
      ((this.targetDelta = e),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(e) {
      this.options = {
        ...this.options,
        ...e,
        crossfade: e.crossfade === void 0 || e.crossfade,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== M.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(e = !1) {
      let t = this.getLead();
      ((this.isProjectionDirty ||= t.isProjectionDirty),
        (this.isTransformDirty ||= t.isTransformDirty),
        (this.isSharedProjectionDirty ||= t.isSharedProjectionDirty));
      let n = !!this.resumingFrom || this !== t;
      if (!(
        e ||
        (n && this.isSharedProjectionDirty) ||
        this.isProjectionDirty ||
        this.parent?.isProjectionDirty ||
        this.attemptToResolveRelativeTarget ||
        this.root.updateBlockedByResize
      ))
        return;
      let { layout: r, layoutId: i } = this.options;
      if (this.layout && (r || i)) {
        if (
          ((this.resolvedRelativeTargetAt = M.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          let e = this.getClosestProjectingParent();
          e && e.layout && this.animationProgress !== 1
            ? ((this.relativeParent = e),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = J()),
              (this.relativeTargetOrigin = J()),
              Wo(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                e.layout.layoutBox,
              ),
              X(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (this.relativeTarget || this.targetDelta) {
          if (
            (this.target ||
              ((this.target = J()), (this.targetWithTransforms = J())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                Ho(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target,
                ))
              : this.targetDelta
                ? (this.resumingFrom
                    ? (this.target = this.applyTransform(this.layout.layoutBox))
                    : X(this.target, this.layout.layoutBox),
                  gs(this.target, this.targetDelta))
                : X(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget)
          ) {
            this.attemptToResolveRelativeTarget = !1;
            let e = this.getClosestProjectingParent();
            e &&
            !!e.resumingFrom == !!this.resumingFrom &&
            !e.options.layoutScroll &&
            e.target &&
            this.animationProgress !== 1
              ? ((this.relativeParent = e),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = J()),
                (this.relativeTargetOrigin = J()),
                Wo(this.relativeTargetOrigin, this.target, e.target),
                X(this.relativeTarget, this.relativeTargetOrigin))
              : (this.relativeParent = this.relativeTarget = void 0);
          }
          yc && vc.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(
        !this.parent ||
        ls(this.parent.latestValues) ||
        ds(this.parent.latestValues)
      ))
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      let e = this.getLead(),
        t = !!this.resumingFrom || this !== e,
        n = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
        t &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (n = !1),
        this.resolvedRelativeTargetAt === M.timestamp && (n = !1),
        n)
      )
        return;
      let { layout: r, layoutId: i } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(r || i))
      )
        return;
      X(this.layoutCorrected, this.layout.layoutBox);
      let a = this.treeScale.x,
        o = this.treeScale.y;
      (ys(this.layoutCorrected, this.treeScale, this.path, t),
        e.layout &&
          !e.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((e.target = e.layout.layoutBox), (e.targetWithTransforms = J())));
      let { target: s } = e;
      s
        ? (!this.projectionDelta || !this.prevProjectionDelta
            ? this.createProjectionDeltas()
            : (tc(this.prevProjectionDelta.x, this.projectionDelta.x),
              tc(this.prevProjectionDelta.y, this.projectionDelta.y)),
          Bo(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
          (this.treeScale.x === a &&
            this.treeScale.y === o &&
            hc(this.projectionDelta.x, this.prevProjectionDelta.x) &&
            hc(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
            ((this.hasProjected = !0),
            this.scheduleRender(),
            this.notifyListeners(`projectionUpdate`, s)),
          yc && vc.recalculatedProjection++)
        : this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(e = !0) {
      var t;
      if (((t = this.options.visualElement) == null || t.scheduleRender(), e)) {
        let e = this.getStack();
        e && e.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = rs()),
        (this.projectionDelta = rs()),
        (this.projectionDeltaWithTransform = rs()));
    }
    setAnimationOrigin(e, t = !1) {
      let n = this.snapshot,
        r = n ? n.latestValues : {},
        i = { ...this.latestValues },
        a = rs();
      ((this.relativeParent && this.relativeParent.options.layoutRoot) ||
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !t));
      let o = J(),
        s =
          (n ? n.source : void 0) !==
          (this.layout ? this.layout.source : void 0),
        c = this.getStack(),
        l = !c || c.members.length <= 1,
        u = !(!s || l || this.options.crossfade !== !0 || this.path.some(Uc));
      this.animationProgress = 0;
      let d;
      ((this.mixTargetDelta = (t) => {
        let n = t / 1e3;
        (Bc(a.x, e.x, n),
          Bc(a.y, e.y, n),
          this.setTargetDelta(a),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Wo(o, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            Hc(this.relativeTarget, this.relativeTargetOrigin, o, n),
            d && dc(this.relativeTarget, d) && (this.isProjectionDirty = !1),
            (d ||= J()),
            X(d, this.relativeTarget)),
          s &&
            ((this.animationValues = i), Ys(i, r, this.latestValues, n, u, l)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = n));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(e) {
      (this.notifyListeners(`animationStart`),
        this.currentAnimation && this.currentAnimation.stop(),
        this.resumingFrom &&
          this.resumingFrom.currentAnimation &&
          this.resumingFrom.currentAnimation.stop(),
        (this.pendingAnimation &&= (j(this.pendingAnimation), void 0)),
        (this.pendingAnimation = A.update(() => {
          ((Ns.hasAnimatedSinceResize = !0),
            (this.currentAnimation = Bs(0, Sc, {
              ...e,
              onUpdate: (t) => {
                (this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t));
              },
              onComplete: () => {
                (e.onComplete && e.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      let e = this.getStack();
      (e && e.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners(`animationComplete`));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(Sc),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      let e = this.getLead(),
        { targetWithTransforms: t, target: n, layout: r, latestValues: i } = e;
      if (t && n && r) {
        if (
          this !== e &&
          this.layout &&
          r &&
          Yc(this.options.animationType, this.layout.layoutBox, r.layoutBox)
        ) {
          n = this.target || J();
          let t = q(this.layout.layoutBox.x);
          ((n.x.min = e.target.x.min), (n.x.max = n.x.min + t));
          let r = q(this.layout.layoutBox.y);
          ((n.y.min = e.target.y.min), (n.y.max = n.y.min + r));
        }
        (X(t, n),
          Ss(t, i),
          Bo(this.projectionDeltaWithTransform, this.layoutCorrected, t, i));
      }
    }
    registerSharedNode(e, t) {
      (this.sharedNodes.has(e) || this.sharedNodes.set(e, new gc()),
        this.sharedNodes.get(e).add(t));
      let n = t.options.initialPromotionConfig;
      t.promote({
        transition: n ? n.transition : void 0,
        preserveFollowOpacity:
          n && n.shouldPreserveFollowOpacity
            ? n.shouldPreserveFollowOpacity(t)
            : void 0,
      });
    }
    isLead() {
      let e = this.getStack();
      return !e || e.lead === this;
    }
    getLead() {
      let { layoutId: e } = this.options;
      return (e && this.getStack()?.lead) || this;
    }
    getPrevLead() {
      let { layoutId: e } = this.options;
      return e ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      let { layoutId: e } = this.options;
      if (e) return this.root.sharedNodes.get(e);
    }
    promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
      let r = this.getStack();
      (r && r.promote(this, n),
        e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        t && this.setOptions({ transition: t }));
    }
    relegate() {
      let e = this.getStack();
      return e ? e.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      let { visualElement: e } = this.options;
      if (!e) return;
      let t = !1,
        { latestValues: n } = e;
      if (
        ((n.z ||
          n.rotate ||
          n.rotateX ||
          n.rotateY ||
          n.rotateZ ||
          n.skewX ||
          n.skewY) &&
          (t = !0),
        !t)
      )
        return;
      let r = {};
      n.z && wc(`z`, e, r, this.animationValues);
      for (let t = 0; t < bc.length; t++)
        (wc(`rotate${bc[t]}`, e, r, this.animationValues),
          wc(`skew${bc[t]}`, e, r, this.animationValues));
      e.render();
      for (let t in r)
        (e.setStaticValue(t, r[t]),
          this.animationValues && (this.animationValues[t] = r[t]));
      e.scheduleRender();
    }
    getProjectionStyles(e) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return xc;
      let t = { visibility: `` },
        n = this.getTransformTemplate();
      if (this.needsReset)
        return (
          (this.needsReset = !1),
          (t.opacity = ``),
          (t.pointerEvents = yt(e?.pointerEvents) || ``),
          (t.transform = n ? n(this.latestValues, ``) : `none`),
          t
        );
      let r = this.getLead();
      if (!this.projectionDelta || !this.layout || !r.target) {
        let t = {};
        return (
          this.options.layoutId &&
            ((t.opacity =
              this.latestValues.opacity === void 0
                ? 1
                : this.latestValues.opacity),
            (t.pointerEvents = yt(e?.pointerEvents) || ``)),
          this.hasProjected &&
            !us(this.latestValues) &&
            ((t.transform = n ? n({}, ``) : `none`), (this.hasProjected = !1)),
          t
        );
      }
      let i = r.animationValues || r.latestValues;
      (this.applyTransformsToTarget(),
        (t.transform = _c(
          this.projectionDeltaWithTransform,
          this.treeScale,
          i,
        )),
        n && (t.transform = n(i, t.transform)));
      let { x: a, y: o } = this.projectionDelta;
      ((t.transformOrigin = `${a.origin * 100}% ${o.origin * 100}% 0`),
        (t.opacity = r.animationValues
          ? r === this
            ? (i.opacity ?? this.latestValues.opacity ?? 1)
            : this.preserveOpacity
              ? this.latestValues.opacity
              : i.opacityExit
          : r === this
            ? i.opacity === void 0
              ? ``
              : i.opacity
            : i.opacityExit === void 0
              ? 0
              : i.opacityExit));
      for (let e in rn) {
        if (i[e] === void 0) continue;
        let { correct: n, applyTo: a } = rn[e],
          o = t.transform === `none` ? i[e] : n(i[e], r);
        if (a) {
          let e = a.length;
          for (let n = 0; n < e; n++) t[a[n]] = o;
        } else t[e] = o;
      }
      return (
        this.options.layoutId &&
          (t.pointerEvents = r === this ? yt(e?.pointerEvents) || `` : `none`),
        t
      );
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
        this.root.nodes.forEach(Mc),
        this.root.sharedNodes.clear());
    }
  };
}
function Dc(e) {
  e.updateLayout();
}
function Oc(e) {
  let t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
    let { layoutBox: n, measuredBox: r } = e.layout,
      { animationType: i } = e.options,
      a = t.source !== e.layout.source;
    i === `size`
      ? Y((e) => {
          let r = a ? t.measuredBox[e] : t.layoutBox[e],
            i = q(r);
          ((r.min = n[e].min), (r.max = r.min + i));
        })
      : Yc(i, t.layoutBox, n) &&
        Y((r) => {
          let i = a ? t.measuredBox[r] : t.layoutBox[r],
            o = q(n[r]);
          ((i.max = i.min + o),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[r].max = e.relativeTarget[r].min + o)));
        });
    let o = rs();
    Bo(o, n, t.layoutBox);
    let s = rs();
    a ? Bo(s, e.applyTransform(r, !0), t.measuredBox) : Bo(s, n, t.layoutBox);
    let c = !lc(o),
      l = !1;
    if (!e.resumeFrom) {
      let r = e.getClosestProjectingParent();
      if (r && !r.resumeFrom) {
        let { snapshot: i, layout: a } = r;
        if (i && a) {
          let o = J();
          Wo(o, t.layoutBox, i.layoutBox);
          let s = J();
          (Wo(s, n, a.layoutBox),
            pc(o, s) || (l = !0),
            r.options.layoutRoot &&
              ((e.relativeTarget = s),
              (e.relativeTargetOrigin = o),
              (e.relativeParent = r)));
        }
      }
    }
    e.notifyListeners(`didUpdate`, {
      layout: n,
      snapshot: t,
      delta: s,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeTargetChanged: l,
    });
  } else if (e.isLead()) {
    let { onExitComplete: t } = e.options;
    t && t();
  }
  e.options.transition = void 0;
}
function kc(e) {
  (yc && vc.totalNodes++,
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      (e.isSharedProjectionDirty ||= !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
      (e.isTransformDirty ||= e.parent.isTransformDirty)));
}
function Ac(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function jc(e) {
  e.clearSnapshot();
}
function Mc(e) {
  e.clearMeasurements();
}
function Nc(e) {
  e.isLayoutDirty = !1;
}
function Pc(e) {
  let { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
    e.resetTransform());
}
function Fc(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function Ic(e) {
  e.resolveTargetDelta();
}
function Lc(e) {
  e.calcProjection();
}
function Rc(e) {
  e.resetSkewAndRotation();
}
function zc(e) {
  e.removeLeadSnapshot();
}
function Bc(e, t, n) {
  ((e.translate = W(t.translate, 0, n)),
    (e.scale = W(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function Vc(e, t, n, r) {
  ((e.min = W(t.min, n.min, r)), (e.max = W(t.max, n.max, r)));
}
function Hc(e, t, n, r) {
  (Vc(e.x, t.x, n.x, r), Vc(e.y, t.y, n.y, r));
}
function Uc(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
var Wc = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Gc = (e) =>
    typeof navigator < `u` &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(e),
  Kc = Gc(`applewebkit/`) && !Gc(`chrome/`) ? Math.round : E;
function qc(e) {
  ((e.min = Kc(e.min)), (e.max = Kc(e.max)));
}
function Jc(e) {
  (qc(e.x), qc(e.y));
}
function Yc(e, t, n) {
  return (
    e === `position` || (e === `preserve-aspect` && !Ro(mc(t), mc(n), 0.2))
  );
}
function Xc(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
var Zc = Ec({
    attachResizeListener: (e, t) => xo(e, `resize`, t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Qc = { current: void 0 },
  $c = Ec({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!Qc.current) {
        let e = new Zc({});
        (e.mount(window), e.setOptions({ layoutScroll: !0 }), (Qc.current = e));
      }
      return Qc.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t === void 0 ? `none` : t;
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === `fixed`,
  }),
  el = {
    pan: { Feature: Ms },
    drag: { Feature: As, ProjectionNode: $c, MeasureLayout: Rs },
  };
function tl(e, t, n) {
  let { props: r } = e;
  e.animationState &&
    r.whileHover &&
    e.animationState.setActive(`whileHover`, n === `Start`);
  let i = r[`onHover` + n];
  i && A.postRender(() => i(t, So(t)));
}
var nl = class extends K {
    mount() {
      let { current: e } = this.node;
      e &&
        (this.unmount = Un(
          e,
          (e) => (tl(this.node, e, `Start`), (e) => tl(this.node, e, `End`)),
        ));
    }
    unmount() {}
  },
  rl = class extends K {
    constructor() {
      (super(...arguments), (this.isActive = !1));
    }
    onFocus() {
      let e = !1;
      try {
        e = this.node.current.matches(`:focus-visible`);
      } catch {
        e = !0;
      }
      e &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !0),
        (this.isActive = !0));
    }
    onBlur() {
      this.isActive &&
        this.node.animationState &&
        (this.node.animationState.setActive(`whileFocus`, !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = $i(
        xo(this.node.current, `focus`, () => this.onFocus()),
        xo(this.node.current, `blur`, () => this.onBlur()),
      );
    }
    unmount() {}
  };
function il(e, t, n) {
  let { props: r } = e;
  e.animationState &&
    r.whileTap &&
    e.animationState.setActive(`whileTap`, n === `Start`);
  let i = r[`onTap` + (n === `End` ? `` : n)];
  i && A.postRender(() => i(t, So(t)));
}
var al = class extends K {
    mount() {
      let { current: e } = this.node;
      e &&
        (this.unmount = $n(
          e,
          (e) => (
            il(this.node, e, `Start`),
            (e, { success: t }) => il(this.node, e, t ? `End` : `Cancel`)
          ),
          { useGlobalTarget: this.node.props.globalTapTarget },
        ));
    }
    unmount() {}
  },
  ol = new WeakMap(),
  sl = new WeakMap(),
  cl = (e) => {
    let t = ol.get(e.target);
    t && t(e);
  },
  ll = (e) => {
    e.forEach(cl);
  };
function ul({ root: e, ...t }) {
  let n = e || document;
  sl.has(n) || sl.set(n, {});
  let r = sl.get(n),
    i = JSON.stringify(t);
  return (
    r[i] || (r[i] = new IntersectionObserver(ll, { root: e, ...t })),
    r[i]
  );
}
function dl(e, t, n) {
  let r = ul(t);
  return (
    ol.set(e, n),
    r.observe(e),
    () => {
      (ol.delete(e), r.unobserve(e));
    }
  );
}
var fl = { some: 0, all: 1 },
  pl = class extends K {
    constructor() {
      (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
    }
    startObserver() {
      this.unmount();
      let { viewport: e = {} } = this.node.getProps(),
        { root: t, margin: n, amount: r = `some`, once: i } = e,
        a = {
          root: t ? t.current : void 0,
          rootMargin: n,
          threshold: typeof r == `number` ? r : fl[r],
        };
      return dl(this.node.current, a, (e) => {
        let { isIntersecting: t } = e;
        if (
          this.isInView === t ||
          ((this.isInView = t), i && !t && this.hasEnteredView)
        )
          return;
        (t && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive(`whileInView`, t));
        let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(),
          a = t ? n : r;
        a && a(e);
      });
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > `u`) return;
      let { props: e, prevProps: t } = this.node;
      [`amount`, `margin`, `root`].some(ml(e, t)) && this.startObserver();
    }
    unmount() {}
  };
function ml({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
var hl = {
    inView: { Feature: pl },
    tap: { Feature: al },
    focus: { Feature: rl },
    hover: { Feature: nl },
  },
  gl = { layout: { ProjectionNode: $c, MeasureLayout: Rs } },
  _l = { current: null },
  vl = { current: !1 };
function yl() {
  if (((vl.current = !0), ge)) {
    if (window.matchMedia) {
      let e = window.matchMedia(`(prefers-reduced-motion)`),
        t = () => (_l.current = e.matches);
      (e.addListener(t), t());
    } else _l.current = !1;
  }
}
var bl = [...Pi, H, U],
  xl = (e) => bl.find(Ni(e)),
  Sl = new WeakMap();
function Cl(e, t, n) {
  for (let r in t) {
    let i = t[r],
      a = n[r];
    if (N(i)) e.addValue(r, i);
    else if (N(a)) e.addValue(r, fr(i, { owner: e }));
    else if (a !== i) {
      if (e.hasValue(r)) {
        let t = e.getValue(r);
        t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
      } else {
        let t = e.getStaticValue(r);
        e.addValue(r, fr(t === void 0 ? i : t, { owner: e }));
      }
    }
  }
  for (let r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
var wl = [
    `AnimationStart`,
    `AnimationComplete`,
    `Update`,
    `BeforeLayoutMeasure`,
    `LayoutMeasure`,
    `LayoutAnimationStart`,
    `LayoutAnimationComplete`,
  ],
  Tl = class {
    scrapeMotionValuesFromProps(e, t, n) {
      return {};
    }
    constructor(
      {
        parent: e,
        props: t,
        presenceContext: n,
        reducedMotionConfig: r,
        blockInitialAnimation: i,
        visualState: a,
      },
      o = {},
    ) {
      ((this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.values = new Map()),
        (this.KeyframeResolver = Di),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify(`Update`, this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection,
            ));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          let e = B.now();
          this.renderScheduledAt < e &&
            ((this.renderScheduledAt = e), A.render(this.render, !1, !0));
        }));
      let { latestValues: s, renderState: c, onUpdate: l } = a;
      ((this.onUpdate = l),
        (this.latestValues = s),
        (this.baseTarget = { ...s }),
        (this.initialValues = t.initial ? { ...s } : {}),
        (this.renderState = c),
        (this.parent = e),
        (this.props = t),
        (this.presenceContext = n),
        (this.depth = e ? e.depth + 1 : 0),
        (this.reducedMotionConfig = r),
        (this.options = o),
        (this.blockInitialAnimation = !!i),
        (this.isControllingVariants = Ke(t)),
        (this.isVariantNode = qe(t)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(e && e.current)));
      let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(
        t,
        {},
        this,
      );
      for (let e in d) {
        let t = d[e];
        s[e] !== void 0 && N(t) && t.set(s[e], !1);
      }
    }
    mount(e) {
      ((this.current = e),
        Sl.set(e, this),
        this.projection &&
          !this.projection.instance &&
          this.projection.mount(e),
        this.parent &&
          this.isVariantNode &&
          !this.isControllingVariants &&
          (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
        vl.current || yl(),
        (this.shouldReduceMotion =
          this.reducedMotionConfig === `never`
            ? !1
            : this.reducedMotionConfig === `always` || _l.current),
        this.parent && this.parent.children.add(this),
        this.update(this.props, this.presenceContext));
    }
    unmount() {
      (Sl.delete(this.current),
        this.projection && this.projection.unmount(),
        j(this.notifyUpdate),
        j(this.render),
        this.valueSubscriptions.forEach((e) => e()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        this.parent && this.parent.children.delete(this));
      for (let e in this.events) this.events[e].clear();
      for (let e in this.features) {
        let t = this.features[e];
        t && (t.unmount(), (t.isMounted = !1));
      }
      this.current = null;
    }
    bindToMotionValue(e, t) {
      this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)();
      let n = P.has(e),
        r = t.on(`change`, (t) => {
          ((this.latestValues[e] = t),
            this.props.onUpdate && A.preRender(this.notifyUpdate),
            n && this.projection && (this.projection.isTransformDirty = !0));
        }),
        i = t.on(`renderRequest`, this.scheduleRender),
        a;
      (window.MotionCheckAppearSync &&
        (a = window.MotionCheckAppearSync(this, e, t)),
        this.valueSubscriptions.set(e, () => {
          (r(), i(), a && a(), t.owner && t.stop());
        }));
    }
    sortNodePosition(e) {
      return !this.current ||
        !this.sortInstanceNodePosition ||
        this.type !== e.type
        ? 0
        : this.sortInstanceNodePosition(this.current, e.current);
    }
    updateFeatures() {
      let e = `animation`;
      for (e in Ae) {
        let t = Ae[e];
        if (!t) continue;
        let { isEnabled: n, Feature: r } = t;
        if (
          (!this.features[e] &&
            r &&
            n(this.props) &&
            (this.features[e] = new r(this)),
          this.features[e])
        ) {
          let t = this.features[e];
          t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : J();
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      ((e.transformTemplate || this.props.transformTemplate) &&
        this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = e),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = t));
      for (let t = 0; t < wl.length; t++) {
        let n = wl[t];
        this.propEventSubscriptions[n] &&
          (this.propEventSubscriptions[n](),
          delete this.propEventSubscriptions[n]);
        let r = e[`on` + n];
        r && (this.propEventSubscriptions[n] = this.on(n, r));
      }
      ((this.prevMotionValues = Cl(
        this,
        this.scrapeMotionValuesFromProps(e, this.prevProps, this),
        this.prevMotionValues,
      )),
        this.handleChildMotionValue && this.handleChildMotionValue(),
        this.onUpdate && this.onUpdate(this));
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      return this.props.variants ? this.props.variants[e] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode
        ? this
        : this.parent
          ? this.parent.getClosestVariantNode()
          : void 0;
    }
    addVariantChild(e) {
      let t = this.getClosestVariantNode();
      if (t)
        return (
          t.variantChildren && t.variantChildren.add(e),
          () => t.variantChildren.delete(e)
        );
    }
    addValue(e, t) {
      let n = this.values.get(e);
      t !== n &&
        (n && this.removeValue(e),
        this.bindToMotionValue(e, t),
        this.values.set(e, t),
        (this.latestValues[e] = t.get()));
    }
    removeValue(e) {
      this.values.delete(e);
      let t = this.valueSubscriptions.get(e);
      (t && (t(), this.valueSubscriptions.delete(e)),
        delete this.latestValues[e],
        this.removeValueFromRenderState(e, this.renderState));
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e])
        return this.props.values[e];
      let n = this.values.get(e);
      return (
        n === void 0 &&
          t !== void 0 &&
          ((n = fr(t === null ? void 0 : t, { owner: this })),
          this.addValue(e, n)),
        n
      );
    }
    readValue(e, t) {
      let n =
        this.latestValues[e] !== void 0 || !this.current
          ? this.latestValues[e]
          : (this.getBaseTargetFromProps(this.props, e) ??
            this.readValueFromInstance(this.current, e, this.options));
      return (
        n != null &&
          (typeof n == `string` && (Oi(n) || Nr(n))
            ? (n = parseFloat(n))
            : !xl(n) && U.test(t) && (n = di(e, t)),
          this.setBaseTarget(e, N(n) ? n.get() : n)),
        N(n) ? n.get() : n
      );
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    getBaseTarget(e) {
      let { initial: t } = this.props,
        n;
      if (typeof t == `string` || typeof t == `object`) {
        let r = ht(this.props, t, this.presenceContext?.custom);
        r && (n = r[e]);
      }
      if (t && n !== void 0) return n;
      let r = this.getBaseTargetFromProps(this.props, e);
      return r !== void 0 && !N(r)
        ? r
        : this.initialValues[e] !== void 0 && n === void 0
          ? void 0
          : this.baseTarget[e];
    }
    on(e, t) {
      return (
        this.events[e] || (this.events[e] = new or()),
        this.events[e].add(t)
      );
    }
    notify(e, ...t) {
      this.events[e] && this.events[e].notify(...t);
    }
  },
  El = class extends Tl {
    constructor() {
      (super(...arguments), (this.KeyframeResolver = Ii));
    }
    sortInstanceNodePosition(e, t) {
      return e.compareDocumentPosition(t) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(e, t) {
      return e.style ? e.style[t] : void 0;
    }
    removeValueFromRenderState(e, { vars: t, style: n }) {
      (delete t[e], delete n[e]);
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      let { children: e } = this.props;
      N(e) &&
        (this.childSubscription = e.on(`change`, (e) => {
          this.current && (this.current.textContent = `${e}`);
        }));
    }
  };
function Dl(e) {
  return window.getComputedStyle(e);
}
var Ol = class extends El {
    constructor() {
      (super(...arguments), (this.type = `html`), (this.renderInstance = en));
    }
    readValueFromInstance(e, t) {
      if (P.has(t)) {
        let e = ui(t);
        return (e && e.default) || 0;
      }
      {
        let n = Dl(e),
          r = (Tt(t) ? n.getPropertyValue(t) : n[t]) || 0;
        return typeof r == `string` ? r.trim() : r;
      }
    }
    measureInstanceViewportBox(e, { transformPagePoint: t }) {
      return Cs(e, t);
    }
    build(e, t, n) {
      Wt(e, t, n.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return sn(e, t, n);
    }
  },
  kl = class extends El {
    constructor() {
      (super(...arguments),
        (this.type = `svg`),
        (this.isSVGTag = !1),
        (this.measureInstanceViewportBox = J));
    }
    getBaseTargetFromProps(e, t) {
      return e[t];
    }
    readValueFromInstance(e, t) {
      if (P.has(t)) {
        let e = ui(t);
        return (e && e.default) || 0;
      }
      return ((t = tn.has(t) ? t : et(t)), e.getAttribute(t));
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return cn(e, t, n);
    }
    build(e, t, n) {
      Xt(e, t, this.isSVGTag, n.transformTemplate);
    }
    renderInstance(e, t, n, r) {
      nn(e, t, n, r);
    }
    mount(e) {
      ((this.isSVGTag = $t(e.tagName)), super.mount(e));
    }
  },
  Al = (e, t) =>
    pt(e) ? new kl(t) : new Ol(t, { allowProjection: e !== T.Fragment }),
  Z = Be(yn({ ...bo, ...hl, ...el, ...gl }, Al));
function jl() {
  !vl.current && yl();
  let [e] = (0, T.useState)(_l.current);
  return e;
}
var Ml = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  Nl = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  Pl = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  Fl = (0, T.forwardRef)(
    (
      {
        color: e = `currentColor`,
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: r,
        className: i = ``,
        children: a,
        iconNode: o,
        ...s
      },
      c,
    ) =>
      (0, T.createElement)(
        `svg`,
        {
          ref: c,
          ...Pl,
          width: t,
          height: t,
          stroke: e,
          strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
          className: Nl(`lucide`, i),
          ...s,
        },
        [
          ...o.map(([e, t]) => (0, T.createElement)(e, t)),
          ...(Array.isArray(a) ? a : [a]),
        ],
      ),
  ),
  Q = (e, t) => {
    let n = (0, T.forwardRef)(({ className: n, ...r }, i) =>
      (0, T.createElement)(Fl, {
        ref: i,
        iconNode: t,
        className: Nl(`lucide-${Ml(e)}`, n),
        ...r,
      }),
    );
    return ((n.displayName = `${e}`), n);
  },
  Il = Q(`ArrowRight`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ]),
  Ll = Q(`ChevronDown`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]),
  Rl = Q(`ChevronLeft`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]),
  zl = Q(`ChevronRight`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]),
  Bl = Q(`Facebook`, [
    [
      `path`,
      {
        d: `M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z`,
        key: `1jg4f8`,
      },
    ],
  ]),
  Vl = Q(`Mail`, [
    [
      `rect`,
      { width: `20`, height: `16`, x: `2`, y: `4`, rx: `2`, key: `18n3k1` },
    ],
    [`path`, { d: `m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7`, key: `1ocrg3` }],
  ]),
  Hl = Q(`Menu`, [
    [`line`, { x1: `4`, x2: `20`, y1: `12`, y2: `12`, key: `1e0a9i` }],
    [`line`, { x1: `4`, x2: `20`, y1: `6`, y2: `6`, key: `1owob3` }],
    [`line`, { x1: `4`, x2: `20`, y1: `18`, y2: `18`, key: `yk5zj1` }],
  ]),
  Ul = Q(`Phone`, [
    [
      `path`,
      {
        d: `M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`,
        key: `foiqr5`,
      },
    ],
  ]),
  Wl = Q(`Plus`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `M12 5v14`, key: `s699le` }],
  ]),
  Gl = Q(`X`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  Kl = {
    "media.base44.com": `/images/public/`,
    "static.wixstatic.com": `/media/`,
    "media.base44.com": `/images/public/`,
  },
  $ = { OPTIMIZED: `optimized`, ORIGINAL: `original`, FALLBACK: `fallback` },
  ql = [1, 2, 3],
  Jl = 6e3;
function Yl(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e))
    r.startsWith(`data-`) ? (t[r] = i) : (n[r] = i);
  return { wrapperProps: t, imageProps: n };
}
function Xl(e, t, n) {
  let r = new Set((e || ``).split(/\s+/)),
    i = new Set(n.split(/\s+/));
  return t
    .split(/\s+/)
    .filter(
      (e) => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e),
    )
    .join(` `);
}
function Zl(e) {
  try {
    let t = new URL(e);
    if (
      t.protocol !== `https:` ||
      t.username ||
      t.password ||
      (t.port && t.port !== `443`)
    )
      return null;
    let n = Kl[t.hostname];
    if (!n) return null;
    let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i),
      i = r ? r[1] : t.pathname,
      a = i.split(`/`).pop();
    return !i.startsWith(n) ||
      !a ||
      !/\.[a-z0-9]+$/i.test(a) ||
      /\.svg$/i.test(a)
      ? null
      : { baseUrl: `${t.origin}${i}`, filename: a };
  } catch {
    return null;
  }
}
var Ql = (e) => Math.min(Math.max(Math.round(e), 1), Jl),
  $l = (e) => Math.min(1, Math.max(0, e));
function eu(
  { baseUrl: e, filename: t },
  { width: n, height: r, crop: i, focalPoint: a, quality: o },
) {
  let s = [`w_${Ql(n)}`, `h_${Ql(r || n)}`];
  i && s.push(a ? `fp_${$l(a.x).toFixed(2)}_${$l(a.y).toFixed(2)}` : `al_c`);
  let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
  return (
    s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`),
    `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`
  );
}
function tu(e, t) {
  return ql
    .map(
      (n) =>
        `${eu(e, { ...t, width: t.width * n, height: t.height ? t.height * n : void 0 })} ${n}x`,
    )
    .join(`, `);
}
function nu(e, t) {
  return t?.baseUrl || e;
}
function ru(e) {
  return e === $.OPTIMIZED ? $.ORIGINAL : $.FALLBACK;
}
function iu(e) {
  let [t, n] = T.useState(null);
  return (
    T.useLayoutEffect(() => {
      let t = e.current;
      if (!t) return;
      let r = t.getBoundingClientRect();
      n({ width: r.width, height: r.height });
      let i = new ResizeObserver(([e]) => {
        let { width: t, height: r } = e.contentRect;
        n({ width: t, height: r });
      });
      return (i.observe(t), () => i.disconnect());
    }, [e]),
    t
  );
}
function au(
  {
    parsed: e,
    fittingType: t,
    focalPoint: n,
    quality: r,
    className: i,
    onLoad: a,
    onSourceChange: o,
  },
  s,
) {
  let c = T.useRef(null),
    l = T.useRef(null),
    u = iu(c),
    [d, f] = T.useState(!1);
  (T.useImperativeHandle(s, () => l.current),
    T.useEffect(() => f(!1), [e.baseUrl]),
    T.useEffect(() => {
      let e = c.current,
        t = (t) =>
          o(t.detail.src, Xl(i, e.className, m(`inline-block relative`, i)));
      return (
        e.addEventListener(`base44:image-replace`, t),
        () => e.removeEventListener(`base44:image-replace`, t)
      );
    }, [i, o]));
  let p = t !== `fit`;
  return {
    wrapperRef: c,
    imgRef: l,
    loaded: d,
    options: u && {
      width: u.width || 1024,
      height: u.height || void 0,
      crop: p,
      focalPoint: p ? n : void 0,
      quality: r,
    },
    handleLoad: (e) => {
      (f(!0), a?.(e));
    },
  };
}
var ou = T.forwardRef(
  (
    {
      src: e,
      parsed: t,
      fittingType: n,
      focalPoint: r,
      quality: i,
      className: a,
      style: o,
      aspectRatio: s,
      onLoad: c,
      onSourceChange: l,
      ...u
    },
    d,
  ) => {
    let {
        wrapperRef: f,
        imgRef: p,
        loaded: h,
        options: g,
        handleLoad: _,
      } = au(
        {
          parsed: t,
          fittingType: n,
          focalPoint: r,
          quality: i,
          className: a,
          onLoad: c,
          onSourceChange: l,
        },
        d,
      ),
      { wrapperProps: v, imageProps: y } = Yl(u);
    return (0, w.jsx)(`span`, {
      ref: f,
      className: m(`inline-block relative`, a),
      style: { aspectRatio: s, ...o },
      ...v,
      "data-base44-image": ``,
      "data-base44-image-src": e,
      children: (0, w.jsxs)(`span`, {
        "data-source-location": void 0,
        className: `block relative w-full h-full overflow-hidden`,
        children: [
          g &&
            !h &&
            (0, w.jsx)(`img`, {
              "data-source-location": void 0,
              src: eu(t, {
                ...g,
                width: 20,
                height: g.height
                  ? Math.max(1, Math.round((20 * g.height) / g.width))
                  : void 0,
                quality: 20,
              }),
              alt: ``,
              "aria-hidden": `true`,
              className: `w-full h-full inset-0 absolute`,
              style: {
                objectFit: n === `fit` ? `contain` : `cover`,
                filter: `blur(10px)`,
                transform: `scale(1.1)`,
              },
            }),
          g &&
            (0, w.jsx)(`img`, {
              "data-source-location": void 0,
              ref: p,
              src: eu(t, g),
              srcSet: tu(t, g),
              loading: `lazy`,
              className: m(
                `w-full h-full inset-0 absolute`,
                n === `fit` ? `object-contain` : `object-cover`,
              ),
              onLoad: _,
              ...y,
            }),
        ],
      }),
    });
  },
);
ou.displayName = `ResponsiveImage`;
var su = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`,
  cu = T.forwardRef(
    (
      {
        src: e,
        fittingType: t = `fill`,
        originWidth: n,
        originHeight: r,
        focalPointX: i,
        focalPointY: a,
        quality: o = 90,
        onError: s,
        ...c
      },
      l,
    ) => {
      let [u, d] = T.useState(null),
        f = u?.source === e ? u : null,
        p = f ? f.value : e,
        m = (t, n) =>
          d({
            source: e,
            value: t,
            className: n,
            sourceClassName: c.className,
          });
      T.useEffect(() => d(null), [e]);
      let h = p && p !== su ? Zl(p) : null,
        g = h ? $.OPTIMIZED : $.ORIGINAL,
        [_, v] = T.useState({ src: p, mode: g }),
        y = _.src === p ? _.mode : g;
      T.useEffect(() => {
        v({ src: p, mode: g });
      }, [p, g]);
      let b = (e) => {
          if (y === $.FALLBACK) return;
          let t = ru(y);
          (v({ src: p, mode: t }), t === $.FALLBACK && s?.(e));
        },
        x = {
          ...c,
          className:
            f && f.sourceClassName === c.className ? f.className : c.className,
          onError: b,
        };
      if (!p)
        return (0, w.jsx)(`img`, {
          ref: l,
          src: su,
          ...x,
          "data-empty-image": !0,
        });
      let S = y === $.OPTIMIZED ? h : null;
      if (!S) {
        let e = y === $.FALLBACK,
          t = e ? su : nu(p, h);
        return (0, w.jsx)(`img`, {
          ref: l,
          src: t,
          ...x,
          "data-error-image": e || void 0,
        });
      }
      let C =
          typeof i == `number` && typeof a == `number`
            ? { x: i, y: a }
            : void 0,
        ee = n && r ? `${n} / ${r}` : void 0;
      return (0, w.jsx)(ou, {
        ref: l,
        src: p,
        parsed: S,
        onSourceChange: m,
        fittingType: t,
        focalPoint: C,
        quality: o,
        aspectRatio: ee,
        ...x,
      });
    },
  );
cu.displayName = `Image`;
var lu = `Make OKC Glow`,
  uu = `(580) 402-1024`,
  du = `tel:+15804021024`,
  fu = `glowokcilluminations@gmail.com`,
  pu = `https://www.facebook.com/share/1EENhw67CX/`,
  mu = `Oklahoma City Metro`,
  hu = [
    { label: `Services`, href: `#services` },
    { label: `Gallery`, href: `#gallery` },
    { label: `Reviews`, href: `#reviews` },
    { label: `Process`, href: `#process` },
    { label: `FAQ`, href: `#faq` },
    { label: `Contact`, href: `#contact` },
  ],
  gu = [
    { label: `Christmas Lighting`, to: `/christmas-lighting` },
    { label: `Permanent Lighting`, to: `/permanent-lighting` },
  ],
  _u = {
    kicker: lu,
    headline: `Make your home`,
    glowWord: `GLOW.`,
    subline: `Custom Christmas and permanent exterior lighting across the OKC metro.`,
    primary: { label: `Get a Free Quote`, href: `#contact` },
    secondary: { label: `See Our Work`, href: `#gallery` },
    trust: [`Free quotes`, `Christmas + year-round`, `Locally owned in OKC`],
  },
  vu = [
    `CUSTOM CHRISTMAS LIGHTING`,
    `PERMANENT EXTERIOR LIGHTING`,
    `FREE QUOTES`,
    `LOCALLY OWNED IN OKC`,
    `MAKE OKC GLOW`,
  ],
  yu = {
    eyebrow: `WHAT WE DO`,
    title: `Two ways to light your home.`,
    cards: [
      {
        id: `christmas`,
        title: `Custom Christmas Lighting`,
        text: `Seasonal lighting designed around your roofline, trees and entrance.`,
        cta: `Ask about Christmas lighting`,
        interest: `Custom Christmas Lighting`,
        image: `/images/photo-b.webp`,
        alt: `Warm white Christmas lights along the roofline of a home, with a wreath on the front.`,
        accent: `blue`,
      },
      {
        id: `permanent`,
        title: `Permanent Exterior Lighting`,
        text: `Year-round. Install once, use it every holiday and every night.`,
        cta: `See permanent lighting`,
        interest: `Permanent Exterior Lighting`,
        image: `/images/photo-a.webp`,
        alt: `A home at night with warm white lights tracing the roofline.`,
        accent: `gold`,
        href: `#permanent`,
      },
    ],
  },
  bu = {
    eyebrow: `PERMANENT LIGHTING`,
    title: `Light your home every night. Not just December.`,
    lead: `A lighting system built into your roofline, run from your phone. No ladders, no tangled cords, no storing bins of lights every January.`,
    cta: `Ask about permanent lighting`,
    blocks: [
      {
        id: `what`,
        icon: `info`,
        title: `What is permanent lighting`,
        text: `Permanent exterior lighting is a lighting system installed on your home that stays up all year, so you never hang lights again.`,
      },
      {
        id: `how`,
        icon: `settings`,
        title: `How it works`,
        text: `The lights are mounted along your roofline on a low-profile track and controlled from your phone. Turn them on, change colors, pick a scene.`,
      },
      {
        id: `colors`,
        icon: `palette`,
        title: `Colors and scenes`,
        text: `Warm white every day, custom holiday colors, game-day colors, patriotic, Halloween, Christmas.`,
      },
      {
        id: `benefits`,
        icon: `shield`,
        title: `Benefits`,
        text: `No more ladders and yearly install. Curb appeal all year. Security and safety lighting. It stays up year after year.`,
      },
      {
        id: `who`,
        icon: `users`,
        title: `Who it is for`,
        text: `Homeowners who want great-looking lights without the yearly work: holiday lovers, game-day fans, busy families, anyone who wants a standout house.`,
      },
      { id: `more`, icon: `sparkles`, title: `More details`, text: `` },
    ],
    colors: [
      { name: `Warm white`, hex: `#FFF4DC` },
      { name: `Red`, hex: `#FF2B2B` },
      { name: `Green`, hex: `#23C552` },
      { name: `Blue`, hex: `#2147FF` },
      { name: `Purple`, hex: `#A31FE0` },
      { name: `Orange`, hex: `#FF7A1A` },
    ],
    colorsImage: {
      src: `/images/photo-c.webp`,
      alt: `A brick home at night with colorful Christmas lights outlining the roof and a lit tree in the yard.`,
    },
    miniFaq: [
      {
        q: `Is permanent lighting only for holidays?`,
        a: `No. Use it any night, any color you like.`,
      },
      { q: `Can I change colors?`, a: `Yes, from your phone.` },
      { q: `Do I have to take it down?`, a: `No, it stays up.` },
      {
        q: `How do I get pricing?`,
        a: `Request a free quote and we will talk through your home.`,
      },
    ],
  },
  xu = {
    eyebrow: `OUR WORK`,
    title: `Real homes. Real lights.`,
    filters: [
      { id: `all`, label: `All` },
      { id: `christmas`, label: `Christmas` },
      { id: `permanent`, label: `Permanent` },
    ],
    videoTitle: `Watch our work`,
  },
  Su = {
    eyebrow: `REVIEWS`,
    title: `What neighbors say.`,
    emptyTitle: `Be our first review.`,
    emptyText: `Worked with us? Leave a review on Google or Facebook.`,
  },
  Cu = {
    eyebrow: `HOW IT WORKS`,
    title: `Simple from start to glow.`,
    steps: [
      {
        title: `Get in touch`,
        text: `Call, text or send the quote form. It's free.`,
      },
      {
        title: `We design your lighting around your home`,
        text: `We plan it around your roofline, trees and entrance.`,
      },
      {
        title: `Enjoy the glow`,
        text: `Sit back and let the neighborhood take notice.`,
      },
    ],
  },
  wu = {
    eyebrow: `SERVICE AREA`,
    title: `Lighting up the OKC metro.`,
    cities: [
      `Oklahoma City`,
      `Edmond`,
      `Norman`,
      `Moore`,
      `Yukon`,
      `Mustang`,
      `Midwest City`,
      `Del City`,
    ],
    note: `Don't see your city? Ask us.`,
  },
  Tu = { eyebrow: `QUESTIONS`, title: `Good questions.` },
  Eu = {
    eyebrow: `FREE QUOTE`,
    title: `Let's make your home glow.`,
    script: lu,
    services: [
      `Custom Christmas Lighting`,
      `Permanent Exterior Lighting`,
      `Both - not sure`,
    ],
  },
  Du = {
    blurb: `Custom Christmas and permanent exterior lighting across the Oklahoma City metro. Make OKC Glow.`,
  };
function Ou() {
  let [e, t] = (0, T.useState)(!1);
  return (0, w.jsxs)(`div`, {
    className: `relative`,
    onMouseEnter: () => t(!0),
    onMouseLeave: () => t(!1),
    children: [
      (0, w.jsxs)(`button`, {
        type: `button`,
        onClick: () => t(!e),
        onFocus: () => t(!0),
        "aria-expanded": e,
        "aria-haspopup": `true`,
        className: `group relative flex items-center gap-1 py-2 text-[12px] font-medium uppercase tracking-[0.1em] text-white/70 transition-colors hover:text-white`,
        children: [
          `Services`,
          (0, w.jsx)(Ll, {
            className: `h-3.5 w-3.5 transition-transform duration-200 ${e ? `rotate-180 text-gold` : ``}`,
            "aria-hidden": `true`,
          }),
          (0, w.jsx)(`span`, {
            className: `absolute -bottom-0.5 left-1/2 h-[1.5px] -translate-x-1/2 bg-gold transition-all duration-200 ${e ? `w-full` : `w-0 group-hover:w-full`}`,
          }),
        ],
      }),
      (0, w.jsx)(`div`, {
        className: `absolute left-1/2 top-full z-50 w-[240px] -translate-x-1/2 pt-3 transition-all duration-200 ${e ? `pointer-events-auto translate-y-0 opacity-100` : `pointer-events-none -translate-y-1 opacity-0`}`,
        children: (0, w.jsx)(`div`, {
          className: `card-night p-2`,
          children: gu.map((e) =>
            (0, w.jsx)(
              l,
              {
                to: e.to,
                onClick: () => t(!1),
                className: `block rounded-xl px-4 py-3 font-heading text-[14px] font-semibold text-white/85 transition-colors hover:bg-gold/10 hover:text-gold`,
                children: e.label,
              },
              e.to,
            ),
          ),
        }),
      }),
    ],
  });
}
function ku({ onNavigate: e }) {
  let [t, n] = (0, T.useState)(!1);
  return (0, w.jsxs)(`div`, {
    className: `border-b border-white/5`,
    children: [
      (0, w.jsxs)(`button`, {
        type: `button`,
        onClick: () => n(!t),
        "aria-expanded": t,
        className: `flex w-full items-center justify-between py-4 font-heading text-[28px] font-bold leading-tight text-white transition-colors hover:text-gold`,
        children: [
          `Services`,
          (0, w.jsx)(Ll, {
            className: `h-6 w-6 text-gold transition-transform duration-200 ${t ? `rotate-180` : ``}`,
            "aria-hidden": `true`,
          }),
        ],
      }),
      t
        ? (0, w.jsx)(`div`, {
            className: `space-y-1 pb-3 pl-1`,
            children: gu.map((t) =>
              (0, w.jsx)(
                l,
                {
                  to: t.to,
                  onClick: e,
                  className: `block rounded-xl px-4 py-3 font-heading text-[18px] font-semibold text-white/85 transition-colors hover:bg-gold/10 hover:text-gold`,
                  children: t.label,
                },
                t.to,
              ),
            ),
          })
        : null,
    ],
  });
}
function Au() {
  let { pathname: e } = y(),
    t = e === `/`,
    n = (e) => (t ? e : `/${e}`),
    [r, i] = (0, T.useState)(!1),
    [a, o] = (0, T.useState)(!1),
    [s, c] = (0, T.useState)(``);
  return (
    (0, T.useEffect)(() => {
      let e = () => i(window.scrollY > 40);
      return (
        e(),
        window.addEventListener(`scroll`, e, { passive: !0 }),
        () => window.removeEventListener(`scroll`, e)
      );
    }, []),
    (0, T.useEffect)(() => {
      let e = hu
          .map((e) => document.getElementById(e.href.slice(1)))
          .filter(Boolean),
        t = new IntersectionObserver(
          (e) => {
            e.forEach((e) => {
              e.isIntersecting && c(`#${e.target.id}`);
            });
          },
          { rootMargin: `-45% 0px -50% 0px` },
        );
      return (e.forEach((e) => t.observe(e)), () => t.disconnect());
    }, []),
    (0, T.useEffect)(
      () => (
        (document.body.style.overflow = a ? `hidden` : ``),
        () => {
          document.body.style.overflow = ``;
        }
      ),
      [a],
    ),
    (0, w.jsxs)(w.Fragment, {
      children: [
        (0, w.jsx)(Z.header, {
          initial: { y: -80, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.4, delay: 0.4, ease: `easeOut` },
          className: `fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${r ? `border-b border-white/10 bg-[rgba(8,8,10,0.85)] backdrop-blur-[14px]` : `border-b border-transparent bg-transparent`}`,
          children: (0, w.jsxs)(`div`, {
            className: `mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6`,
            children: [
              (0, w.jsx)(`a`, {
                href: t ? `#top` : `/`,
                className: `flex shrink-0 items-center`,
                "aria-label": `Glow OKC Illuminations home`,
                children: (0, w.jsx)(cu, {
                  src: `/images/lockup.png`,
                  alt: `Glow OKC Illuminations`,
                  className: `h-9 w-auto sm:h-11`,
                  width: 1175,
                  height: 705,
                }),
              }),
              (0, w.jsxs)(`nav`, {
                className: `hidden items-center gap-5 lg:flex`,
                "aria-label": `Main`,
                children: [
                  (0, w.jsx)(Ou, {}),
                  hu
                    .filter((e) => e.href !== `#services`)
                    .map((e) =>
                      (0, w.jsxs)(
                        `a`,
                        {
                          href: n(e.href),
                          className: `group relative py-2 text-[12px] font-medium uppercase tracking-[0.1em] text-white/70 transition-colors hover:text-white`,
                          children: [
                            e.label,
                            (0, w.jsx)(`span`, {
                              className: `absolute -bottom-0.5 left-1/2 h-[1.5px] -translate-x-1/2 bg-gold transition-all duration-200 ${s === e.href ? `w-full` : `w-0 group-hover:w-full`}`,
                            }),
                          ],
                        },
                        e.href,
                      ),
                    ),
                ],
              }),
              (0, w.jsxs)(`div`, {
                className: `flex items-center gap-3`,
                children: [
                  (0, w.jsx)(`a`, {
                    href: `#contact`,
                    className: `gold-btn hidden items-center rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-night shadow-[0_10px_30px_-12px_rgba(247,182,58,0.7)] transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex`,
                    children: `Free Quote`,
                  }),
                  (0, w.jsx)(`button`, {
                    type: `button`,
                    onClick: () => o(!0),
                    "aria-label": `Open menu`,
                    className: `inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-gold hover:text-gold lg:hidden`,
                    children: (0, w.jsx)(Hl, { className: `h-5 w-5` }),
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, w.jsxs)(`div`, {
          className: `fixed inset-0 z-[60] flex flex-col bg-night transition-opacity duration-300 lg:hidden ${a ? `pointer-events-auto opacity-100` : `pointer-events-none opacity-0`}`,
          "aria-hidden": !a,
          children: [
            (0, w.jsxs)(`div`, {
              className: `flex h-[72px] items-center justify-between px-4 sm:px-6`,
              children: [
                (0, w.jsx)(cu, {
                  src: `/images/lockup.png`,
                  alt: `Glow OKC Illuminations`,
                  className: `h-9 w-auto`,
                  width: 1175,
                  height: 705,
                }),
                (0, w.jsx)(`button`, {
                  type: `button`,
                  onClick: () => o(!1),
                  "aria-label": `Close menu`,
                  className: `inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white`,
                  children: (0, w.jsx)(Gl, { className: `h-5 w-5` }),
                }),
              ],
            }),
            (0, w.jsxs)(`nav`, {
              className: `flex flex-1 flex-col gap-1 overflow-y-auto px-6 pt-6`,
              "aria-label": `Mobile`,
              children: [
                (0, w.jsx)(ku, { onNavigate: () => o(!1) }),
                hu
                  .filter((e) => e.href !== `#services`)
                  .map((e) =>
                    (0, w.jsx)(
                      `a`,
                      {
                        href: n(e.href),
                        onClick: () => o(!1),
                        className: `border-b border-white/5 py-4 font-heading text-[28px] font-bold leading-tight text-white transition-colors hover:text-gold`,
                        children: e.label,
                      },
                      e.href,
                    ),
                  ),
              ],
            }),
            (0, w.jsxs)(`div`, {
              className: `space-y-3 px-6 pb-8 pt-6`,
              children: [
                (0, w.jsxs)(`a`, {
                  href: du,
                  className: `flex items-center gap-3 text-[18px] font-semibold text-white`,
                  children: [
                    (0, w.jsx)(Ul, { className: `h-5 w-5 text-gold` }),
                    uu,
                  ],
                }),
                (0, w.jsx)(`a`, {
                  href: `#contact`,
                  onClick: () => o(!1),
                  className: `gold-btn flex w-full items-center justify-center rounded-full px-6 py-4 text-[15px] font-semibold tracking-[0.04em] text-night`,
                  children: `Free Quote`,
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function ju({ className: e = `` }) {
  return (0, w.jsx)(`div`, {
    "aria-hidden": `true`,
    className: `neon-strip h-[2px] w-full ${e}`,
  });
}
var Mu = `text-[14px] text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline`;
function Nu() {
  let { pathname: e } = y(),
    t = (t) => (e === `/` ? t : `/${t}`),
    n = [...hu.slice(0, 1), ...gu, ...hu.slice(1)];
  return (0, w.jsxs)(`footer`, {
    className: `bg-night`,
    children: [
      (0, w.jsx)(ju, {}),
      (0, w.jsxs)(`div`, {
        className: `mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:py-20`,
        children: [
          (0, w.jsxs)(`div`, {
            className: `grid gap-10 md:grid-cols-2 lg:grid-cols-12`,
            children: [
              (0, w.jsxs)(`div`, {
                className: `lg:col-span-4`,
                children: [
                  (0, w.jsx)(cu, {
                    src: `/images/logo.png`,
                    alt: `Glow OKC Illuminations logo`,
                    className: `h-[120px] w-auto drop-shadow-[0_0_25px_rgba(247,182,58,0.25)]`,
                    width: 1254,
                    height: 1254,
                  }),
                  (0, w.jsx)(`p`, {
                    className: `mt-4 max-w-[40ch] text-[14px] leading-[1.65] text-white/60`,
                    children: Du.blurb,
                  }),
                ],
              }),
              (0, w.jsxs)(`div`, {
                className: `lg:col-span-2`,
                children: [
                  (0, w.jsx)(`h2`, {
                    className: `text-[11px] font-semibold uppercase tracking-[0.24em] text-gold`,
                    children: `Explore`,
                  }),
                  (0, w.jsx)(`ul`, {
                    className: `mt-4 space-y-2.5`,
                    children: n.map((e) =>
                      (0, w.jsx)(
                        `li`,
                        {
                          children: e.to
                            ? (0, w.jsx)(l, {
                                to: e.to,
                                className: Mu,
                                children: e.label,
                              })
                            : (0, w.jsx)(`a`, {
                                href: t(e.href),
                                className: Mu,
                                children: e.label,
                              }),
                        },
                        e.label,
                      ),
                    ),
                  }),
                ],
              }),
              (0, w.jsxs)(`div`, {
                className: `lg:col-span-3`,
                children: [
                  (0, w.jsx)(`h2`, {
                    className: `text-[11px] font-semibold uppercase tracking-[0.24em] text-gold`,
                    children: `Contact`,
                  }),
                  (0, w.jsxs)(`ul`, {
                    className: `mt-4 space-y-3`,
                    children: [
                      (0, w.jsx)(`li`, {
                        children: (0, w.jsxs)(`a`, {
                          href: du,
                          className: `flex items-center gap-2.5 text-[15px] font-semibold text-white transition-colors hover:text-gold`,
                          children: [
                            (0, w.jsx)(Ul, {
                              className: `h-4 w-4 text-gold`,
                              "aria-hidden": `true`,
                            }),
                            uu,
                          ],
                        }),
                      }),
                      (0, w.jsx)(`li`, {
                        children: (0, w.jsxs)(`a`, {
                          href: `mailto:${fu}`,
                          className: `flex items-start gap-2.5 break-all text-[14px] text-white/70 transition-colors hover:text-white`,
                          children: [
                            (0, w.jsx)(Vl, {
                              className: `mt-0.5 h-4 w-4 shrink-0 text-gold`,
                              "aria-hidden": `true`,
                            }),
                            fu,
                          ],
                        }),
                      }),
                      (0, w.jsx)(`li`, {
                        children: (0, w.jsxs)(`a`, {
                          href: pu,
                          target: `_blank`,
                          rel: `noreferrer`,
                          className: `flex items-center gap-2.5 text-[14px] text-white/70 transition-colors hover:text-white`,
                          children: [
                            (0, w.jsx)(Bl, {
                              className: `h-4 w-4 text-gold`,
                              "aria-hidden": `true`,
                            }),
                            `Facebook`,
                          ],
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, w.jsxs)(`div`, {
                className: `lg:col-span-3`,
                children: [
                  (0, w.jsx)(`h2`, {
                    className: `text-[11px] font-semibold uppercase tracking-[0.24em] text-gold`,
                    children: `Service area`,
                  }),
                  (0, w.jsx)(`p`, {
                    className: `mt-4 text-[14px] leading-[1.65] text-white/70`,
                    children: mu,
                  }),
                  (0, w.jsx)(`p`, {
                    className: `mt-2 text-[13px] leading-[1.65] text-white/45`,
                    children: `Christmas and permanent exterior lighting for homes across the metro.`,
                  }),
                ],
              }),
            ],
          }),
          (0, w.jsx)(`div`, {
            className: `mt-12 border-t border-white/10 pt-6`,
            children: (0, w.jsx)(`p`, {
              className: `text-[12px] text-white/45`,
              children: `© 2026 Glow OKC Illuminations.`,
            }),
          }),
        ],
      }),
    ],
  });
}
function Pu() {
  let [e, t] = (0, T.useState)(!1);
  return (
    (0, T.useEffect)(() => {
      let e = document.getElementById(`contact`);
      if (!e) return;
      let n = new IntersectionObserver(([e]) => t(e.isIntersecting), {
        threshold: 0.15,
      });
      return (n.observe(e), () => n.disconnect());
    }, []),
    (0, w.jsx)(`div`, {
      className: `fixed bottom-0 right-0 z-40 p-4 transition-all duration-300 sm:hidden ${e ? `pointer-events-none translate-y-6 opacity-0` : `translate-y-0 opacity-100`}`,
      style: { paddingBottom: `calc(1rem + env(safe-area-inset-bottom))` },
      children: (0, w.jsxs)(`a`, {
        href: du,
        className: `gold-btn call-pulse flex h-14 items-center gap-2 rounded-full pl-5 pr-6 text-[15px] font-semibold text-night shadow-[0_10px_30px_-8px_rgba(247,182,58,0.7)]`,
        children: [
          (0, w.jsx)(Ul, { className: `h-5 w-5`, "aria-hidden": `true` }),
          `Call`,
        ],
      }),
    })
  );
}
var Fu = `inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[0.04em] transition-all duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60`,
  Iu = {
    sm: `px-5 py-2.5 text-[13px]`,
    md: `px-6 py-3 text-[15px]`,
    lg: `px-8 py-4 text-[15px]`,
  },
  Lu = {
    gold: `gold-btn text-night shadow-[0_10px_30px_-12px_rgba(247,182,58,0.7)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(247,182,58,0.45)]`,
    ghost: `border border-white/80 bg-transparent text-white hover:-translate-y-0.5 hover:border-gold hover:text-gold`,
    outline: `border border-white/20 text-white hover:-translate-y-0.5 hover:border-gold hover:text-gold`,
  };
function Ru({
  variant: e = `gold`,
  size: t = `md`,
  className: n = ``,
  as: r,
  type: i,
  ...a
}) {
  let o = r || (a.href ? `a` : `button`);
  return (0, w.jsx)(o, {
    className: m(Fu, Iu[t], Lu[e], n),
    ...(o === `button` ? { type: i || `button` } : {}),
    ...a,
  });
}
function zu({
  eyebrow: e,
  title: t,
  lead: n,
  align: r = `left`,
  className: i = ``,
}) {
  let a = jl(),
    o = t.split(` `);
  return (0, w.jsxs)(`div`, {
    className: `flex flex-col ${r === `center` ? `items-center text-center` : `items-start text-left`} ${i}`,
    children: [
      e
        ? (0, w.jsx)(`p`, {
            className: `mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]`,
            children: e,
          })
        : null,
      (0, w.jsx)(Z.h2, {
        className: `max-w-[20ch] font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.015em] md:text-[44px] lg:text-[56px]`,
        initial: `hidden`,
        whileInView: `show`,
        viewport: { once: !0, margin: `-80px` },
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: a ? 0 : 0.06 } },
        },
        children: o.map((e, t) =>
          (0, w.jsxs)(
            Z.span,
            {
              className: `inline-block`,
              variants: {
                hidden: a ? { opacity: 0 } : { opacity: 0, y: 16 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: `easeOut` },
                },
              },
              children: [e, t < o.length - 1 ? `\xA0` : ``],
            },
            `${e}-${t}`,
          ),
        ),
      }),
      n
        ? (0, w.jsx)(`p`, {
            className: `mt-5 max-w-[62ch] text-[16px] leading-[1.65] text-white/75 lg:text-[18px]`,
            children: n,
          })
        : null,
    ],
  });
}
function Bu({ items: e, index: t, onClose: n, onPrev: r, onNext: i }) {
  let a = (0, T.useRef)(null);
  (0, T.useEffect)(() => {
    let e = (e) => {
      (e.key === `Escape` && n(),
        e.key === `ArrowLeft` && r(),
        e.key === `ArrowRight` && i());
    };
    return (
      document.addEventListener(`keydown`, e),
      (document.body.style.overflow = `hidden`),
      () => {
        (document.removeEventListener(`keydown`, e),
          (document.body.style.overflow = ``));
      }
    );
  }, [n, r, i]);
  let o = e[t];
  return o
    ? (0, w.jsxs)(`div`, {
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": `Project photo`,
        className: `fixed inset-0 z-[70] flex flex-col bg-black/95 backdrop-blur-sm`,
        onTouchStart: (e) => {
          a.current = e.touches[0].clientX;
        },
        onTouchEnd: (e) => {
          if (a.current === null) return;
          let t = e.changedTouches[0].clientX - a.current;
          (Math.abs(t) > 50 && (t > 0 ? r() : i()), (a.current = null));
        },
        children: [
          (0, w.jsxs)(`div`, {
            className: `flex items-center justify-between px-4 py-4 sm:px-6`,
            children: [
              (0, w.jsxs)(`span`, {
                className: `text-[13px] uppercase tracking-[0.18em] text-white/50`,
                children: [t + 1, ` / `, e.length],
              }),
              (0, w.jsx)(`button`, {
                type: `button`,
                onClick: n,
                "aria-label": `Close photo`,
                className: `inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:text-gold`,
                children: (0, w.jsx)(Gl, { className: `h-5 w-5` }),
              }),
            ],
          }),
          (0, w.jsxs)(`div`, {
            className: `relative flex flex-1 items-center justify-center px-4 pb-6 sm:px-16`,
            children: [
              (0, w.jsx)(`button`, {
                type: `button`,
                onClick: r,
                "aria-label": `Previous photo`,
                className: `absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-gold hover:text-gold sm:left-4`,
                children: (0, w.jsx)(Rl, { className: `h-5 w-5` }),
              }),
              (0, w.jsx)(cu, {
                src: o.src,
                alt: o.alt,
                className: `max-h-[78vh] w-auto max-w-full rounded-2xl object-contain`,
              }),
              (0, w.jsx)(`button`, {
                type: `button`,
                onClick: i,
                "aria-label": `Next photo`,
                className: `absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:border-gold hover:text-gold sm:right-4`,
                children: (0, w.jsx)(zl, { className: `h-5 w-5` }),
              }),
            ],
          }),
          (0, w.jsx)(`p`, {
            className: `px-6 pb-6 text-center text-[13px] text-white/50`,
            children: o.alt,
          }),
        ],
      })
    : null;
}
function Vu({ items: e, bordered: t = !1 }) {
  let [n, r] = (0, T.useState)(null);
  return (0, w.jsx)(`div`, {
    className: `divide-y divide-white/10 border-y border-white/10`,
    children: e.map((e, i) => {
      let a = n === i;
      return (0, w.jsxs)(
        `div`,
        {
          children: [
            (0, w.jsxs)(`button`, {
              type: `button`,
              onClick: () => r(a ? null : i),
              "aria-expanded": a,
              className: `flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${t ? `border-l-2 pl-4 ${a ? `border-gold` : `border-transparent`}` : ``}`,
              children: [
                (0, w.jsx)(`span`, {
                  className: `font-heading text-[16px] font-semibold leading-snug lg:text-[17px]`,
                  children: e.q,
                }),
                (0, w.jsx)(Wl, {
                  className: `h-5 w-5 shrink-0 text-gold transition-transform duration-300 ${a ? `rotate-45` : ``}`,
                  "aria-hidden": `true`,
                }),
              ],
            }),
            (0, w.jsx)(ve, {
              initial: !1,
              children: a
                ? (0, w.jsx)(Z.div, {
                    initial: { height: 0, opacity: 0 },
                    animate: { height: `auto`, opacity: 1 },
                    exit: { height: 0, opacity: 0 },
                    transition: { duration: 0.3, ease: `easeInOut` },
                    className: `overflow-hidden`,
                    children: (0, w.jsx)(`p`, {
                      className: `pb-5 text-[15px] leading-[1.7] text-white/65 ${t ? `pl-4 pr-8` : `pr-8`}`,
                      children: e.a,
                    }),
                  })
                : null,
            }),
          ],
        },
        e.q,
      );
    }),
  });
}
var Hu = ee({ method: `POST` }).handler(
    p(`f033946f49a5abe2b7445c1d60365dc0745084a16aa16dee9a379a41554c9389`),
  ),
  Uu = {
    name: ``,
    phone: ``,
    email: ``,
    location: ``,
    details: ``,
    consent: !1,
    website: ``,
  };
function Wu(e, t) {
  let n = {};
  return (
    e.name.trim() || (n.name = `Please enter your name.`),
    e.phone.replace(/\D/g, ``).length < 10 &&
      (n.phone = `Enter a phone number we can reach you at.`),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email.trim()) ||
      (n.email = `Enter a valid email address.`),
    e.location.trim() ||
      (n.location = `City or address helps us quote faster.`),
    t || (n.service = `Pick the service you're interested in.`),
    e.consent || (n.consent = `Please agree so we can reply.`),
    n
  );
}
function Gu({
  id: e,
  label: t,
  value: n,
  onChange: r,
  error: i,
  type: a = `text`,
  autoComplete: o,
}) {
  return (0, w.jsxs)(`div`, {
    children: [
      (0, w.jsxs)(`div`, {
        className: `relative`,
        children: [
          (0, w.jsx)(`input`, {
            id: e,
            name: e,
            type: a,
            value: n,
            onChange: r,
            placeholder: ` `,
            autoComplete: o,
            "aria-invalid": i ? `true` : void 0,
            "aria-required": `true`,
            className: `peer w-full rounded-xl border bg-surface2 px-4 pb-2.5 pt-6 text-[15px] text-white outline-none transition-all placeholder:text-transparent focus:border-gold focus:shadow-[0_0_0_3px_rgba(247,182,58,0.15)] ${i ? `border-neon-red/60` : `border-white/10`}`,
          }),
          (0, w.jsx)(`label`, {
            htmlFor: e,
            className: `pointer-events-none absolute left-4 top-[18px] text-[15px] text-white/45 transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:tracking-[0.08em] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.08em]`,
            children: t,
          }),
        ],
      }),
      i
        ? (0, w.jsx)(`p`, {
            className: `mt-1.5 text-[12px] text-neon-red`,
            children: i,
          })
        : null,
    ],
  });
}
function Ku({ interest: e, setInterest: t }) {
  let [n, r] = (0, T.useState)(Uu),
    [i, a] = (0, T.useState)({}),
    [o, s] = (0, T.useState)(`idle`),
    [c, l] = (0, T.useState)(``),
    u = (e) => (t) => {
      let n = t.target.type === `checkbox` ? t.target.checked : t.target.value;
      r((t) => ({ ...t, [e]: n }));
    };
  return o === `success`
    ? (0, w.jsxs)(`div`, {
        className: `card-night flex flex-col items-center gap-4 p-8 text-center sm:p-12`,
        children: [
          (0, w.jsxs)(`svg`, {
            viewBox: `0 0 52 52`,
            className: `h-16 w-16`,
            "aria-hidden": `true`,
            children: [
              (0, w.jsx)(Z.circle, {
                cx: `26`,
                cy: `26`,
                r: `24`,
                fill: `none`,
                stroke: `#F7B63A`,
                strokeWidth: `2`,
                initial: { pathLength: 0 },
                animate: { pathLength: 1 },
                transition: { duration: 0.5 },
              }),
              (0, w.jsx)(Z.path, {
                d: `M15 27 L23 35 L38 19`,
                fill: `none`,
                stroke: `#F7B63A`,
                strokeWidth: `3`,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                initial: { pathLength: 0 },
                animate: { pathLength: 1 },
                transition: { duration: 0.4, delay: 0.4 },
              }),
            ],
          }),
          (0, w.jsx)(`h3`, {
            className: `font-heading text-[22px] font-extrabold`,
            children: `Thanks! We got your request.`,
          }),
          (0, w.jsxs)(`p`, {
            className: `max-w-[38ch] text-[15px] leading-[1.7] text-white/65`,
            children: [
              `We will call or email you soon. If you need us faster, call`,
              ` `,
              (0, w.jsx)(`a`, {
                href: du,
                className: `font-semibold text-gold`,
                children: uu,
              }),
              `.`,
            ],
          }),
        ],
      })
    : (0, w.jsxs)(`form`, {
        onSubmit: async (t) => {
          if ((t.preventDefault(), n.website)) return;
          let r = Wu(n, e);
          if ((a(r), !(Object.keys(r).length > 0))) {
            (s(`submitting`), l(``));
            try {
              (await Hu({ data: { ...n, service_interest: e } }), s(`success`));
            } catch {
              (l(`That didn't go through. Please try again, or call us.`),
                s(`error`));
            }
          }
        },
        noValidate: !0,
        className: `card-night p-6 sm:p-8`,
        children: [
          (0, w.jsxs)(`div`, {
            className: `grid gap-4 sm:grid-cols-2`,
            children: [
              (0, w.jsx)(Gu, {
                id: `name`,
                label: `Full name`,
                value: n.name,
                onChange: u(`name`),
                error: i.name,
                autoComplete: `name`,
              }),
              (0, w.jsx)(Gu, {
                id: `phone`,
                label: `Phone`,
                type: `tel`,
                value: n.phone,
                onChange: u(`phone`),
                error: i.phone,
                autoComplete: `tel`,
              }),
              (0, w.jsx)(Gu, {
                id: `email`,
                label: `Email`,
                type: `email`,
                value: n.email,
                onChange: u(`email`),
                error: i.email,
                autoComplete: `email`,
              }),
              (0, w.jsx)(Gu, {
                id: `location`,
                label: `City or address`,
                value: n.location,
                onChange: u(`location`),
                error: i.location,
                autoComplete: `address-level2`,
              }),
            ],
          }),
          (0, w.jsxs)(`div`, {
            className: `mt-4`,
            children: [
              (0, w.jsx)(`label`, {
                htmlFor: `service`,
                className: `mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-gold`,
                children: `Service interest`,
              }),
              (0, w.jsxs)(`select`, {
                id: `service`,
                name: `service`,
                value: e,
                onChange: (e) => t(e.target.value),
                "aria-invalid": i.service ? `true` : void 0,
                style: { colorScheme: `dark` },
                className: `w-full rounded-xl border bg-surface2 px-4 py-3.5 text-[15px] text-white outline-none transition-all focus:border-gold focus:shadow-[0_0_0_3px_rgba(247,182,58,0.15)] ${i.service ? `border-neon-red/60` : `border-white/10`}`,
                children: [
                  (0, w.jsx)(`option`, { value: ``, children: `Choose one` }),
                  Eu.services.map((e) =>
                    (0, w.jsx)(`option`, { value: e, children: e }, e),
                  ),
                ],
              }),
              i.service
                ? (0, w.jsx)(`p`, {
                    className: `mt-1.5 text-[12px] text-neon-red`,
                    children: i.service,
                  })
                : null,
            ],
          }),
          (0, w.jsxs)(`div`, {
            className: `mt-4`,
            children: [
              (0, w.jsxs)(`div`, {
                className: `mb-1.5 flex items-center justify-between`,
                children: [
                  (0, w.jsx)(`label`, {
                    htmlFor: `details`,
                    className: `text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45`,
                    children: `Project details (optional)`,
                  }),
                  (0, w.jsxs)(`span`, {
                    className: `text-[11px] text-white/35`,
                    children: [n.details.length, `/600`],
                  }),
                ],
              }),
              (0, w.jsx)(`textarea`, {
                id: `details`,
                name: `details`,
                rows: 4,
                maxLength: 600,
                value: n.details,
                onChange: u(`details`),
                placeholder: `Two-story brick, big oak in front, want warm white...`,
                className: `w-full resize-none rounded-xl border border-white/10 bg-surface2 px-4 py-3 text-[15px] text-white outline-none transition-all placeholder:text-white/25 focus:border-gold focus:shadow-[0_0_0_3px_rgba(247,182,58,0.15)]`,
              }),
            ],
          }),
          (0, w.jsxs)(`div`, {
            className: `absolute left-[-9999px] top-auto h-px w-px overflow-hidden`,
            "aria-hidden": `true`,
            children: [
              (0, w.jsx)(`label`, { htmlFor: `website`, children: `Website` }),
              (0, w.jsx)(`input`, {
                id: `website`,
                name: `website`,
                tabIndex: -1,
                autoComplete: `off`,
                value: n.website,
                onChange: u(`website`),
              }),
            ],
          }),
          (0, w.jsxs)(`div`, {
            className: `mt-4`,
            children: [
              (0, w.jsxs)(`label`, {
                className: `flex cursor-pointer items-start gap-3 text-[13px] leading-[1.6] text-white/60`,
                children: [
                  (0, w.jsx)(`input`, {
                    type: `checkbox`,
                    checked: n.consent,
                    onChange: u(`consent`),
                    className: `mt-0.5 h-4 w-4 shrink-0 accent-[#F7B63A]`,
                  }),
                  `I agree to be contacted about my quote request.`,
                ],
              }),
              i.consent
                ? (0, w.jsx)(`p`, {
                    className: `mt-1.5 text-[12px] text-neon-red`,
                    children: i.consent,
                  })
                : null,
            ],
          }),
          (0, w.jsxs)(`div`, {
            className: `mt-6`,
            children: [
              c
                ? (0, w.jsxs)(`p`, {
                    className: `mb-3 rounded-xl border border-neon-red/40 bg-neon-red/10 px-4 py-3 text-[13px] leading-[1.6] text-white/80`,
                    children: [
                      c,
                      ` `,
                      (0, w.jsx)(`a`, {
                        href: du,
                        className: `font-semibold text-gold`,
                        children: uu,
                      }),
                    ],
                  })
                : null,
              (0, w.jsx)(Ru, {
                type: `submit`,
                size: `lg`,
                disabled: o === `submitting`,
                className: `w-full`,
                children:
                  o === `submitting`
                    ? (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(`span`, {
                            className: `h-4 w-4 animate-spin rounded-full border-2 border-night/40 border-t-night`,
                            "aria-hidden": `true`,
                          }),
                          `Sending...`,
                        ],
                      })
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          `Request my free quote`,
                          (0, w.jsx)(Il, {
                            className: `h-4 w-4`,
                            "aria-hidden": `true`,
                          }),
                        ],
                      }),
              }),
              (0, w.jsx)(`p`, {
                className: `mt-3 text-center text-[12px] text-white/40`,
                children: `Free quote. No pressure, no obligation.`,
              }),
            ],
          }),
        ],
      });
}
var qu = [
  {
    src: `/images/photo-a.webp`,
    alt: `A home at night with warm white lights tracing the roofline.`,
    category: `permanent`,
  },
  {
    src: `/images/photo-b.webp`,
    alt: `Warm white Christmas lights along the roofline of a home, with a wreath on the front.`,
    category: `christmas`,
  },
  {
    src: `/images/photo-c.webp`,
    alt: `A brick home at night with colorful Christmas lights outlining the roof and a lit tree in the yard.`,
    category: `christmas`,
  },
  {
    src: `/images/photo-d.webp`,
    alt: `A two-story home outlined in red, green, blue and white lights, with a lit candy cane pole in the front yard.`,
    category: `christmas`,
  },
  {
    src: `/images/photo-e.webp`,
    alt: `A home with red, white and blue Christmas lights running along every gable.`,
    category: `christmas`,
  },
  {
    src: `/images/photo-install.webp`,
    alt: `A ladder set against the roof of a home during a daytime permanent lighting installation.`,
    category: `permanent`,
  },
];
export {
  oe as $,
  zl as A,
  sr as B,
  du as C,
  Ul as D,
  Wl as E,
  Z as F,
  A as G,
  Sn as H,
  ja as I,
  ye as J,
  M as K,
  ka as L,
  Il as M,
  Q as N,
  Vl as O,
  jl as P,
  ce as Q,
  ur as R,
  uu as S,
  cu as T,
  F as U,
  Bn as V,
  j as W,
  ve as X,
  E as Y,
  _e as Z,
  Cu as _,
  zu as a,
  fu as b,
  Nu as c,
  Eu as d,
  Tu as f,
  bu as g,
  vu as h,
  Bu as i,
  Rl as j,
  Bl as k,
  Au as l,
  _u as m,
  Ku as n,
  Ru as o,
  xu as p,
  D as q,
  Vu as r,
  Pu as s,
  qu as t,
  wu as u,
  Su as v,
  mu as w,
  pu as x,
  yu as y,
  fr as z,
};
