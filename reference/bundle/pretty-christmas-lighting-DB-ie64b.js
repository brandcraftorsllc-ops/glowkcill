import {
  F as e,
  a as t,
  c as n,
  l as r,
  s as i,
  t as a,
} from "./gallery-BuY5eQQl.js";
import { f as o, g as s, o as c } from "./index-DKQYErWN.js";
import {
  a as l,
  c as u,
  i as d,
  o as f,
  r as p,
  s as m,
  t as h,
} from "./pages-M5gxy0Us.js";
var g = s(o()),
  _ = c();
function v({ eyebrow: n, title: r, lead: i, cards: a = [], columns: o = 2 }) {
  return (0, _.jsxs)(`div`, {
    children: [
      (0, _.jsx)(t, { eyebrow: n, title: r, lead: i }),
      a.length
        ? (0, _.jsx)(`div`, {
            className: `mt-10 grid gap-4 sm:gap-5 ${o === 2 ? `sm:grid-cols-2` : `sm:grid-cols-2 lg:grid-cols-4`}`,
            children: a.map((t, n) =>
              (0, _.jsxs)(
                e.div,
                {
                  initial: { opacity: 0, y: 24 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0, margin: `-60px` },
                  transition: { duration: 0.5, delay: n * 0.08 },
                  className: `card-night p-6 sm:p-7`,
                  children: [
                    (0, _.jsx)(`h3`, {
                      className: `font-heading text-[19px] font-bold leading-snug lg:text-[21px]`,
                      children: t.title,
                    }),
                    (0, _.jsx)(`p`, {
                      className: `mt-2.5 text-[15px] leading-[1.7] text-white/65`,
                      children: t.text,
                    }),
                  ],
                },
                t.title,
              ),
            ),
          })
        : null,
    ],
  });
}
function y({ eyebrow: n, title: r, steps: i }) {
  return (0, _.jsxs)(`div`, {
    children: [
      (0, _.jsx)(t, { eyebrow: n, title: r }),
      (0, _.jsxs)(`div`, {
        className: `relative mt-12`,
        children: [
          (0, _.jsx)(`div`, {
            "aria-hidden": `true`,
            className: `absolute left-0 right-0 top-[46px] hidden md:block`,
            children: (0, _.jsx)(e.div, {
              className: `h-px origin-left bg-gradient-to-r from-neon-blue via-neon-purple to-gold`,
              initial: { scaleX: 0 },
              whileInView: { scaleX: 1 },
              viewport: { once: !0, margin: `-80px` },
              transition: { duration: 1.2, ease: `easeInOut` },
              style: { boxShadow: `0 0 12px rgba(163,31,224,0.5)` },
            }),
          }),
          (0, _.jsx)(`div`, {
            className: `grid gap-10 md:grid-cols-3 md:gap-8`,
            children: i.map((t, n) =>
              (0, _.jsxs)(
                `div`,
                {
                  className: `relative pl-14 md:pl-0`,
                  children: [
                    (0, _.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `absolute left-0 top-0 h-full w-px bg-gradient-to-b from-gold/50 to-transparent md:hidden`,
                    }),
                    (0, _.jsx)(e.span, {
                      className: `block font-heading text-[64px] font-extrabold leading-none lg:text-[96px]`,
                      style: { WebkitTextStroke: `1.5px #F7B63A` },
                      initial: { color: `rgba(247,182,58,0)` },
                      whileInView: {
                        color: `#F7B63A`,
                        textShadow: `0 0 26px rgba(247,182,58,0.45)`,
                      },
                      viewport: { once: !0, margin: `-80px` },
                      transition: { duration: 0.6, delay: 0.3 + n * 0.35 },
                      children: String(n + 1).padStart(2, `0`),
                    }),
                    (0, _.jsx)(`h3`, {
                      className: `mt-4 font-heading text-[19px] font-bold leading-snug lg:text-[22px]`,
                      children: t.title,
                    }),
                    (0, _.jsx)(`p`, {
                      className: `mt-2 max-w-[34ch] text-[15px] leading-[1.7] text-white/65`,
                      children: t.text,
                    }),
                  ],
                },
                t.title,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function b() {
  let [e, t] = (0, g.useState)(`Custom Christmas Lighting`),
    o = a.filter((e) => e.category === `christmas`);
  return (0, _.jsxs)(`div`, {
    className: `min-h-screen bg-night text-white`,
    children: [
      (0, _.jsx)(r, {}),
      (0, _.jsxs)(`main`, {
        children: [
          (0, _.jsx)(u, { ...h.hero }),
          (0, _.jsx)(m, { id: `what`, children: (0, _.jsx)(v, { ...h.what }) }),
          (0, _.jsx)(m, {
            id: `options`,
            tone: `alt`,
            children: (0, _.jsx)(v, { ...h.options }),
          }),
          (0, _.jsx)(m, {
            id: `process`,
            children: (0, _.jsx)(y, { ...h.steps }),
          }),
          (0, _.jsx)(m, {
            id: `gallery`,
            children: (0, _.jsx)(f, { ...h.gallery, items: o }),
          }),
          (0, _.jsx)(m, {
            id: `faq`,
            tone: `alt`,
            children: (0, _.jsx)(l, { ...h.faq }),
          }),
          (0, _.jsx)(d, {
            eyebrow: h.cta.eyebrow,
            title: h.cta.title,
            lead: h.cta.lead,
            interest: e,
            setInterest: t,
          }),
          (0, _.jsx)(m, { children: (0, _.jsx)(p, { ...h.crossLink }) }),
        ],
      }),
      (0, _.jsx)(n, {}),
      (0, _.jsx)(i, {}),
    ],
  });
}
export { b as component };
