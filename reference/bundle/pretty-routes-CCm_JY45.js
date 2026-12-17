import {
  $ as e,
  A as t,
  B as n,
  C as r,
  D as i,
  F as a,
  G as o,
  H as s,
  I as ee,
  J as c,
  K as l,
  L as u,
  M as d,
  N as f,
  O as te,
  P as ne,
  Q as re,
  R as p,
  S as ie,
  T as m,
  U as ae,
  V as oe,
  W as h,
  X as se,
  Y as ce,
  Z as le,
  _ as g,
  a as _,
  b as v,
  c as ue,
  d as y,
  f as b,
  g as x,
  h as de,
  i as fe,
  j as pe,
  k as S,
  l as me,
  m as C,
  n as he,
  o as w,
  p as T,
  q as ge,
  r as E,
  s as _e,
  t as ve,
  u as D,
  v as O,
  w as ye,
  x as k,
  y as A,
  z as j,
} from "./gallery-BuY5eQQl.js";
import { f as be, g as xe, n as M, o as Se } from "./index-DKQYErWN.js";
import { n as Ce, t as we } from "./PermanentBlock-g6jtpSZh.js";
function N(e, t) {
  let n,
    r = () => {
      let { currentTime: r } = t,
        i = (r === null ? 0 : r.value) / 100;
      (n !== i && e(i), (n = i));
    };
  return (o.update(r, !0), () => h(r));
}
var P = new WeakMap(),
  F;
function Te(e, t) {
  if (t) {
    let { inlineSize: e, blockSize: n } = t[0];
    return { width: e, height: n };
  }
  return e instanceof SVGElement && `getBBox` in e
    ? e.getBBox()
    : { width: e.offsetWidth, height: e.offsetHeight };
}
function Ee({ target: e, contentRect: t, borderBoxSize: n }) {
  var r;
  (r = P.get(e)) == null ||
    r.forEach((r) => {
      r({
        target: e,
        contentSize: t,
        get size() {
          return Te(e, n);
        },
      });
    });
}
function De(e) {
  e.forEach(Ee);
}
function Oe() {
  typeof ResizeObserver < `u` && (F = new ResizeObserver(De));
}
function ke(e, t) {
  F || Oe();
  let n = oe(e);
  return (
    n.forEach((e) => {
      let n = P.get(e);
      (n || ((n = new Set()), P.set(e, n)), n.add(t), F?.observe(e));
    }),
    () => {
      n.forEach((e) => {
        let n = P.get(e);
        (n?.delete(t), n?.size || F?.unobserve(e));
      });
    }
  );
}
var I = new Set(),
  L;
function Ae() {
  ((L = () => {
    let e = { width: window.innerWidth, height: window.innerHeight },
      t = { target: window, size: e, contentSize: e };
    I.forEach((e) => e(t));
  }),
    window.addEventListener(`resize`, L));
}
function je(e) {
  return (
    I.add(e),
    L || Ae(),
    () => {
      (I.delete(e), !I.size && L && (L = void 0));
    }
  );
}
function Me(e, t) {
  return typeof e == `function` ? je(e) : ke(e, t);
}
var Ne = 50,
  R = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0,
  }),
  Pe = () => ({ time: 0, x: R(), y: R() }),
  Fe = {
    x: { length: `Width`, position: `Left` },
    y: { length: `Height`, position: `Top` },
  };
function Ie(e, t, r, i) {
  let a = r[t],
    { length: o, position: s } = Fe[t],
    ee = a.current,
    c = r.time;
  ((a.current = e[`scroll${s}`]),
    (a.scrollLength = e[`scroll${o}`] - e[`client${o}`]),
    (a.offset.length = 0),
    (a.offset[0] = 0),
    (a.offset[1] = a.scrollLength),
    (a.progress = ge(0, a.scrollLength, a.current)));
  let l = i - c;
  a.velocity = l > Ne ? 0 : n(a.current - ee, l);
}
function Le(e, t, n) {
  (Ie(e, `x`, t, n), Ie(e, `y`, t, n), (t.time = n));
}
function Re(e, t) {
  let n = { x: 0, y: 0 },
    r = e;
  for (; r && r !== t;)
    if (r instanceof HTMLElement)
      ((n.x += r.offsetLeft), (n.y += r.offsetTop), (r = r.offsetParent));
    else if (r.tagName === `svg`) {
      let e = r.getBoundingClientRect();
      r = r.parentElement;
      let t = r.getBoundingClientRect();
      ((n.x += e.left - t.left), (n.y += e.top - t.top));
    } else if (r instanceof SVGGraphicsElement) {
      let { x: e, y: t } = r.getBBox();
      ((n.x += e), (n.y += t));
      let i = null,
        a = r.parentNode;
      for (; !i;) (a.tagName === `svg` && (i = a), (a = r.parentNode));
      r = i;
    } else break;
  return n;
}
var z = { start: 0, center: 0.5, end: 1 };
function B(e, t, n = 0) {
  let r = 0;
  if ((e in z && (e = z[e]), typeof e == `string`)) {
    let t = parseFloat(e);
    e.endsWith(`px`)
      ? (r = t)
      : e.endsWith(`%`)
        ? (e = t / 100)
        : e.endsWith(`vw`)
          ? (r = (t / 100) * document.documentElement.clientWidth)
          : e.endsWith(`vh`)
            ? (r = (t / 100) * document.documentElement.clientHeight)
            : (e = t);
  }
  return (typeof e == `number` && (r = t * e), n + r);
}
var ze = [0, 0];
function Be(e, t, n, r) {
  let i = Array.isArray(e) ? e : ze,
    a = 0,
    o = 0;
  return (
    typeof e == `number`
      ? (i = [e, e])
      : typeof e == `string` &&
        ((e = e.trim()),
        (i = e.includes(` `) ? e.split(` `) : [e, z[e] ? e : `0`])),
    (a = B(i[0], n, r)),
    (o = B(i[1], t)),
    a - o
  );
}
var Ve = {
    Enter: [
      [0, 1],
      [1, 1],
    ],
    Exit: [
      [0, 0],
      [1, 0],
    ],
    Any: [
      [1, 0],
      [0, 1],
    ],
    All: [
      [0, 0],
      [1, 1],
    ],
  },
  He = { x: 0, y: 0 };
function Ue(e) {
  return `getBBox` in e && e.tagName !== `svg`
    ? e.getBBox()
    : { width: e.clientWidth, height: e.clientHeight };
}
function We(e, t, n) {
  let { offset: r = Ve.All } = n,
    { target: i = e, axis: a = `y` } = n,
    o = a === `y` ? `height` : `width`,
    s = i === e ? He : Re(i, e),
    c = i === e ? { width: e.scrollWidth, height: e.scrollHeight } : Ue(i),
    l = { width: e.clientWidth, height: e.clientHeight };
  t[a].offset.length = 0;
  let d = !t[a].interpolate,
    f = r.length;
  for (let e = 0; e < f; e++) {
    let n = Be(r[e], l[o], c[o], s[a]);
    (!d && n !== t[a].interpolatorOffsets[e] && (d = !0), (t[a].offset[e] = n));
  }
  (d &&
    ((t[a].interpolate = u(t[a].offset, ee(r), { clamp: !1 })),
    (t[a].interpolatorOffsets = [...t[a].offset])),
    (t[a].progress = ae(0, 1, t[a].interpolate(t[a].current))));
}
function Ge(e, t = e, n) {
  if (((n.x.targetOffset = 0), (n.y.targetOffset = 0), t !== e)) {
    let r = t;
    for (; r && r !== e;)
      ((n.x.targetOffset += r.offsetLeft),
        (n.y.targetOffset += r.offsetTop),
        (r = r.offsetParent));
  }
  ((n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth),
    (n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight),
    (n.x.containerLength = e.clientWidth),
    (n.y.containerLength = e.clientHeight));
}
function Ke(e, t, n, r = {}) {
  return {
    measure: () => Ge(e, r.target, n),
    update: (t) => {
      (Le(e, n, t), (r.offset || r.target) && We(e, n, r));
    },
    notify: () => t(n),
  };
}
var V = new WeakMap(),
  H = new WeakMap(),
  U = new WeakMap(),
  W = (e) => (e === document.documentElement ? window : e);
function G(e, { container: t = document.documentElement, ...n } = {}) {
  let r = U.get(t);
  r || ((r = new Set()), U.set(t, r));
  let i = Ke(t, e, Pe(), n);
  if ((r.add(i), !V.has(t))) {
    let e = () => {
        for (let e of r) e.measure();
      },
      n = () => {
        for (let e of r) e.update(l.timestamp);
      },
      i = () => {
        for (let e of r) e.notify();
      },
      a = () => {
        (o.read(e, !1, !0), o.read(n, !1, !0), o.update(i, !1, !0));
      };
    V.set(t, a);
    let s = W(t);
    (window.addEventListener(`resize`, a, { passive: !0 }),
      t !== document.documentElement && H.set(t, Me(t, a)),
      s.addEventListener(`scroll`, a, { passive: !0 }));
  }
  let a = V.get(t);
  return (
    o.read(a, !1, !0),
    () => {
      var e;
      h(a);
      let n = U.get(t);
      if (!n || (n.delete(i), n.size)) return;
      let r = V.get(t);
      (V.delete(t),
        r &&
          (W(t).removeEventListener(`scroll`, r),
          (e = H.get(t)) == null || e(),
          window.removeEventListener(`resize`, r)));
    }
  );
}
function qe({ source: e, container: t, axis: n = `y` }) {
  e && (t = e);
  let r = { value: 0 };
  return {
    currentTime: r,
    cancel: G(
      (e) => {
        r.value = e[n].progress * 100;
      },
      { container: t, axis: n },
    ),
  };
}
var K = new Map();
function q({
  source: e,
  container: t = document.documentElement,
  axis: n = `y`,
} = {}) {
  (e && (t = e), K.has(t) || K.set(t, {}));
  let r = K.get(t);
  return (
    r[n] ||
      (r[n] = s()
        ? new ScrollTimeline({ source: t, axis: n })
        : qe({ source: t, axis: n })),
    r[n]
  );
}
function Je(e) {
  return e.length === 2;
}
function J(e) {
  return e && (e.target || e.offset);
}
function Ye(e, t) {
  return Je(e) || J(t)
    ? G((n) => {
        e(n[t.axis].progress, n);
      }, t)
    : N(e, q(t));
}
function Xe(e, t) {
  if ((e.flatten(), J(t)))
    return (
      e.pause(),
      G((n) => {
        e.time = e.duration * n[t.axis].progress;
      }, t)
    );
  {
    let n = q(t);
    return e.attachTimeline
      ? e.attachTimeline(
          n,
          (e) => (
            e.pause(),
            N((t) => {
              e.time = e.duration * t;
            }, n)
          ),
        )
      : ce;
  }
}
function Ze(e, { axis: t = `y`, ...n } = {}) {
  let r = { axis: t, ...n };
  return typeof e == `function` ? Ye(e, r) : Xe(e, r);
}
var Y = xe(be(), 1);
function X(e, t) {
  c(
    !(t && !t.current),
    `You have defined a ${e} options but the provided ref is not yet hydrated, probably because it's defined higher up the tree. Try calling useScroll() in the same component as the ref, or setting its \`layoutEffect: false\` option.`,
  );
}
var Qe = () => ({
  scrollX: j(0),
  scrollY: j(0),
  scrollXProgress: j(0),
  scrollYProgress: j(0),
});
function $e({ container: t, target: n, layoutEffect: r = !0, ...i } = {}) {
  let a = e(Qe);
  return (
    (r ? le : Y.useEffect)(
      () => (
        X(`target`, n),
        X(`container`, t),
        Ze(
          (e, { x: t, y: n }) => {
            (a.scrollX.set(t.current),
              a.scrollXProgress.set(t.progress),
              a.scrollY.set(n.current),
              a.scrollYProgress.set(n.progress));
          },
          {
            ...i,
            container: t?.current || void 0,
            target: n?.current || void 0,
          },
        )
      ),
      [t, n, JSON.stringify(i.offset)],
    ),
    a
  );
}
function et(t) {
  let n = e(() => j(t)),
    { isStatic: r } = (0, Y.useContext)(re);
  if (r) {
    let [, e] = (0, Y.useState)(t);
    (0, Y.useEffect)(() => n.on(`change`, e), []);
  }
  return n;
}
function tt(e, t) {
  let n = et(t()),
    r = () => n.set(t());
  return (
    r(),
    le(() => {
      let t = () => o.preRender(r, !1, !0),
        n = e.map((e) => e.on(`change`, t));
      return () => {
        (n.forEach((e) => e()), h(r));
      };
    }),
    n
  );
}
var nt = (e) => e && typeof e == `object` && e.mix,
  rt = (e) => (nt(e) ? e.mix : void 0);
function it(...e) {
  let t = !Array.isArray(e[0]),
    n = t ? 0 : -1,
    r = e[0 + n],
    i = e[1 + n],
    a = e[2 + n],
    o = e[3 + n],
    s = u(i, a, { mixer: rt(a[0]), ...o });
  return t ? s(r) : s;
}
function at(e) {
  ((p.current = []), e());
  let t = tt(p.current, e);
  return ((p.current = void 0), t);
}
function ot(e, t, n, r) {
  if (typeof e == `function`) return at(e);
  let i = typeof t == `function` ? t : it(t, n, r);
  return Array.isArray(e) ? Z(e, i) : Z([e], ([e]) => i(e));
}
function Z(t, n) {
  let r = e(() => []);
  return tt(t, () => {
    r.length = 0;
    let e = t.length;
    for (let n = 0; n < e; n++) r[n] = t[n].get();
    return n(r);
  });
}
var st = f(`Check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
  ct = f(`MapPin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  lt = f(`Play`, [
    [`polygon`, { points: `6 3 20 12 6 21 6 3`, key: `1oa8hb` }],
  ]),
  ut = f(`Star`, [
    [
      `path`,
      {
        d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,
        key: `r04s7s`,
      },
    ],
  ]),
  dt = f(`Sun`, [
    [`circle`, { cx: `12`, cy: `12`, r: `4`, key: `4exip2` }],
    [`path`, { d: `M12 2v2`, key: `tus03m` }],
    [`path`, { d: `M12 20v2`, key: `1lh1kg` }],
    [`path`, { d: `m4.93 4.93 1.41 1.41`, key: `149t6j` }],
    [`path`, { d: `m17.66 17.66 1.41 1.41`, key: `ptbguv` }],
    [`path`, { d: `M2 12h2`, key: `1t8f8n` }],
    [`path`, { d: `M20 12h2`, key: `1q8mjw` }],
    [`path`, { d: `m6.34 17.66-1.41 1.41`, key: `1m8zz5` }],
    [`path`, { d: `m19.07 4.93-1.41 1.41`, key: `1shlcs` }],
  ]),
  ft = f(`Volume2`, [
    [
      `path`,
      {
        d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
        key: `uqj9uw`,
      },
    ],
    [`path`, { d: `M16 9a5 5 0 0 1 0 6`, key: `1q6k2b` }],
    [`path`, { d: `M19.364 18.364a9 9 0 0 0 0-12.728`, key: `ijwkga` }],
  ]),
  pt = f(`VolumeX`, [
    [
      `path`,
      {
        d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
        key: `uqj9uw`,
      },
    ],
    [`line`, { x1: `22`, x2: `16`, y1: `9`, y2: `15`, key: `1ewh16` }],
    [`line`, { x1: `16`, x2: `22`, y1: `9`, y2: `15`, key: `5ykzw1` }],
  ]),
  Q = Se(),
  mt = `#F7B63A`,
  ht = `drop-shadow(0 0 4px rgba(247,182,58,0.95)) drop-shadow(0 0 14px rgba(247,182,58,0.6)) drop-shadow(0 0 34px rgba(247,182,58,0.35))`;
function gt() {
  let e = ne(),
    t = (t, n) =>
      e
        ? { initial: { pathLength: 1, opacity: 1 } }
        : {
            initial: { pathLength: 0, opacity: 0 },
            animate: { pathLength: 1, opacity: 1 },
            transition: { duration: n, delay: t, ease: `easeInOut` },
          };
  return (0, Q.jsx)(`svg`, {
    "aria-hidden": `true`,
    viewBox: `-20 -20 360 220`,
    className: `w-[210px] sm:w-[290px] lg:w-[350px]`,
    style: { filter: ht },
    children: (0, Q.jsxs)(a.g, {
      animate: e ? void 0 : { opacity: [1, 0.72, 1] },
      transition: e
        ? void 0
        : { duration: 4.5, delay: 2, repeat: 1 / 0, ease: `easeInOut` },
      children: [
        (0, Q.jsx)(a.path, {
          d: `M24 150 L160 36 L296 150`,
          fill: `none`,
          stroke: mt,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          ...t(0.15, 1.6),
        }),
        (0, Q.jsx)(a.path, {
          d: `M210 78 L210 48 L246 48 L246 108`,
          fill: `none`,
          stroke: mt,
          strokeWidth: `3`,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          ...t(1.1, 0.8),
        }),
      ],
    }),
  });
}
var _t = [
  { left: `7%`, top: `20%`, color: `#2147FF`, size: 3, dur: 4.6, delay: 0 },
  { left: `14%`, top: `34%`, color: `#A31FE0`, size: 2, dur: 5.4, delay: 1.2 },
  { left: `21%`, top: `15%`, color: `#FFD21F`, size: 2, dur: 4.2, delay: 2.1 },
  { left: `28%`, top: `46%`, color: `#FFFFFF`, size: 2, dur: 6, delay: 0.6 },
  { left: `36%`, top: `12%`, color: `#FF2B2B`, size: 3, dur: 5, delay: 1.8 },
  { left: `45%`, top: `30%`, color: `#2147FF`, size: 2, dur: 4.8, delay: 3 },
  { left: `56%`, top: `14%`, color: `#FFD21F`, size: 2, dur: 5.6, delay: 0.9 },
  { left: `64%`, top: `38%`, color: `#A31FE0`, size: 3, dur: 4.4, delay: 2.4 },
  { left: `72%`, top: `19%`, color: `#FFFFFF`, size: 2, dur: 5.2, delay: 1.5 },
  { left: `81%`, top: `32%`, color: `#FF2B2B`, size: 2, dur: 4.9, delay: 0.3 },
  { left: `89%`, top: `16%`, color: `#2147FF`, size: 3, dur: 5.8, delay: 2.7 },
  { left: `93%`, top: `44%`, color: `#FFD21F`, size: 2, dur: 4.5, delay: 1.1 },
];
function vt() {
  return (0, Q.jsx)(`div`, {
    "aria-hidden": `true`,
    className: `pointer-events-none absolute inset-0 overflow-hidden`,
    children: _t.map((e, t) =>
      (0, Q.jsx)(
        `span`,
        {
          className: `absolute`,
          style: {
            left: e.left,
            top: e.top,
            animation: `dot-drift ${14 + (t % 4) * 3}s ease-in-out ${e.delay}s infinite`,
          },
          children: (0, Q.jsx)(`span`, {
            className: `block rounded-full`,
            style: {
              width: e.size,
              height: e.size,
              backgroundColor: e.color,
              boxShadow: `0 0 8px ${e.color}, 0 0 16px ${e.color}`,
              animation: `twinkle ${e.dur}s ease-in-out ${e.delay}s infinite`,
            },
          }),
        },
        `${e.left}-${e.top}`,
      ),
    ),
  });
}
var yt = [st, dt, ct];
function bt() {
  let e = ne(),
    t = (t) =>
      e
        ? { initial: { opacity: 1 } }
        : {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: t, ease: `easeOut` },
          };
  return (0, Q.jsxs)(`section`, {
    className: `relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-night px-4 pb-20 pt-28 text-center sm:px-6`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-0`,
        style: {
          background: `radial-gradient(60% 48% at 50% 44%, rgba(33,71,255,0.22) 0%, rgba(33,71,255,0.07) 42%, rgba(8,8,10,0) 72%)`,
        },
      }),
      (0, Q.jsx)(vt, {}),
      (0, Q.jsxs)(`div`, {
        className: `relative z-10 flex w-full max-w-[820px] flex-col items-center`,
        children: [
          (0, Q.jsx)(gt, {}),
          (0, Q.jsxs)(a.h1, {
            ...t(0.5),
            className: `mt-7 font-heading text-[42px] font-extrabold leading-[1.04] tracking-[-0.02em] sm:text-[58px] lg:text-[82px]`,
            children: [
              C.headline,
              ` `,
              (0, Q.jsx)(`span`, {
                className: `glow-flicker text-gold text-glow-gold`,
                children: C.glowWord,
              }),
            ],
          }),
          (0, Q.jsx)(a.p, {
            ...t(0.62),
            className: `mt-2 font-script text-[30px] leading-none text-white/90 md:text-[38px]`,
            children: C.kicker,
          }),
          (0, Q.jsx)(a.p, {
            ...t(0.78),
            className: `mt-6 max-w-[52ch] text-[16px] leading-[1.65] text-white/85 lg:text-[18px]`,
            children: C.subline,
          }),
          (0, Q.jsxs)(a.div, {
            ...t(0.9),
            className: `mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center`,
            children: [
              (0, Q.jsx)(w, {
                href: C.primary.href,
                size: `lg`,
                className: `w-full sm:w-auto`,
                children: C.primary.label,
              }),
              (0, Q.jsx)(w, {
                href: C.secondary.href,
                variant: `ghost`,
                size: `lg`,
                className: `w-full sm:w-auto`,
                children: C.secondary.label,
              }),
            ],
          }),
          (0, Q.jsx)(a.ul, {
            ...t(1.02),
            className: `mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[13px] text-white/75 sm:text-[14px]`,
            children: C.trust.map((e, t) => {
              let n = yt[t] || st;
              return (0, Q.jsxs)(
                `li`,
                {
                  className: `flex items-center gap-2`,
                  children: [
                    t > 0
                      ? (0, Q.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `mr-3 hidden h-3 w-px bg-white/20 sm:block`,
                        })
                      : null,
                    (0, Q.jsx)(n, {
                      className: `h-4 w-4 text-gold`,
                      "aria-hidden": `true`,
                    }),
                    e,
                  ],
                },
                e,
              );
            }),
          }),
        ],
      }),
    ],
  });
}
function xt() {
  let e = (0, Q.jsx)(`div`, {
    className: `flex shrink-0 items-center`,
    children: de.map((e) =>
      (0, Q.jsxs)(
        `span`,
        {
          className: `flex items-center whitespace-nowrap`,
          children: [
            (0, Q.jsx)(`span`, {
              className: `px-5 text-[11px] font-medium uppercase tracking-[0.24em] text-white/45 sm:text-[12px]`,
              children: e,
            }),
            (0, Q.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `text-[11px] text-gold`,
              children: `✦`,
            }),
          ],
        },
        e,
      ),
    ),
  });
  return (0, Q.jsx)(`div`, {
    className: `group relative overflow-hidden border-y border-white/5 bg-[#0b0b0e] py-3.5`,
    children: (0, Q.jsxs)(`div`, {
      className: `marquee-track flex w-max group-hover:[animation-play-state:paused]`,
      children: [e, e],
    }),
  });
}
var St = { christmas: `/christmas-lighting`, permanent: `/permanent-lighting` };
function Ct() {
  return (0, Q.jsxs)(`section`, {
    id: `services`,
    className: `relative overflow-hidden bg-night py-16 md:py-24 lg:py-32`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-neon-blue/12 blur-[130px]`,
      }),
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-neon-red/10 blur-[130px]`,
      }),
      (0, Q.jsxs)(`div`, {
        className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
        children: [
          (0, Q.jsx)(_, { eyebrow: A.eyebrow, title: A.title }),
          (0, Q.jsx)(`div`, {
            className: `mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8`,
            children: A.cards.map((e, t) =>
              (0, Q.jsxs)(
                a.article,
                {
                  initial: { opacity: 0, x: t === 0 ? -40 : 40 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: !0, margin: `-80px` },
                  transition: {
                    duration: 0.7,
                    delay: t * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  className: `card-night card-lift group relative overflow-hidden`,
                  children: [
                    (0, Q.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r ${e.accent === `blue` ? `from-neon-blue to-neon-purple` : `from-gold to-neon-yellow`}`,
                    }),
                    (0, Q.jsx)(`div`, {
                      className: `relative aspect-[4/3] overflow-hidden`,
                      children: (0, Q.jsx)(m, {
                        src: e.image,
                        alt: e.alt,
                        loading: `lazy`,
                        width: 1200,
                        height: 900,
                        className: `h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]`,
                      }),
                    }),
                    (0, Q.jsxs)(`div`, {
                      className: `p-6 sm:p-8`,
                      children: [
                        (0, Q.jsx)(`h3`, {
                          className: `font-heading text-[21px] font-bold leading-[1.2] lg:text-[26px]`,
                          children: e.title,
                        }),
                        (0, Q.jsx)(`p`, {
                          className: `mt-3 max-w-[46ch] text-[16px] leading-[1.65] text-white/70`,
                          children: e.text,
                        }),
                        (0, Q.jsxs)(M, {
                          to: St[e.id],
                          className: `mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-gold transition-colors hover:text-white`,
                          children: [
                            e.cta,
                            (0, Q.jsx)(d, {
                              className: `h-4 w-4 transition-transform duration-200 group-hover:translate-x-1`,
                              "aria-hidden": `true`,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                e.id,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function wt({ onChoose: e }) {
  let t = (0, Y.useRef)(null),
    { scrollYProgress: n } = $e({
      target: t,
      offset: [`start end`, `end start`],
    }),
    r = ot(n, [0, 1], [60, -60]);
  return (0, Q.jsxs)(`section`, {
    id: `permanent`,
    ref: t,
    className: `relative overflow-hidden bg-[#0D0D12] py-16 md:py-24 lg:py-32`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `neon-strip absolute inset-x-0 top-0 h-[2px]`,
      }),
      (0, Q.jsx)(a.div, {
        "aria-hidden": `true`,
        style: { y: r },
        className: `pointer-events-none absolute -top-20 left-1/4 h-[520px] w-[70%] rounded-full bg-gradient-to-r from-neon-purple/8 to-neon-blue/8 blur-[140px]`,
      }),
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-gold/5 blur-[130px]`,
      }),
      (0, Q.jsxs)(`div`, {
        className: `relative mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12`,
        children: [
          (0, Q.jsx)(`div`, {
            className: `lg:col-span-4`,
            children: (0, Q.jsxs)(`div`, {
              className: `lg:sticky lg:top-24`,
              children: [
                (0, Q.jsx)(_, {
                  eyebrow: x.eyebrow,
                  title: x.title,
                  lead: x.lead,
                }),
                (0, Q.jsx)(`div`, {
                  className: `mt-8`,
                  children: (0, Q.jsxs)(w, {
                    as: M,
                    to: `/permanent-lighting`,
                    size: `lg`,
                    className: `w-full sm:w-auto`,
                    children: [
                      x.cta,
                      (0, Q.jsx)(d, {
                        className: `h-4 w-4`,
                        "aria-hidden": `true`,
                      }),
                    ],
                  }),
                }),
              ],
            }),
          }),
          (0, Q.jsxs)(`div`, {
            className: `lg:col-span-8`,
            children: [
              (0, Q.jsx)(`div`, {
                className: `grid gap-4 sm:grid-cols-2`,
                children: x.blocks.map((e, t) =>
                  e.id === `colors`
                    ? (0, Q.jsx)(Ce, { block: e }, e.id)
                    : (0, Q.jsx)(
                        a.div,
                        {
                          initial: { opacity: 0, y: 32 },
                          whileInView: { opacity: 1, y: 0 },
                          viewport: { once: !0, margin: `-80px` },
                          transition: {
                            duration: 0.6,
                            delay: Math.min(t, 5) * 0.09,
                          },
                          children: (0, Q.jsx)(we, { block: e }),
                        },
                        e.id,
                      ),
                ),
              }),
              (0, Q.jsxs)(`div`, {
                className: `mt-10`,
                children: [
                  (0, Q.jsx)(`h3`, {
                    className: `mb-3 font-heading text-[19px] font-bold`,
                    children: `Permanent lighting questions`,
                  }),
                  (0, Q.jsx)(E, { items: x.miniFaq }),
                ],
              }),
              (0, Q.jsx)(`div`, {
                className: `mt-8`,
                children: (0, Q.jsx)(w, {
                  as: M,
                  to: `/permanent-lighting`,
                  variant: `outline`,
                  size: `md`,
                  children: `Ask about permanent lighting`,
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Tt = [];
function Et({ video: e }) {
  let t = (0, Y.useRef)(null),
    n = (0, Y.useRef)(null),
    [r, i] = (0, Y.useState)(!0);
  return (
    (0, Y.useEffect)(() => {
      if (!e?.src || !t.current) return;
      let r = new IntersectionObserver(
        ([e]) => {
          let t = n.current;
          t &&
            (e.intersectionRatio >= 0.6 ? t.play().catch(() => {}) : t.pause());
        },
        { threshold: [0, 0.6, 1] },
      );
      return (r.observe(t.current), () => r.disconnect());
    }, [e]),
    (0, Q.jsx)(`div`, {
      ref: t,
      className: `relative w-[240px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-black sm:w-[280px]`,
      style: { aspectRatio: `9 / 16` },
      children: e?.src
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(`video`, {
                ref: n,
                src: e.src,
                poster: e.poster,
                muted: r,
                loop: !0,
                playsInline: !0,
                preload: `none`,
                className: `h-full w-full object-cover`,
              }),
              (0, Q.jsx)(`button`, {
                type: `button`,
                onClick: () => i(!r),
                "aria-label": r ? `Unmute video` : `Mute video`,
                className: `absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:text-gold`,
                children: r
                  ? (0, Q.jsx)(pt, { className: `h-4 w-4` })
                  : (0, Q.jsx)(ft, { className: `h-4 w-4` }),
              }),
              (0, Q.jsx)(`p`, {
                className: `absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-14 pt-8 text-[13px] text-white/80`,
                children: e.title,
              }),
            ],
          })
        : e?.facebookUrl
          ? (0, Q.jsx)(`iframe`, {
              src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(e.facebookUrl)}&show_text=false&width=280&height=498`,
              title: e.title || `Project video`,
              className: `h-full w-full`,
              style: { border: 0 },
              scrolling: `no`,
              loading: `lazy`,
              allow: `autoplay; encrypted-media; picture-in-picture`,
              allowFullScreen: !0,
            })
          : e?.poster
            ? (0, Q.jsx)(`a`, {
                href:
                  e.facebookUrl || `https://www.facebook.com/share/1EENhw67CX/`,
                target: `_blank`,
                rel: `noreferrer`,
                className: `block h-full w-full`,
                children: (0, Q.jsx)(m, {
                  src: e.poster,
                  alt: e.title || `Project video`,
                  className: `h-full w-full object-cover`,
                }),
              })
            : (0, Q.jsxs)(`a`, {
                href: k,
                target: `_blank`,
                rel: `noreferrer`,
                className: `flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-surface2 to-night px-6 text-center transition-colors hover:from-surface2`,
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/70 text-gold shadow-[0_0_30px_-6px_rgba(247,182,58,0.6)]`,
                    children: (0, Q.jsx)(lt, {
                      className: `ml-0.5 h-5 w-5`,
                      "aria-hidden": `true`,
                    }),
                  }),
                  (0, Q.jsx)(`p`, {
                    className: `text-[13px] uppercase tracking-[0.16em] text-white/50`,
                    children: `Watch on Facebook`,
                  }),
                ],
              }),
    })
  );
}
function Dt() {
  let e = Tt.length
    ? Tt
    : [
        { title: `Video coming soon` },
        { title: `Video coming soon` },
        { title: `Video coming soon` },
      ];
  return (0, Q.jsxs)(`div`, {
    className: `mt-14`,
    children: [
      (0, Q.jsxs)(`div`, {
        className: `flex flex-wrap items-end justify-between gap-4`,
        children: [
          (0, Q.jsx)(`h3`, {
            className: `font-heading text-[21px] font-bold lg:text-[26px]`,
            children: `Watch our work`,
          }),
          (0, Q.jsx)(`p`, {
            className: `text-[13px] text-white/45`,
            children: `Real installs from around the metro.`,
          }),
        ],
      }),
      (0, Q.jsx)(`div`, {
        className: `mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`,
        children: e.map((e, t) =>
          (0, Q.jsx)(
            Et,
            { video: e.src || e.poster ? e : null },
            `${e.title}-${t}`,
          ),
        ),
      }),
      (0, Q.jsx)(`div`, {
        className: `mt-2`,
        children: (0, Q.jsx)(w, {
          href: k,
          target: `_blank`,
          rel: `noreferrer`,
          variant: `outline`,
          size: `sm`,
          children: `More on Facebook`,
        }),
      }),
    ],
  });
}
function Ot() {
  let [e, t] = (0, Y.useState)(`all`),
    [n, r] = (0, Y.useState)(null),
    i = ve.filter((t) => e === `all` || t.category === e);
  return (0, Q.jsxs)(`section`, {
    id: `gallery`,
    className: `relative overflow-hidden bg-night py-16 md:py-24 lg:py-32`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gold/5 blur-[140px]`,
      }),
      (0, Q.jsxs)(`div`, {
        className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
        children: [
          (0, Q.jsx)(_, { eyebrow: T.eyebrow, title: T.title }),
          (0, Q.jsx)(`div`, {
            className: `mt-8 flex flex-wrap gap-2`,
            children: T.filters.map((n) =>
              (0, Q.jsxs)(
                `button`,
                {
                  type: `button`,
                  onClick: () => t(n.id),
                  className: `relative rounded-full px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors ${e === n.id ? `text-night` : `text-white/60 hover:text-white`}`,
                  children: [
                    e === n.id
                      ? (0, Q.jsx)(a.span, {
                          layoutId: `gallery-tab`,
                          transition: {
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          className: `gold-btn absolute inset-0 -z-0 rounded-full`,
                        })
                      : (0, Q.jsx)(`span`, {
                          className: `absolute inset-0 rounded-full border border-white/12`,
                        }),
                    (0, Q.jsx)(`span`, {
                      className: `relative`,
                      children: n.label,
                    }),
                  ],
                },
                n.id,
              ),
            ),
          }),
          (0, Q.jsxs)(`div`, {
            className: `mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3`,
            children: [
              i.map((t, n) =>
                (0, Q.jsxs)(
                  a.button,
                  {
                    type: `button`,
                    onClick: () => r(n),
                    initial: { opacity: 0, scale: 0.97 },
                    whileInView: { opacity: 1, scale: 1 },
                    viewport: { once: !0, margin: `-40px` },
                    transition: { duration: 0.45, delay: (n % 3) * 0.05 },
                    className: `group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-white/10`,
                    children: [
                      (0, Q.jsx)(m, {
                        src: t.src,
                        alt: t.alt,
                        loading: `lazy`,
                        width: 1200,
                        height: 900,
                        className: `w-full object-cover transition-transform duration-700 group-hover:scale-105`,
                      }),
                      (0, Q.jsx)(`span`, {
                        className: `pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`,
                      }),
                      (0, Q.jsx)(`span`, {
                        className: `pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 text-left text-[13px] font-semibold uppercase tracking-[0.16em] text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100`,
                        children: `View`,
                      }),
                    ],
                  },
                  `${e}-${t.src}`,
                ),
              ),
              null,
            ],
          }),
          (0, Q.jsx)(Dt, {}),
        ],
      }),
      (0, Q.jsx)(se, {
        children:
          n === null
            ? null
            : (0, Q.jsx)(fe, {
                items: i,
                index: n,
                onClose: () => r(null),
                onPrev: () => r((e) => (e === 0 ? i.length - 1 : e - 1)),
                onNext: () => r((e) => (e === i.length - 1 ? 0 : e + 1)),
              }),
      }),
    ],
  });
}
var $ = [];
function kt({ rating: e }) {
  return (0, Q.jsx)(`div`, {
    className: `flex gap-0.5`,
    "aria-label": `${e} out of 5 stars`,
    children: Array.from({ length: 5 }).map((t, n) =>
      (0, Q.jsx)(
        ut,
        {
          className: `h-4 w-4 ${n < e ? `fill-gold text-gold` : `text-white/20`}`,
          "aria-hidden": `true`,
        },
        n,
      ),
    ),
  });
}
function At({ review: e }) {
  let [t, n] = (0, Y.useState)(!1);
  return (0, Q.jsxs)(`article`, {
    className: `card-night flex w-[300px] shrink-0 snap-start flex-col gap-3 p-6 sm:w-[340px]`,
    children: [
      (0, Q.jsxs)(`div`, {
        className: `flex items-center justify-between`,
        children: [
          (0, Q.jsx)(kt, { rating: e.rating }),
          (0, Q.jsxs)(`span`, {
            className: `flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] text-white/50`,
            children: [
              e.platform === `google`
                ? `G`
                : (0, Q.jsx)(S, {
                    className: `h-3 w-3`,
                    "aria-hidden": `true`,
                  }),
              e.platform === `google` ? `Google` : `Facebook`,
            ],
          }),
        ],
      }),
      (0, Q.jsx)(`p`, {
        className: `text-[15px] leading-[1.7] text-white/80 ${t ? `` : `line-clamp-5`}`,
        children: e.text,
      }),
      e.text.length > 180
        ? (0, Q.jsx)(`button`, {
            type: `button`,
            onClick: () => n(!t),
            className: `self-start text-[13px] font-semibold text-gold`,
            children: t ? `Show less` : `Read more`,
          })
        : null,
      (0, Q.jsxs)(`div`, {
        className: `mt-auto pt-2`,
        children: [
          (0, Q.jsx)(`p`, {
            className: `text-[14px] font-semibold text-white`,
            children: e.name,
          }),
          e.date
            ? (0, Q.jsx)(`p`, {
                className: `text-[12px] text-white/40`,
                children: e.date,
              })
            : null,
        ],
      }),
    ],
  });
}
function jt() {
  let e = (0, Y.useRef)(null),
    [n, r] = (0, Y.useState)(!1);
  (0, Y.useEffect)(() => {
    if ($.length < 2) return;
    let t = setInterval(() => {
      let t = e.current;
      t &&
        !n &&
        (t.scrollLeft + t.clientWidth >= t.scrollWidth - 8
          ? t.scrollTo({ left: 0, behavior: `smooth` })
          : t.scrollBy({ left: 360, behavior: `smooth` }));
    }, 5e3);
    return () => clearInterval(t);
  }, [n]);
  let i = (t) => {
    e.current?.scrollBy({ left: t * 360, behavior: `smooth` });
  };
  return (0, Q.jsxs)(`section`, {
    id: `reviews`,
    className: `relative overflow-hidden bg-surface py-16 md:py-24 lg:py-32`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/8 blur-[140px]`,
      }),
      (0, Q.jsxs)(`div`, {
        className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
        children: [
          (0, Q.jsx)(_, { eyebrow: O.eyebrow, title: O.title }),
          $.length === 0
            ? (0, Q.jsx)(`div`, {
                className: `mx-auto mt-10 max-w-[560px]`,
                children: (0, Q.jsxs)(`div`, {
                  className: `card-night relative overflow-hidden p-8 text-center sm:p-10`,
                  children: [
                    (0, Q.jsx)(`div`, {
                      "aria-hidden": `true`,
                      className: `pointer-events-none absolute inset-0 rounded-[24px] border border-gold/20`,
                      style: {
                        boxShadow: `inset 0 0 60px -20px rgba(247,182,58,0.35)`,
                      },
                    }),
                    (0, Q.jsx)(`h3`, {
                      className: `relative font-heading text-[24px] font-extrabold leading-tight lg:text-[28px]`,
                      children: O.emptyTitle,
                    }),
                    (0, Q.jsx)(`p`, {
                      className: `relative mx-auto mt-3 max-w-[40ch] text-[15px] leading-[1.7] text-white/65`,
                      children: O.emptyText,
                    }),
                    (0, Q.jsxs)(`div`, {
                      className: `relative mt-6 flex flex-col justify-center gap-3 sm:flex-row`,
                      children: [
                        null,
                        (0, Q.jsxs)(w, {
                          href: k,
                          target: `_blank`,
                          rel: `noreferrer`,
                          variant: `gold`,
                          size: `md`,
                          children: [
                            (0, Q.jsx)(S, {
                              className: `h-4 w-4`,
                              "aria-hidden": `true`,
                            }),
                            `Review on Facebook`,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              })
            : (0, Q.jsxs)(`div`, {
                className: `mt-10`,
                children: [
                  (0, Q.jsx)(`div`, {
                    ref: e,
                    onMouseEnter: () => r(!0),
                    onMouseLeave: () => r(!1),
                    onTouchStart: () => r(!0),
                    onTouchEnd: () => r(!1),
                    className: `flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`,
                    children: $.map((e, t) =>
                      (0, Q.jsx)(At, { review: e }, `${e.name}-${t}`),
                    ),
                  }),
                  (0, Q.jsxs)(`div`, {
                    className: `mt-4 flex items-center gap-3`,
                    children: [
                      (0, Q.jsx)(`button`, {
                        type: `button`,
                        onClick: () => i(-1),
                        "aria-label": `Previous reviews`,
                        className: `inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-night`,
                        children: (0, Q.jsx)(pe, { className: `h-5 w-5` }),
                      }),
                      (0, Q.jsx)(`button`, {
                        type: `button`,
                        onClick: () => i(1),
                        "aria-label": `Next reviews`,
                        className: `inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-night`,
                        children: (0, Q.jsx)(t, { className: `h-5 w-5` }),
                      }),
                    ],
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
function Mt() {
  return (0, Q.jsx)(`section`, {
    id: `process`,
    className: `relative overflow-hidden bg-night py-16 md:py-24 lg:py-32`,
    children: (0, Q.jsxs)(`div`, {
      className: `mx-auto max-w-[1240px] px-4 sm:px-6`,
      children: [
        (0, Q.jsx)(_, { eyebrow: g.eyebrow, title: g.title }),
        (0, Q.jsxs)(`div`, {
          className: `relative mt-12`,
          children: [
            (0, Q.jsx)(`div`, {
              "aria-hidden": `true`,
              className: `absolute left-0 right-0 top-[46px] hidden md:block`,
              children: (0, Q.jsx)(a.div, {
                className: `h-px origin-left bg-gradient-to-r from-neon-blue via-neon-purple to-gold`,
                initial: { scaleX: 0 },
                whileInView: { scaleX: 1 },
                viewport: { once: !0, margin: `-80px` },
                transition: { duration: 1.2, ease: `easeInOut` },
                style: { boxShadow: `0 0 12px rgba(163,31,224,0.5)` },
              }),
            }),
            (0, Q.jsx)(`div`, {
              className: `grid gap-10 md:grid-cols-3 md:gap-8`,
              children: g.steps.map((e, t) =>
                (0, Q.jsxs)(
                  `div`,
                  {
                    className: `relative pl-14 md:pl-0`,
                    children: [
                      (0, Q.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `absolute left-0 top-0 h-full w-px bg-gradient-to-b from-gold/50 to-transparent md:hidden`,
                      }),
                      (0, Q.jsx)(a.span, {
                        className: `block font-heading text-[64px] font-extrabold leading-none lg:text-[96px]`,
                        style: { WebkitTextStroke: `1.5px #F7B63A` },
                        initial: { color: `rgba(247,182,58,0)` },
                        whileInView: {
                          color: `#F7B63A`,
                          textShadow: `0 0 26px rgba(247,182,58,0.45)`,
                        },
                        viewport: { once: !0, margin: `-80px` },
                        transition: { duration: 0.6, delay: 0.3 + t * 0.35 },
                        children: String(t + 1).padStart(2, `0`),
                      }),
                      (0, Q.jsx)(`h3`, {
                        className: `mt-4 font-heading text-[19px] font-bold leading-snug lg:text-[22px]`,
                        children: e.title,
                      }),
                      (0, Q.jsx)(`p`, {
                        className: `mt-2 max-w-[34ch] text-[15px] leading-[1.7] text-white/65`,
                        children: e.text,
                      }),
                    ],
                  },
                  e.title,
                ),
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
function Nt() {
  return (0, Q.jsxs)(`section`, {
    className: `relative overflow-hidden bg-surface py-16 md:py-24 lg:py-32`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `dots-bg pointer-events-none absolute inset-0`,
      }),
      (0, Q.jsxs)(`div`, {
        className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
        children: [
          (0, Q.jsx)(_, { eyebrow: D.eyebrow, title: D.title }),
          (0, Q.jsx)(a.ul, {
            className: `mt-9 flex flex-wrap gap-2.5`,
            initial: `hidden`,
            whileInView: `show`,
            viewport: { once: !0, margin: `-60px` },
            variants: {
              hidden: {},
              show: { transition: { staggerChildren: 0.05 } },
            },
            children: D.cities.map((e) =>
              (0, Q.jsx)(
                a.li,
                {
                  variants: {
                    hidden: { opacity: 0, scale: 0.9 },
                    show: {
                      opacity: 1,
                      scale: 1,
                      transition: { duration: 0.4 },
                    },
                  },
                  className: `rounded-full border border-white/12 bg-night/60 px-4 py-2.5 text-[13px] font-medium text-white/80 transition-colors hover:border-gold hover:text-white sm:text-[14px]`,
                  children: e,
                },
                e,
              ),
            ),
          }),
          (0, Q.jsx)(`p`, {
            className: `mt-5 text-[14px] text-white/50`,
            children: D.note,
          }),
        ],
      }),
    ],
  });
}
var Pt = [
  {
    q: `What services do you offer?`,
    a: `Custom Christmas lighting and permanent exterior lighting.`,
  },
  { q: `Where do you work?`, a: `Across the Oklahoma City metro.` },
  {
    q: `How do I get a quote?`,
    a: `Fill out the form or call (580) 402-1024. Quotes are free.`,
  },
  {
    q: `Warm white or colorful?`,
    a: `Both. We design around your home and what you like.`,
  },
  {
    q: `Is permanent lighting only for holidays?`,
    a: `No. Use it any night, in any color you choose.`,
  },
  {
    q: `What should I include in a quote request?`,
    a: `Your name, phone, property location, which service you want, and any details about your home.`,
  },
];
function Ft() {
  return (0, Q.jsx)(`section`, {
    id: `faq`,
    className: `bg-night py-16 md:py-24 lg:py-32`,
    children: (0, Q.jsxs)(`div`, {
      className: `mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16`,
      children: [
        (0, Q.jsx)(`div`, {
          className: `lg:col-span-5`,
          children: (0, Q.jsxs)(`div`, {
            className: `lg:sticky lg:top-24`,
            children: [
              (0, Q.jsx)(_, { eyebrow: b.eyebrow, title: b.title }),
              (0, Q.jsx)(`p`, {
                className: `mt-5 max-w-[38ch] text-[15px] leading-[1.7] text-white/60`,
                children: `Still wondering something? Call or text and ask. No pressure, no sales pitch.`,
              }),
            ],
          }),
        }),
        (0, Q.jsx)(`div`, {
          className: `lg:col-span-7`,
          children: (0, Q.jsx)(E, { items: Pt, bordered: !0 }),
        }),
      ],
    }),
  });
}
function It({ interest: e, setInterest: t }) {
  return (0, Q.jsxs)(`section`, {
    id: `contact`,
    className: `relative overflow-hidden bg-[#0D0D12] py-16 md:py-24 lg:py-32`,
    children: [
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-x-0 top-0 h-[180px]`,
        children: (0, Q.jsx)(`svg`, {
          viewBox: `0 0 1200 180`,
          preserveAspectRatio: `none`,
          className: `h-full w-full`,
          children: (0, Q.jsx)(`path`, {
            d: `M0 150 L300 40 L470 150 L560 110 L560 50 L640 50 L640 88 L700 118 L1200 150`,
            fill: `none`,
            stroke: `#F7B63A`,
            strokeOpacity: `0.2`,
            strokeWidth: `1.5`,
          }),
        }),
      }),
      (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gold/12 blur-[150px]`,
      }),
      (0, Q.jsxs)(`div`, {
        className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
        children: [
          (0, Q.jsxs)(`div`, {
            className: `max-w-[720px]`,
            children: [
              (0, Q.jsx)(`p`, {
                className: `text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]`,
                children: y.eyebrow,
              }),
              (0, Q.jsx)(`p`, {
                className: `mt-4 font-script text-[36px] leading-none text-white text-glow-white lg:text-[56px]`,
                children: y.script,
              }),
              (0, Q.jsx)(a.h2, {
                className: `mt-3 font-heading text-[32px] font-extrabold leading-[1.08] tracking-[-0.015em] md:text-[44px] lg:text-[56px]`,
                initial: { opacity: 0, y: 20 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, margin: `-80px` },
                transition: { duration: 0.7 },
                children: y.title,
              }),
            ],
          }),
          (0, Q.jsxs)(`div`, {
            className: `mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8`,
            children: [
              (0, Q.jsx)(a.div, {
                className: `order-2 lg:order-1 lg:col-span-7`,
                initial: { opacity: 0, y: 28 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, margin: `-80px` },
                transition: { duration: 0.7 },
                children: (0, Q.jsx)(he, { interest: e, setInterest: t }),
              }),
              (0, Q.jsxs)(`div`, {
                className: `order-1 flex flex-col gap-5 lg:order-2 lg:col-span-5`,
                children: [
                  (0, Q.jsxs)(`a`, {
                    href: r,
                    className: `group block`,
                    children: [
                      (0, Q.jsxs)(`span`, {
                        className: `flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40`,
                        children: [
                          (0, Q.jsx)(i, {
                            className: `h-3.5 w-3.5 text-gold`,
                            "aria-hidden": `true`,
                          }),
                          `Call or text`,
                        ],
                      }),
                      (0, Q.jsx)(`span`, {
                        className: `mt-1.5 block font-heading text-[32px] font-extrabold leading-none text-gold transition-colors group-hover:text-white sm:text-[40px]`,
                        children: ie,
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(`a`, {
                    href: `mailto:${v}`,
                    className: `group flex items-start gap-3`,
                    children: [
                      (0, Q.jsx)(te, {
                        className: `mt-0.5 h-5 w-5 shrink-0 text-gold`,
                        "aria-hidden": `true`,
                      }),
                      (0, Q.jsxs)(`span`, {
                        children: [
                          (0, Q.jsx)(`span`, {
                            className: `block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40`,
                            children: `Email`,
                          }),
                          (0, Q.jsx)(`span`, {
                            className: `mt-0.5 block break-all text-[15px] text-white/80 transition-colors group-hover:text-white`,
                            children: v,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(w, {
                    href: k,
                    target: `_blank`,
                    rel: `noreferrer`,
                    size: `md`,
                    className: `w-full sm:w-auto`,
                    children: [
                      (0, Q.jsx)(S, {
                        className: `h-4 w-4`,
                        "aria-hidden": `true`,
                      }),
                      `Message us on Facebook`,
                    ],
                  }),
                  (0, Q.jsxs)(`div`, {
                    className: `flex items-start gap-3 border-t border-white/10 pt-5`,
                    children: [
                      (0, Q.jsx)(ct, {
                        className: `mt-0.5 h-5 w-5 shrink-0 text-gold`,
                        "aria-hidden": `true`,
                      }),
                      (0, Q.jsxs)(`p`, {
                        className: `text-[14px] leading-[1.7] text-white/60`,
                        children: [`Serving the `, ye, `.`],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Lt() {
  let [e, t] = (0, Y.useState)(``),
    n = (e) => {
      (t(e),
        document
          .getElementById(`contact`)
          ?.scrollIntoView({ behavior: `smooth` }));
    };
  return (0, Q.jsxs)(`div`, {
    id: `top`,
    className: `min-h-screen bg-night text-white`,
    children: [
      (0, Q.jsx)(me, {}),
      (0, Q.jsxs)(`main`, {
        children: [
          (0, Q.jsx)(bt, {}),
          (0, Q.jsx)(xt, {}),
          (0, Q.jsx)(Ct, { onChoose: n }),
          (0, Q.jsx)(wt, { onChoose: n }),
          (0, Q.jsx)(Ot, {}),
          (0, Q.jsx)(jt, {}),
          (0, Q.jsx)(Mt, {}),
          (0, Q.jsx)(Nt, {}),
          (0, Q.jsx)(Ft, {}),
          (0, Q.jsx)(It, { interest: e, setInterest: t }),
        ],
      }),
      (0, Q.jsx)(ue, {}),
      (0, Q.jsx)(_e, {}),
    ],
  });
}
export { Lt as component };
