// Per-file crop settings for the manufacturer photos.
// corner: where the burned-in logo sits. crop: % cut off that edge (logo ends inside it). ratio: output width / height.
// x: which part of the width to keep when the ratio trims the sides (0 = left, 0.5 = center, 1 = right).
const TL = { corner: 'top-left', crop: 12, ratio: 3 / 2, x: 0.5 };
const commercial = (n, slug) => ({ file: `Untitled design-${n}.png`, out: `commercial/${slug}`, ...TL });
const permanent = (n, slug) => ({ file: `Untitled design-${n}.png`, out: `permanent/${slug}`, ...TL });

export default [
  permanent(268, 'design-268'),
  permanent(269, 'design-269'),
  permanent(270, 'design-270'),
  permanent(271, 'design-271'),
  permanent(272, 'design-272'),
  permanent(273, 'design-273'),
  permanent(274, 'design-274'),
  { file: '159.png', out: 'permanent/159', ...TL },

  ...[255, 256, 257, 259, 260, 261, 262, 263, 264, 265].map((n) => commercial(n, `design-${n}`)),

  { file: '178.png', out: 'landscape/178', corner: 'bottom-left', crop: 14, ratio: 3 / 2, x: 0.5 },
  { file: '1.png', out: 'landscape/1', corner: 'bottom-left', crop: 13, ratio: 3 / 4, x: 0.5 },
  // Landscape-shaped cut of the same photo for the desktop hero.
  { file: '1.png', out: 'landscape/1-wide', corner: 'bottom-left', crop: 13, cropOther: 37, ratio: 3 / 2, x: 0.5 },
  { file: '2.png', out: 'landscape/2', corner: 'top-right', crop: 13, ratio: 3 / 4, x: 0.5 },
  { file: '177.png', out: 'landscape/177', corner: 'top-right', crop: 13, ratio: 3 / 2, x: 0.5 },
  { file: '162.png', out: 'landscape/162', ...TL },
  { file: '166.png', out: 'landscape/166', ...TL },
  { file: '179.png', out: 'landscape/179', ...TL },
  { file: '163.png', out: 'landscape/163', corner: 'top-right', crop: 14, ratio: 3 / 2, x: 0.5 },
  { file: '13.png', out: 'landscape/13', corner: 'top-left', crop: 19, ratio: 3 / 2, x: 0.5 },
];
