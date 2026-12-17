import {
  E as e,
  F as t,
  N as n,
  T as r,
  X as i,
  g as a,
} from "./gallery-BuY5eQQl.js";
import { f as o, g as s, o as c } from "./index-DKQYErWN.js";
var l = n(`Info`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 16v-4`, key: `1dtifu` }],
    [`path`, { d: `M12 8h.01`, key: `e9boi3` }],
  ]),
  u = n(`Palette`, [
    [
      `circle`,
      { cx: `13.5`, cy: `6.5`, r: `.5`, fill: `currentColor`, key: `1okk4w` },
    ],
    [
      `circle`,
      { cx: `17.5`, cy: `10.5`, r: `.5`, fill: `currentColor`, key: `f64h9f` },
    ],
    [
      `circle`,
      { cx: `8.5`, cy: `7.5`, r: `.5`, fill: `currentColor`, key: `fotxhn` },
    ],
    [
      `circle`,
      { cx: `6.5`, cy: `12.5`, r: `.5`, fill: `currentColor`, key: `qy21gx` },
    ],
    [
      `path`,
      {
        d: `M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z`,
        key: `12rzf8`,
      },
    ],
  ]),
  d = n(`Settings2`, [
    [`path`, { d: `M20 7h-9`, key: `3s1dr2` }],
    [`path`, { d: `M14 17H5`, key: `gfn3mx` }],
    [`circle`, { cx: `17`, cy: `17`, r: `3`, key: `18b49y` }],
    [`circle`, { cx: `7`, cy: `7`, r: `3`, key: `dfmy0x` }],
  ]),
  f = n(`ShieldCheck`, [
    [
      `path`,
      {
        d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
        key: `oel41y`,
      },
    ],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  p = n(`Sparkles`, [
    [
      `path`,
      {
        d: `M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z`,
        key: `4pj2yx`,
      },
    ],
    [`path`, { d: `M20 3v4`, key: `1olli1` }],
    [`path`, { d: `M22 5h-4`, key: `1gvqau` }],
    [`path`, { d: `M4 17v2`, key: `vumght` }],
    [`path`, { d: `M5 18H3`, key: `zchphs` }],
  ]),
  m = n(`Users`, [
    [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
    [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
    [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
    [`path`, { d: `M16 3.13a4 4 0 0 1 0 7.75`, key: `1da9ce` }],
  ]),
  h = c();
function g({ block: e }) {
  return (0, h.jsx)(t.div, {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: !0, margin: `-80px` },
    transition: { duration: 0.6, delay: 0.2 },
    className: `card-night card-lift p-5 sm:col-span-2 sm:p-6`,
    children: (0, h.jsxs)(`div`, {
      className: `grid gap-5 sm:grid-cols-2 sm:items-center`,
      children: [
        (0, h.jsxs)(`div`, {
          children: [
            (0, h.jsxs)(`div`, {
              className: `flex items-center gap-3`,
              children: [
                (0, h.jsx)(`span`, {
                  className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold text-night shadow-[0_0_24px_-4px_rgba(247,182,58,0.7)]`,
                  children: (0, h.jsx)(u, {
                    className: `h-5 w-5`,
                    "aria-hidden": `true`,
                  }),
                }),
                (0, h.jsx)(`h3`, {
                  className: `font-heading text-[17px] font-bold leading-snug lg:text-[18px]`,
                  children: e.title,
                }),
              ],
            }),
            (0, h.jsx)(`p`, {
              className: `mt-4 text-[14px] leading-[1.7] text-white/65 lg:text-[15px]`,
              children: e.text,
            }),
            (0, h.jsx)(`ul`, {
              className: `mt-4 flex flex-wrap gap-2`,
              children: a.colors.map((e) =>
                (0, h.jsxs)(
                  `li`,
                  {
                    className: `flex items-center gap-2 rounded-full border border-white/10 bg-surface2 px-3 py-1.5`,
                    children: [
                      (0, h.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `h-3 w-3 rounded-full`,
                        style: {
                          backgroundColor: e.hex,
                          boxShadow: `0 0 10px ${e.hex}`,
                        },
                      }),
                      (0, h.jsx)(`span`, {
                        className: `text-[11px] uppercase tracking-[0.1em] text-white/60`,
                        children: e.name,
                      }),
                    ],
                  },
                  e.name,
                ),
              ),
            }),
          ],
        }),
        (0, h.jsx)(r, {
          src: a.colorsImage.src,
          alt: a.colorsImage.alt,
          loading: `lazy`,
          width: 1200,
          height: 900,
          className: `aspect-[4/3] w-full rounded-2xl object-cover`,
        }),
      ],
    }),
  });
}
var _ = s(o(), 1),
  v = { info: l, settings: d, palette: u, shield: f, users: m, sparkles: p };
function y({ block: n }) {
  let [r, a] = (0, _.useState)(!1),
    o = v[n.icon] || l;
  return (
    (0, _.useEffect)(() => {
      let e = window.matchMedia(`(min-width: 768px)`),
        t = () => a(e.matches);
      return (
        t(),
        e.addEventListener(`change`, t),
        () => e.removeEventListener(`change`, t)
      );
    }, []),
    n.text?.trim()
      ? (0, h.jsxs)(`div`, {
          className: `card-night card-lift h-full p-5 sm:p-6 ${r ? `border-gold/40` : ``}`,
          children: [
            (0, h.jsxs)(`button`, {
              type: `button`,
              onClick: () => a(!r),
              "aria-expanded": r,
              className: `flex w-full items-start gap-4 text-left`,
              children: [
                (0, h.jsx)(`span`, {
                  className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${r ? `bg-gold text-night shadow-[0_0_24px_-4px_rgba(247,182,58,0.7)]` : `bg-gold/10 text-gold`}`,
                  children: (0, h.jsx)(o, {
                    className: `h-5 w-5`,
                    "aria-hidden": `true`,
                  }),
                }),
                (0, h.jsx)(`span`, {
                  className: `flex-1 font-heading text-[17px] font-bold leading-snug lg:text-[18px]`,
                  children: n.title,
                }),
                (0, h.jsx)(e, {
                  className: `mt-1 h-4 w-4 shrink-0 text-gold transition-transform duration-300 md:hidden ${r ? `rotate-45` : ``}`,
                  "aria-hidden": `true`,
                }),
              ],
            }),
            (0, h.jsx)(i, {
              initial: !1,
              children: r
                ? (0, h.jsx)(t.div, {
                    initial: { height: 0, opacity: 0 },
                    animate: { height: `auto`, opacity: 1 },
                    exit: { height: 0, opacity: 0 },
                    transition: { duration: 0.3, ease: `easeInOut` },
                    className: `overflow-hidden`,
                    children: (0, h.jsx)(`p`, {
                      className: `pt-4 text-[14px] leading-[1.7] text-white/65 lg:text-[15px]`,
                      children: n.text,
                    }),
                  })
                : null,
            }),
          ],
        })
      : null
  );
}
export { g as n, y as t };
