// Photos and videos supplied by the client (Google Drive, Dec 2026).
// Each photo has an 800px thumbnail and a full-size WebP in /public/images/gallery.
//
// category: 'christmas' | 'permanent' | 'commercial' | 'landscape'
// also:     extra categories the photo should appear under (e.g. a storefront roofline is commercial AND permanent)
// example:  true for photos from the "Other types of lighting" folder (manufacturer product photos, not Glow OKC
//           installs). They are labeled "Example project" on the site. The manufacturer watermark was cropped out
//           of these at the client's request (originals: Drive > Other types of lighting).

const p = (slug, category, alt, extra = {}) => ({
  src: `/images/gallery/${slug}-1600.webp`,
  thumb: `/images/gallery/${slug}-800.webp`,
  w: 800,
  h: 450,
  category,
  alt,
  ...extra,
});

const ex = (slug, category, alt, h, extra = {}) => p(`other-${slug}`, category, alt, { w: 800, h, example: true, ...extra });

// Glow OKC's own work. Every drone photo in the Drive folder is a holiday (Christmas) install.
export const glowPhotos = [
  p('dji-0144', 'christmas', 'Aerial view of a home with multicolor roofline lights and a green-lit palm tree in the front yard.'),
  p('dji-0175', 'christmas', 'Aerial view of a large home outlined in red, white and blue holiday lights.'),
  p('dji-0156', 'christmas', 'Aerial view of a large home with cool white holiday lights on every roofline.'),
  p('dji-0152', 'christmas', 'Red and white roofline lights, green garage lights and a tree wrapped in red lights, with an inflatable snowman.'),
  p('dji-0161', 'christmas', 'Two-story home outlined in purple holiday lights.'),
  p('dji-0137', 'christmas', 'Warm white lights on every roof peak, with front columns wrapped in green.'),
  p('dji-0163', 'christmas', 'Two-story home with red and white roofline lights.'),
  p('dji-0148', 'christmas', 'Ranch home with red, white and blue lights along the roofline and front walk.'),
  p('dji-0154', 'christmas', 'Two neighboring homes: one lit in blue, the other in red and white with green garage lights.'),
  p('dji-0130', 'christmas', 'Farmhouse at dusk with blue C9 lights along the roofline and porch.'),
  p('dji-0131', 'christmas', 'Farmhouse at sunset with blue roofline lights.'),
  p('dji-0132', 'christmas', 'Farmhouse porch and gable outlined in blue lights at sunset.'),
  p('dji-0133', 'christmas', 'Wide view of a farmhouse with blue roofline lights under a sunset sky.'),
  p('dji-0134', 'christmas', 'Warm white roofline lights with green-wrapped columns, neighbors lit in the background.'),
  p('dji-0135', 'christmas', 'Warm white roofline lights with green-wrapped columns at the entry.'),
  p('dji-0136', 'christmas', 'Home with warm white roofline lights and green-wrapped columns by the front door.'),
  p('dji-0138', 'christmas', 'Warm white roofline lights, shot from above the driveway.'),
  p('dji-0139', 'christmas', 'Close-up from above: evenly spaced white bulbs following a roof edge.'),
  p('dji-0140', 'christmas', 'Close-up of warm white lights on the roof peaks with green-wrapped columns below.'),
  p('dji-0141', 'christmas', 'Close-up of white roofline lights and a tree trunk wrapped in green.'),
  p('dji-0142', 'christmas', 'Roof valley lined with white bulbs above green-wrapped tree trunks.'),
  p('dji-0143', 'christmas', 'Two roof lines meeting in white bulbs above green-wrapped trees.'),
  p('dji-0145', 'christmas', 'Aerial view of a home with multicolor roofline lights and a lit tree.'),
  p('dji-0146', 'christmas', 'Brick home with red roofline lights and warm white lights along the front walk.'),
  p('dji-0147', 'christmas', 'Brick home with red roofline lights and a lit walkway, seen from the street.'),
  p('dji-0150', 'christmas', 'Two-story home with white roofline lights and green lights on the garage.'),
  p('dji-0151', 'christmas', 'White roofline lights with green lights on the garage.'),
  p('dji-0157', 'christmas', 'Large home with cool white lights tracing every roofline.'),
  p('dji-0158', 'christmas', 'Overhead view of a large home outlined in cool white lights.'),
  p('dji-0160', 'christmas', 'Front of a large home with cool white lights on every gable.'),
  p('dji-0164', 'christmas', 'Two-story home with red and white roofline lights.'),
  p('dji-0165', 'christmas', 'Red and white roofline lights on a two-story home, seen from the yard.'),
  p('dji-0166', 'christmas', 'Home with purple, pink and white roofline lights.'),
  p('dji-0167', 'christmas', 'Purple, pink and white roofline lights on a home with a lit garage.'),
  p('dji-0168', 'christmas', 'Home with white roofline lights and an inflatable in the yard.'),
  p('dji-0170', 'christmas', 'Home with green, red and white roofline lights.'),
  p('dji-0171', 'christmas', 'Home with multicolor roofline lights and a lit tree in the yard.'),
  p('dji-0172', 'christmas', 'Home with red and white roofline lights and a lit tree by the entry.'),
  p('dji-0173', 'christmas', 'Aerial view of a home with red and white roofline lights.'),
  p('dji-0174', 'christmas', 'Home outlined in red and white lights at night.'),
];

// Product example photos from the "Other types of lighting" folder (watermark cropped).
export const examplePhotos = [
  // Permanent architectural, residential
  ex('design-269', 'permanent', 'Two-story farmhouse with warm white permanent lights under the eaves at dusk.', 523),
  ex('design-270', 'permanent', 'The same farmhouse with the permanent lights set to red.', 523),
  ex('design-271', 'permanent', 'The same farmhouse with the permanent lights set to green.', 523),
  ex('design-272', 'permanent', 'The same farmhouse with the permanent lights set to magenta.', 523),
  ex('design-268', 'permanent', 'Farmhouse at dusk with the permanent lights in soft white.', 523),
  ex('design-273', 'permanent', 'Farmhouse with the permanent lights in green at dusk.', 523),
  ex('design-274', 'permanent', 'Farmhouse in daylight: the permanent light track is hard to see under the eaves.', 523),

  // Commercial: restaurant roofline (permanent system), bistro, buildings
  ex('design-255', 'commercial', 'Restaurant parapet lit in yellow with a permanent roofline system.', 523, { also: ['permanent'] }),
  ex('design-260', 'commercial', 'The same restaurant parapet set to teal and green.', 523, { also: ['permanent'] }),
  ex('design-261', 'commercial', 'The same restaurant parapet set to magenta.', 523, { also: ['permanent'] }),
  ex('design-256', 'commercial', 'Restaurant corner and patio with the roofline in mixed colors.', 523, { also: ['permanent'] }),
  ex('design-257', 'commercial', 'Restaurant corner and patio with the roofline lit blue.', 523),
  ex('design-259', 'commercial', 'Restaurant roofline in red and white, seen across the parking lot.', 523),
  ex('design-262', 'commercial', 'Restaurant roofline and patio in purple.', 523),
  ex('design-263', 'commercial', 'Restaurant parapet in purple above yellow awnings.', 523),
  ex('design-264', 'commercial', 'Restaurant parapet in green above yellow awnings.', 523),
  ex('design-265', 'commercial', 'Restaurant roofline and patio in light blue.', 523),
  ex('159', 'commercial', 'Office building lit red, white and blue along the roofline and awnings.', 523),
  ex('163', 'commercial', 'Event building with blue-to-purple roofline lights and bistro strands over the patio.', 521),
  ex('13', 'commercial', 'Bistro lights strung across a downtown street at night.', 490),

  // Landscape and hardscape
  ex('1', 'landscape', 'Stand of trees uplit in magenta.', 926),
  ex('178', 'landscape', 'Trees uplit in white with red accents.', 508),
  ex('2', 'landscape', 'Warm white lights set into deck stairs.', 936),
  ex('177', 'landscape', 'Deck stairs with red, white and blue step lights.', 517),
  ex('162', 'landscape', 'Stone wall with color-changing under-cap lighting.', 523),
  ex('166', 'landscape', 'Boathouse with blue roofline lights and a lit dock at sunset.', 523),
  ex('179', 'landscape', 'Dock lit red and blue, reflected in the water.', 523),
];

export const drivePhotos = [...glowPhotos, ...examplePhotos];

const v = (slug, title, orientation, extra = {}) => ({
  src: `/videos/${slug}.mp4`,
  poster: `/videos/${slug}.jpg`,
  title,
  orientation,
  ...extra,
});

export const driveVideos = [
  v('warm-and-cozy-vertical', 'Warm and Cozy', 'vertical', { captions: '/videos/warm-and-cozy.en.vtt' }),
  v('the-difference-is-in-the-details', 'The Difference Is in the Details', 'horizontal'),
  v('warm-and-cozy', 'Warm and Cozy (wide)', 'horizontal', { captions: '/videos/warm-and-cozy.en.vtt' }),
  v('lighting-showcase', 'Downtown holiday lights: overhead strands and wrapped columns', 'vertical'),
  v('dji-0149', 'Drone flyover: red and white roofline with a red-wrapped tree', 'horizontal'),
  v('dji-0153', 'Drone flyover: red and white roofline, green garage lights', 'horizontal'),
  v('dji-0155', 'Drone flyover: royal blue roofline', 'horizontal'),
  v('dji-0159', 'Drone flyover: cool white roofline', 'horizontal'),
  v('dji-0162', 'Drone flyover: purple roofline on a two-story home', 'horizontal'),
  v('dji-0169', 'Drone flyover: white roofline', 'horizontal'),
  v('dji-0176', 'Drone flyover: red, white and blue roofline', 'horizontal'),
];

/** True when a photo belongs to a category (its main one or one listed in `also`). */
export const inCategory = (photo, category) =>
  category === 'all' || photo.category === category || (photo.also || []).includes(category);
