// Photos and videos supplied by the client (Google Drive, Dec 2026).
// Each photo has an 800px thumbnail and a 1600px full-size WebP in /public/images/gallery.
// Categories: 'christmas' | 'permanent' | 'commercial' | 'landscape'

const p = (slug, category, alt, w = 800, h = 450) => ({
  src: `/images/gallery/${slug}-1600.webp`,
  thumb: `/images/gallery/${slug}-800.webp`,
  w,
  h,
  category,
  alt,
});

const other = (slug, category, alt, h = 600) => p(`other-${slug}`, category, alt, 800, h);

export const drivePhotos = [
  // Glow OKC drone photos
  p('dji-0144', 'christmas', 'Aerial night view of a home with multicolor roofline lights and a lit tree in the front yard.'),
  p('dji-0156', 'permanent', 'Aerial night view of a large home with cool white lights tracing every roofline.'),
  p('dji-0161', 'permanent', 'Aerial night view of a two-story home outlined in purple roofline lights.'),
  p('dji-0175', 'christmas', 'Aerial view of a home outlined in red, white and blue lights at night.'),
  p('dji-0136', 'permanent', 'A home at night with warm white roofline lights and green accent lights over the garage.'),
  p('dji-0163', 'permanent', 'A two-story home with pink and white roofline lights at night.'),
  p('dji-0148', 'christmas', 'A home with red, white and blue lights along the roofline and porch.'),
  p('dji-0152', 'christmas', 'A home with white roofline lights, green garage lighting and a tree wrapped in red lights.'),
  p('dji-0166', 'permanent', 'A home with pink and purple roofline lights at night.'),
  p('dji-0130', 'permanent', 'Aerial view of a farmhouse at dusk with blue lights along the roofline.'),
  p('dji-0131', 'permanent', 'A farmhouse at sunset lit with blue roofline lights.'),
  p('dji-0132', 'permanent', 'A farmhouse at sunset with lights along the porch and roofline.'),
  p('dji-0133', 'permanent', 'Wide aerial view of a farmhouse at sunset with blue roofline lights.'),
  p('dji-0134', 'permanent', 'Aerial night view of a home with warm white roofline lights and green accent lights on porch posts.'),
  p('dji-0135', 'permanent', 'Aerial night view of a neighborhood with a home outlined in warm white lights.'),
  p('dji-0137', 'permanent', 'Aerial night view of a home with warm white lights on every roof peak.'),
  p('dji-0138', 'permanent', 'A home with warm white roofline lights and green lights by the entrance.'),
  p('dji-0139', 'permanent', 'Close aerial view of white lights running along a dark shingle roof.'),
  p('dji-0140', 'christmas', 'Close-up of warm white lights tracing the roof peaks with green-lit shrubs below.'),
  p('dji-0141', 'christmas', 'Close aerial view of white roofline lights and trees wrapped in green lights.'),
  p('dji-0142', 'christmas', 'Roof corner with white lights and a tree wrapped in green lights.'),
  p('dji-0143', 'christmas', 'White roofline lights meeting at a corner above green-lit trees.'),
  p('dji-0145', 'christmas', 'Aerial night view of a home with purple and multicolor roofline lights and a lit tree.'),
  p('dji-0146', 'christmas', 'A home outlined in warm orange lights at night.'),
  p('dji-0147', 'christmas', 'A home outlined in warm orange lights with string lights along the front walk.'),
  p('dji-0150', 'permanent', 'A two-story home with white roofline lights and green lights over the garage.'),
  p('dji-0151', 'permanent', 'A home with white roofline lights and a glowing green garage.'),
  p('dji-0154', 'christmas', 'Neighboring homes lit in blue and in multicolor, with a tree wrapped in red lights.'),
  p('dji-0157', 'permanent', 'A large home with cool white lights tracing every roofline.'),
  p('dji-0158', 'permanent', 'Aerial view of a large home with cool white roofline lights.'),
  p('dji-0160', 'permanent', 'Front view of a large home with cool white lights on every gable.'),
  p('dji-0164', 'permanent', 'A two-story home with pink and white roofline lights.'),
  p('dji-0165', 'permanent', 'A lit two-story home with pink and white lights along the roof.'),
  p('dji-0167', 'permanent', 'Aerial view of a home with pink and purple roofline lights.'),
  p('dji-0168', 'permanent', 'A home with white roofline lights at night.'),
  p('dji-0170', 'christmas', 'A home with green, red and white roofline lights.'),
  p('dji-0171', 'christmas', 'A home with multicolor roofline lights and a lit tree in the yard.'),
  p('dji-0172', 'christmas', 'A home with red and white roofline lights and a lit tree.'),
  p('dji-0173', 'christmas', 'Aerial view of a home with red and white roofline lights.'),
  p('dji-0174', 'christmas', 'A home outlined in red and white lights at night.'),

  // Landscape lighting
  other('1', 'landscape', 'Trees uplit in pink and magenta at night.', 1067),
  other('177', 'landscape', 'Deck steps lit with red and blue step lights.'),
  other('178', 'landscape', 'Trees uplit in red and white at night.'),
  other('2', 'landscape', 'Close-up of warm white deck step lights.', 1067),
  other('166', 'landscape', 'A covered boat dock with blue accent lights at sunset.'),
  other('179', 'landscape', 'A boat dock with red and blue lights reflected on the water.'),

  // Commercial lighting
  other('13', 'commercial', 'String lights hung across a street at night.'),
  other('159', 'commercial', 'A commercial building lit in red, white and blue.'),
  other('162', 'commercial', 'An outdoor bar lit with color-changing accent lights.'),
  other('163', 'commercial', 'A building with color-changing roofline lights and string lights.'),
  other('design-255', 'commercial', 'A restaurant storefront with yellow roofline and awning lights.'),
  other('design-256', 'commercial', 'A restaurant patio and storefront with multicolor roofline lights.'),
  other('design-257', 'commercial', 'A restaurant storefront lit in blue.'),
  other('design-259', 'commercial', 'A restaurant storefront lit in red and white.'),
  other('design-260', 'commercial', 'A restaurant storefront lit in teal and green.'),
  other('design-261', 'commercial', 'A restaurant storefront lit in magenta.'),
  other('design-262', 'commercial', 'A restaurant patio and storefront lit in purple and blue.'),
  other('design-263', 'commercial', 'A restaurant storefront lit in purple.'),
  other('design-264', 'commercial', 'A restaurant storefront lit in green.'),
  other('design-265', 'commercial', 'A restaurant patio and storefront lit in blue and teal.'),

  // Permanent soffit / architectural residential
  other('design-268', 'permanent', 'A two-story white home with soffit lights at dusk.'),
  other('design-269', 'permanent', 'A two-story white home with warm white soffit lights.'),
  other('design-270', 'permanent', 'A two-story white home with red soffit lights.'),
  other('design-271', 'permanent', 'A two-story white home with green soffit lights.'),
  other('design-272', 'permanent', 'A two-story white home with magenta soffit lights.'),
  other('design-273', 'permanent', 'A two-story white home with green soffit lights at dusk.'),
  other('design-274', 'permanent', 'Side view of a two-story white home with warm white soffit lights.'),
];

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
  v('warm-and-cozy', 'Warm and Cozy', 'horizontal', { captions: '/videos/warm-and-cozy.en.vtt' }),
  v('lighting-showcase', 'Lighting showcase', 'vertical'),
  v('dji-0149', 'Drone flyover: red and white lights', 'horizontal'),
  v('dji-0153', 'Drone flyover: white and green lights', 'horizontal'),
  v('dji-0155', 'Drone flyover: blue roofline lights', 'horizontal'),
  v('dji-0159', 'Drone flyover: cool white roofline', 'horizontal'),
  v('dji-0162', 'Drone flyover: purple roofline lights', 'horizontal'),
  v('dji-0169', 'Drone flyover: white roofline lights', 'horizontal'),
  v('dji-0176', 'Drone flyover: purple roofline lights', 'horizontal'),
];
