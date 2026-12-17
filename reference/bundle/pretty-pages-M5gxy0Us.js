import {
  C as e,
  D as t,
  F as n,
  M as r,
  O as i,
  S as a,
  T as o,
  X as s,
  a as c,
  b as l,
  i as u,
  n as d,
  o as f,
  r as p,
} from "./gallery-BuY5eQQl.js";
import { f as m, g as h, n as g, o as _ } from "./index-DKQYErWN.js";
var v = _();
function y({ eyebrow: e, title: t, intro: r, primary: i, secondary: a }) {
  return (0, v.jsxs)(`section`, {
    className: `relative overflow-hidden bg-night px-4 pb-14 pt-[120px] sm:px-6 md:pb-20 md:pt-[156px]`,
    children: [
      (0, v.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -left-32 -top-20 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[130px]`,
      }),
      (0, v.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full bg-neon-blue/10 blur-[130px]`,
      }),
      (0, v.jsxs)(`div`, {
        className: `relative mx-auto max-w-[1240px]`,
        children: [
          (0, v.jsx)(n.p, {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: `text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-[13px]`,
            children: e,
          }),
          (0, v.jsx)(n.h1, {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.1 },
            className: `mt-4 max-w-[22ch] font-heading text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-[46px] lg:text-[60px]`,
            children: t,
          }),
          (0, v.jsx)(n.p, {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2 },
            className: `mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-white/75 lg:text-[18px]`,
            children: r,
          }),
          (0, v.jsxs)(n.div, {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.3 },
            className: `mt-8 flex flex-col gap-3 sm:flex-row sm:items-center`,
            children: [
              (0, v.jsx)(f, {
                href: i.href,
                size: `lg`,
                className: `w-full sm:w-auto`,
                children: i.label,
              }),
              a
                ? (0, v.jsx)(f, {
                    href: a.href,
                    variant: `ghost`,
                    size: `lg`,
                    className: `w-full sm:w-auto`,
                    children: a.label,
                  })
                : null,
            ],
          }),
        ],
      }),
    ],
  });
}
function b({ id: e, tone: t = `night`, className: n = ``, children: r }) {
  return (0, v.jsx)(`section`, {
    id: e,
    className: `relative overflow-hidden ${t === `alt` ? `bg-[#0D0D12]` : `bg-night`} py-14 md:py-20 lg:py-24 ${n}`,
    children: (0, v.jsx)(`div`, {
      className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
      children: r,
    }),
  });
}
var x = h(m(), 1);
function S({ eyebrow: e, title: t, items: r, columns: i = 3 }) {
  let [a, l] = (0, x.useState)(null);
  return (0, v.jsxs)(`div`, {
    children: [
      (0, v.jsx)(c, { eyebrow: e, title: t }),
      (0, v.jsx)(`div`, {
        className: `mt-8 grid gap-4 ${i === 2 ? `sm:grid-cols-2` : `sm:grid-cols-2 lg:grid-cols-3`}`,
        children: r.map((e, t) =>
          (0, v.jsxs)(
            n.button,
            {
              type: `button`,
              onClick: () => l(t),
              initial: { opacity: 0, scale: 0.97 },
              whileInView: { opacity: 1, scale: 1 },
              viewport: { once: !0, margin: `-40px` },
              transition: { duration: 0.45, delay: (t % 3) * 0.05 },
              className: `group relative block overflow-hidden rounded-3xl border border-white/10`,
              children: [
                (0, v.jsx)(o, {
                  src: e.src,
                  alt: e.alt,
                  loading: `lazy`,
                  width: 1200,
                  height: 900,
                  className: `aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105`,
                }),
                (0, v.jsx)(`span`, {
                  className: `pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`,
                }),
                (0, v.jsx)(`span`, {
                  className: `pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 px-5 pb-5 text-left text-[13px] font-semibold uppercase tracking-[0.16em] text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100`,
                  children: `View`,
                }),
              ],
            },
            e.src,
          ),
        ),
      }),
      (0, v.jsx)(s, {
        children:
          a === null
            ? null
            : (0, v.jsx)(u, {
                items: r,
                index: a,
                onClose: () => l(null),
                onPrev: () => l((e) => (e === 0 ? r.length - 1 : e - 1)),
                onNext: () => l((e) => (e === r.length - 1 ? 0 : e + 1)),
              }),
      }),
    ],
  });
}
function C({ eyebrow: e, title: t, items: n }) {
  return (0, v.jsxs)(`div`, {
    className: `grid gap-8 lg:grid-cols-12 lg:gap-12`,
    children: [
      (0, v.jsx)(`div`, {
        className: `lg:col-span-4`,
        children: (0, v.jsx)(c, { eyebrow: e, title: t }),
      }),
      (0, v.jsx)(`div`, {
        className: `lg:col-span-8`,
        children: (0, v.jsx)(p, { items: n }),
      }),
    ],
  });
}
function w({ eyebrow: n, title: r, lead: o, interest: s, setInterest: u }) {
  return (0, v.jsxs)(`section`, {
    id: `contact`,
    className: `relative overflow-hidden bg-[#0D0D12] py-16 md:py-24`,
    children: [
      (0, v.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-gold/12 blur-[150px]`,
      }),
      (0, v.jsx)(`div`, {
        className: `relative mx-auto max-w-[1240px] px-4 sm:px-6`,
        children: (0, v.jsxs)(`div`, {
          className: `grid gap-10 lg:grid-cols-12 lg:gap-12`,
          children: [
            (0, v.jsxs)(`div`, {
              className: `lg:col-span-5`,
              children: [
                (0, v.jsx)(c, { eyebrow: n, title: r, lead: o }),
                (0, v.jsxs)(`div`, {
                  className: `mt-8 space-y-5`,
                  children: [
                    (0, v.jsxs)(`a`, {
                      href: e,
                      className: `group block`,
                      children: [
                        (0, v.jsxs)(`span`, {
                          className: `flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40`,
                          children: [
                            (0, v.jsx)(t, {
                              className: `h-3.5 w-3.5 text-gold`,
                              "aria-hidden": `true`,
                            }),
                            `Call or text`,
                          ],
                        }),
                        (0, v.jsx)(`span`, {
                          className: `mt-1.5 block font-heading text-[30px] font-extrabold leading-none text-gold transition-colors group-hover:text-white sm:text-[38px]`,
                          children: a,
                        }),
                      ],
                    }),
                    (0, v.jsxs)(`a`, {
                      href: `mailto:${l}`,
                      className: `group flex items-start gap-3`,
                      children: [
                        (0, v.jsx)(i, {
                          className: `mt-0.5 h-5 w-5 shrink-0 text-gold`,
                          "aria-hidden": `true`,
                        }),
                        (0, v.jsxs)(`span`, {
                          children: [
                            (0, v.jsx)(`span`, {
                              className: `block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40`,
                              children: `Email`,
                            }),
                            (0, v.jsx)(`span`, {
                              className: `mt-0.5 block break-all text-[15px] text-white/80 transition-colors group-hover:text-white`,
                              children: l,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, v.jsx)(`div`, {
              className: `lg:col-span-7`,
              children: (0, v.jsx)(d, { interest: s, setInterest: u }),
            }),
          ],
        }),
      }),
    ],
  });
}
function T({ text: e, label: t, to: n }) {
  return (0, v.jsxs)(g, {
    to: n,
    className: `card-night card-lift group flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8`,
    children: [
      (0, v.jsx)(`p`, {
        className: `font-heading text-[20px] font-bold leading-snug lg:text-[26px]`,
        children: e,
      }),
      (0, v.jsxs)(`span`, {
        className: `inline-flex shrink-0 items-center gap-2 text-[15px] font-semibold text-gold`,
        children: [
          t,
          (0, v.jsx)(r, {
            className: `h-4 w-4 transition-transform duration-200 group-hover:translate-x-1`,
            "aria-hidden": `true`,
          }),
        ],
      }),
    ],
  });
}
var E = {
    hero: {
      eyebrow: `CHRISTMAS LIGHTING`,
      title: `Christmas lighting, done for you.`,
      intro: `Seasonal lighting designed around your roofline, trees and entrance.`,
      primary: { label: `Get a Free Quote`, href: `#contact` },
      secondary: { label: `See Our Work`, href: `#gallery` },
    },
    what: {
      eyebrow: `WHAT WE DO`,
      title: `Custom Christmas lighting, start to finish.`,
      lead: `We design custom Christmas lighting for rooflines, trees and entrances, then install it for you, so you are not the one on the ladder.`,
      cards: [
        {
          title: `Rooflines, trees and entrances`,
          text: `Every run is planned for your home: the roofline, the trees, the path to your door.`,
        },
        {
          title: `Installed by us`,
          text: `No ladders to climb and no bins of tangled lights. We put it up for you.`,
        },
      ],
    },
    options: {
      eyebrow: `WARM WHITE OR COLORFUL`,
      title: `Classic warm white, or full color.`,
      lead: `We can do classic warm white or multicolor, matched to the home.`,
      cards: [
        {
          title: `Warm white`,
          text: `Classic warm white for a clean, traditional look.`,
        },
        {
          title: `Multicolor`,
          text: `Colorful lights if you want the house to stand out.`,
        },
      ],
    },
    steps: {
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
    gallery: {
      eyebrow: `OUR WORK`,
      title: `Christmas lights around the metro.`,
    },
    faq: {
      eyebrow: `QUESTIONS`,
      title: `Christmas lighting questions.`,
      items: [
        {
          q: `How do I get a quote?`,
          a: `Call or text ${a}, or send the form on this page. It's free.`,
        },
        {
          q: `Warm white or colorful?`,
          a: `Both. We can do classic warm white or multicolor, matched to your home.`,
        },
        {
          q: `What should I include in a quote request?`,
          a: `Your name, phone, email and the city or address, plus anything you already know: one story or two, the trees you want lit, and whether you want warm white or color.`,
        },
        {
          q: `Where do you work?`,
          a: `Oklahoma City, Edmond, Norman and Moore. Don't see your city? Ask us.`,
        },
      ],
    },
    cta: {
      eyebrow: `FREE QUOTE`,
      title: `Let's get your Christmas lights handled.`,
      lead: `Tell us about your home and we will get back to you with a free quote.`,
    },
    crossLink: {
      text: `Want lights all year?`,
      label: `See permanent lighting`,
      to: `/permanent-lighting`,
    },
  },
  D = {
    hero: {
      eyebrow: `PERMANENT LIGHTING`,
      title: `Light your home every night. Not just December.`,
      intro: `A lighting system built into your roofline, run from your phone. No ladders, no tangled cords, no storing bins of lights every January.`,
      primary: { label: `Get a Free Quote`, href: `#contact` },
    },
    faq: {
      eyebrow: `QUESTIONS`,
      title: `Permanent lighting questions.`,
      items: [
        {
          q: `Is permanent lighting only for holidays?`,
          a: `No. Use it any night, any color you like.`,
        },
        { q: `Can I change colors?`, a: `Yes, from your phone.` },
        { q: `Do I have to take it down?`, a: `No, it stays up.` },
        {
          q: `How do I get pricing?`,
          a: `Request a free quote and we'll price it for your home.`,
        },
      ],
    },
    gallery: { eyebrow: `OUR WORK`, title: `Permanent lighting installs.` },
    cta: {
      eyebrow: `FREE QUOTE`,
      title: `Let's plan the lights for your home.`,
      lead: `Tell us about your home and we will get back to you with a free quote.`,
    },
    crossLink: {
      text: `Looking for holiday lighting?`,
      label: `See Christmas lighting`,
      to: `/christmas-lighting`,
    },
  };
export { C as a, y as c, w as i, D as n, S as o, T as r, b as s, E as t };
