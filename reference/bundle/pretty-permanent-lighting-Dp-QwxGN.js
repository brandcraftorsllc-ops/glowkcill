import { c as e, g as t, l as n, s as r, t as i } from "./gallery-BuY5eQQl.js";
import { f as a, g as o, o as s } from "./index-DKQYErWN.js";
import { n as c, t as l } from "./PermanentBlock-g6jtpSZh.js";
import {
  a as u,
  c as d,
  i as f,
  n as p,
  o as m,
  r as h,
  s as g,
} from "./pages-M5gxy0Us.js";
var _ = o(a()),
  v = s();
function y() {
  let [a, o] = (0, _.useState)(`Permanent Exterior Lighting`),
    s = i.filter((e) => e.category === `permanent`),
    y = t.blocks.filter((e) => e.text.trim());
  return (0, v.jsxs)(`div`, {
    className: `min-h-screen bg-night text-white`,
    children: [
      (0, v.jsx)(n, {}),
      (0, v.jsxs)(`main`, {
        children: [
          (0, v.jsx)(d, { ...p.hero }),
          (0, v.jsx)(g, {
            id: `what`,
            children: (0, v.jsx)(`div`, {
              className: `grid gap-4 sm:grid-cols-2`,
              children: y.map((e) =>
                e.id === `colors`
                  ? (0, v.jsx)(c, { block: e }, e.id)
                  : (0, v.jsx)(l, { block: e }, e.id),
              ),
            }),
          }),
          (0, v.jsx)(g, {
            id: `gallery`,
            tone: `alt`,
            children: (0, v.jsx)(m, { ...p.gallery, items: s, columns: 2 }),
          }),
          (0, v.jsx)(g, { id: `faq`, children: (0, v.jsx)(u, { ...p.faq }) }),
          (0, v.jsx)(f, {
            eyebrow: p.cta.eyebrow,
            title: p.cta.title,
            lead: p.cta.lead,
            interest: a,
            setInterest: o,
          }),
          (0, v.jsx)(g, { children: (0, v.jsx)(h, { ...p.crossLink }) }),
        ],
      }),
      (0, v.jsx)(e, {}),
      (0, v.jsx)(r, {}),
    ],
  });
}
export { y as component };
