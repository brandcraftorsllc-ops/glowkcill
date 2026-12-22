// Photos and videos supplied by the client (Google Drive, Dec 2026).
//
// `gallery` is the single source for every photo on the site: { file, category, caption, isExample }
//   file       path under /public/assets/images
//   category   'christmas' | 'permanent' | 'commercial' | 'landscape' (landscape includes docks, steps and bistro)
//   caption    only what is visible in the photo; also used as the alt text
//   isExample  true for manufacturer photos (not GlowOKC installs). The lightbox shows "Example installation".
//
// Every DJI drone photo is a seasonal C9 install, so it is always 'christmas'. Never use one as permanent lighting.
// Manufacturer photos are the "-clean" files made by scripts/crop-logos. Never add the originals.
// TODO(client): confirm the manufacturer allows logo removal on its marketing photos before launch.

const xmas = (n, caption) => ({ file: `christmas/DJI_0${n}.webp`, category: 'christmas', caption, isExample: false });
const example = (category) => (slug, caption, size = {}) => ({ file: `${category}/${slug}-clean.webp`, category, caption, isExample: true, ...size });
const permanent = example('permanent');
const commercial = example('commercial');
const landscape = example('landscape');
const PORTRAIT = { w: 1337, h: 1782 };

export const gallery = [
  xmas(175, 'Two-story home, red, white and teal C9 lights on every roofline'),
  xmas(150, 'Home with white roofline bulbs and green lights on the garage'),
  xmas(130, 'Farmhouse at dusk with blue and white C9 lights along the roof and porch'),
  xmas(144, 'One-story home, multicolor C9 lights with a tree lit green'),
  xmas(156, 'Large home from above, cool white C9 lights'),
  xmas(152, 'Red and white rooflines, green garage lights and a tree wrapped in red'),
  xmas(161, 'Two-story home, purple C9 lights'),
  xmas(137, 'Warm white roof peaks with green-wrapped porch columns'),
  xmas(163, 'Two-story home, red and white C9 lights'),
  xmas(148, 'Ranch home, red, white and teal lights on the roofline and front walk'),
  xmas(154, 'Two neighboring homes, one in blue and one in red and white'),
  xmas(131, 'Farmhouse and outbuilding at sunset, blue and white C9 lights'),
  xmas(132, 'Farmhouse gable and porch with blue and white lights at sunset'),
  xmas(133, 'Farmhouse under a wide sunset sky, blue and white C9 lights'),
  xmas(134, 'Warm white home from above, neighborhood lights behind it'),
  xmas(135, 'Warm white rooflines and a green-lit entry, seen from the corner'),
  xmas(136, 'Warm white home with green-wrapped columns, wide view'),
  xmas(138, 'Warm white rooflines seen from over the driveway'),
  xmas(139, 'Close-up of white bulbs following a roof edge'),
  xmas(140, 'Close-up of warm white bulbs on two roof peaks'),
  xmas(141, 'Roof corner in white bulbs above a green-wrapped trunk'),
  xmas(142, 'Roof valley lined with white bulbs, green-wrapped trunks below'),
  xmas(143, 'Two white rooflines meeting above green-wrapped trunks'),
  xmas(145, 'Multicolor rooflines and a green-lit tree from high above'),
  xmas(146, 'Brick home, red rooflines and a warm white front walk'),
  xmas(147, 'Brick home in red with a lit walkway, seen from the street'),
  xmas(151, 'White rooflines, green garage lights and a lit entry arch'),
  xmas(157, 'Three-car home in cool white, seen from the front corner'),
  xmas(158, 'Overhead view of cool white lights tracing every roofline'),
  xmas(160, 'Front of a large home with cool white lights on each gable'),
  xmas(164, 'Red and white two-story home, seen from down the drive'),
  xmas(165, 'Red and white rooflines on a two-story home, front view'),
  xmas(166, 'Red, white and blue rooflines with a purple glow on the gables'),
  xmas(167, 'Red, white and blue gables above a lit garage'),
  xmas(168, 'White rooflines with lit red decorations in the yard'),
  xmas(170, 'Red, green and white C9 lights on three gables'),
  xmas(171, 'Multicolor C9 lights on steep front gables'),
  xmas(172, 'Red and white rooflines with a warm lit entry'),
  xmas(173, 'Tall front gables outlined in red and white'),
  xmas(174, 'Red and white gables with purple lights on the porch'),

  permanent('design-268', 'White board-and-batten building, warm white roofline lights at dusk'),
  permanent('design-269', 'The same white building in a soft yellow-green'),
  permanent('design-270', 'The same white building in red'),
  permanent('design-271', 'White board-and-batten building in green'),
  permanent('design-272', 'White board-and-batten building in magenta'),
  permanent('design-273', 'White board-and-batten building in emerald green, wider view'),
  permanent('design-274', 'The same building in daylight with the lights off'),
  permanent('159', 'Storefront lit red on one side and blue on the other'),

  commercial('design-256', 'Restaurant corner and patio, white and blue roofline'),
  commercial('design-257', 'Restaurant corner and patio, blue roofline'),
  commercial('design-259', 'Restaurant seen across the parking lot, red and white roofline'),
  commercial('design-262', 'Restaurant corner and patio, purple roofline'),
  commercial('design-265', 'Restaurant corner and patio, teal roofline'),
  commercial('design-255', 'Storefront close-up in warm yellow'),
  commercial('design-260', 'Storefront close-up in teal'),
  commercial('design-261', 'Storefront close-up in pink'),
  commercial('design-263', 'Storefront close-up in purple'),
  commercial('design-264', 'Storefront close-up in green'),

  landscape('178', 'Trees uplit in white and red'),
  landscape('1', 'Tall trees uplit in purple', PORTRAIT),
  landscape('2', 'Deck steps with warm white lights in the treads', PORTRAIT),
  landscape('177', 'Deck steps with red, white and blue lights'),
  landscape('162', 'Stone wall with a color-fade strip under the cap'),
  landscape('166', 'Dock and boathouse in blue at sunset'),
  landscape('179', 'Dock and boathouse in red and blue at night'),
  landscape('163', 'Patio with string lights and a lit roofline'),
  landscape('13', 'String lights crossing above a street'),
];

const byFile = new Map(gallery.map((g) => [g.file, g]));

/** Look up gallery photos by short name, e.g. photo('christmas/DJI_0175') or photo('permanent/design-268-clean'). */
export function photo(name) {
  const item = byFile.get(`${name}.webp`);
  if (!item) throw new Error(`Unknown photo: ${name}`);
  return item;
}

export const src = (item) => `/assets/images/${item.file}`;
/** Christmas photos also have an 800px WebP and a JPG fallback. */
export const thumb = (item) => (item.category === 'christmas' ? src(item).replace('.webp', '-800.webp') : null);
export const jpg = (item) => (item.category === 'christmas' ? src(item).replace('.webp', '.jpg') : null);
export const size = (item) => (item.category === 'christmas' ? { w: 2400, h: 1350 } : { w: item.w || 951, h: item.h || 634 });

export const videos = {
  warmCozy: {
    title: 'Warm & Cozy: Christmas with GlowOKC',
    src: '/assets/videos/warm-and-cozy.mp4',
    poster: '/assets/videos/warm-and-cozy.jpg',
    captions: '/assets/videos/warm-and-cozy.en.vtt',
  },
  warmCozyVertical: {
    title: 'Warm & Cozy: Christmas with GlowOKC',
    src: '/assets/videos/warm-and-cozy-vertical.mp4',
    poster: '/assets/videos/warm-and-cozy-vertical.jpg',
    captions: '/assets/videos/warm-and-cozy.en.vtt',
    vertical: true,
  },
  details: {
    title: 'The Difference Is in the Details',
    src: '/assets/videos/the-difference-is-in-the-details.mp4',
    poster: '/assets/videos/the-difference-is-in-the-details.jpg',
  },
  // Short muted loop from DJI_0153, used only behind the Christmas page hero.
  christmasHero: { src: '/assets/videos/christmas-hero.mp4' },
};
