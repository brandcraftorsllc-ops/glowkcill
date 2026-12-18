// Site content for Glow OKC Illuminations.
import { drivePhotos, driveVideos } from './media';

export const SCRIPT_LINE = 'Make OKC Glow';
export const PHONE = '(580) 402-1024';
export const PHONE_HREF = 'tel:+15804021024';
export const EMAIL = 'glowokcilluminations@gmail.com';
export const FACEBOOK = 'https://www.facebook.com/share/1EENhw67CX/';
export const SERVICE_AREA = 'Oklahoma City Metro';

const CITIES_PHRASE =
  'Oklahoma City, Edmond, Norman, Moore, Yukon, Mustang, Midwest City, Del City and the surrounding OKC metro';

// Main navigation (each item is its own page).
export const NAV_PAGES = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Process', to: '/how-it-works' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const SERVICE_PAGES = [
  { label: 'Christmas Lighting', to: '/christmas-lighting' },
  { label: 'Permanent Lighting', to: '/permanent-lighting' },
  { label: 'Commercial Lighting', to: '/commercial-lighting' },
  { label: 'Landscape Lighting', to: '/landscape-lighting' },
];

export const hero = {
  kicker: SCRIPT_LINE,
  headline: 'Make your property',
  glowWord: 'GLOW.',
  subline:
    'Professional Christmas, permanent, commercial and landscape lighting for homes and businesses across the OKC metro — built with craftsmanship, quality materials and attentive service.',
  primary: { label: 'Get a Free Quote', href: '#contact' },
  secondary: { label: 'See Our Work', href: '#gallery' },
  trust: ['Residential + commercial', 'Craftsmanship-first installs', 'Locally owned in OKC'],
};

export const marquee = [
  'CUSTOM CHRISTMAS LIGHTING',
  'PERMANENT EXTERIOR LIGHTING',
  'COMMERCIAL LIGHTING',
  'LANDSCAPE LIGHTING',
  'RESIDENTIAL + COMMERCIAL',
  'CRAFTSMANSHIP + QUALITY',
  'MAKE OKC GLOW',
];

export const services = {
  eyebrow: 'WHAT WE DO',
  title: 'Lighting that fits homes and businesses.',
  cards: [
    {
      id: 'christmas',
      to: '/christmas-lighting',
      title: 'Custom Christmas Lighting',
      text: 'All-inclusive seasonal lighting: custom design, install, service calls all season and takedown — with reduced pricing for returning customers.',
      cta: 'Explore Christmas lighting',
      image: '/images/photo-b.webp',
      alt: 'Warm white Christmas lights along the roofline of a home, with a wreath on the front.',
      accent: 'blue',
    },
    {
      id: 'permanent',
      to: '/permanent-lighting',
      title: 'Permanent Exterior Lighting',
      text: 'OMNI-certified systems with color-matched tracks, weather-resistant build and smartphone control for everyday architectural lighting.',
      cta: 'Explore permanent lighting',
      image: '/images/gallery/dji-0156-1600.webp',
      alt: 'Aerial night view of a large home with cool white lights tracing every roofline.',
      accent: 'gold',
    },
    {
      id: 'commercial',
      to: '/commercial-lighting',
      title: 'Commercial Lighting',
      text: 'Nighttime visibility, brand identity and curb appeal for businesses — with flexible lighting for promotions, holidays and events.',
      cta: 'Explore commercial lighting',
      image: '/images/gallery/other-design-255-1600.webp',
      alt: 'A restaurant storefront with yellow roofline and awning lights.',
      accent: 'blue',
    },
    {
      id: 'landscape',
      to: '/landscape-lighting',
      title: 'Landscape Lighting',
      text: 'Steps, patios and tree uplighting that extend the look of your property beyond the roofline.',
      cta: 'Explore landscape lighting',
      image: '/images/gallery/other-177-1600.webp',
      alt: 'Deck steps lit with red and blue step lights.',
      accent: 'gold',
    },
  ],
};

export const permanent = {
  eyebrow: 'PERMANENT LIGHTING',
  title: 'Architectural lighting that works every night.',
  lead: 'A professionally installed OMNI system built into your roofline — color-matched tracks, weather-resistant hardware and smartphone control for everyday curb appeal, not just December.',
  cta: 'Ask about permanent lighting',
  blocks: [
    {
      id: 'what',
      icon: 'info',
      title: 'What is permanent lighting',
      text: 'A low-profile lighting system mounted along your roofline that stays up year-round. Use it for everyday architectural lighting, holidays, game days and special events — without ladders or storage bins.',
    },
    {
      id: 'omni',
      icon: 'shield',
      title: 'OMNI certification & product quality',
      text: 'We install OMNI-certified systems chosen for reliability and finish quality. That professional standard is what separates a lasting install from cheaper clip-on alternatives that fade, fail or look unfinished.',
    },
    {
      id: 'how',
      icon: 'settings',
      title: 'How it works',
      text: 'Lights mount on a low-profile, color-matched track that blends with your fascia. From your phone you turn them on, change colors and pick scenes — warm white for every night, or full color when you want to celebrate.',
    },
    {
      id: 'weather',
      icon: 'sun',
      title: 'Built for Oklahoma weather',
      text: 'These systems are designed for outdoor exposure: heat, cold, wind and storms. Proper mounting and quality materials keep the look clean and the performance consistent season after season.',
    },
    {
      id: 'colors',
      icon: 'palette',
      title: 'Colors, scenes & everyday lighting',
      text: 'Warm white for nightly architectural lighting, plus custom holiday colors, game-day colors, patriotic, Halloween, Christmas and more — all from the same system.',
    },
    {
      id: 'who',
      icon: 'users',
      title: 'Who it is for',
      text: 'Homeowners and commercial property owners who want standout curb appeal without yearly install work: busy families, holiday lovers, game-day fans and businesses that want flexible nighttime branding.',
    },
  ],
  colors: [
    { name: 'Warm white', hex: '#FFF4DC' },
    { name: 'Red', hex: '#FF2B2B' },
    { name: 'Green', hex: '#23C552' },
    { name: 'Blue', hex: '#2147FF' },
    { name: 'Purple', hex: '#A31FE0' },
    { name: 'Orange', hex: '#FF7A1A' },
  ],
  colorsImage: {
    src: '/images/gallery/dji-0160-1600.webp',
    alt: 'Front view of a large home with cool white lights on every gable.',
  },
  miniFaq: [
    { q: 'Is permanent lighting only for holidays?', a: 'No. Most clients use warm white as everyday architectural lighting and switch to color for holidays and events.' },
    { q: 'What is OMNI certification?', a: 'OMNI certification reflects a professional product and install standard — better reliability, finish and control than bargain DIY kits.' },
    { q: 'Can I change colors from my phone?', a: 'Yes. Smartphone controls let you adjust colors, brightness and scenes anytime.' },
    { q: 'How do I get pricing?', a: 'Request a free quote. We price each property based on layout, linear footage and the look you want.' },
  ],
};

export const galleryIntro = {
  eyebrow: 'OUR WORK',
  title: 'Real properties. Real lights.',
  filters: [
    { id: 'all', label: 'All' },
    { id: 'christmas', label: 'Christmas' },
    { id: 'permanent', label: 'Permanent' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'landscape', label: 'Landscape' },
  ],
  videoTitle: 'Watch our work',
};

export const gallery = [
  { src: '/images/photo-a.webp', alt: 'A home at night with warm white lights tracing the roofline.', category: 'permanent' },
  { src: '/images/photo-b.webp', alt: 'Warm white Christmas lights along the roofline of a home, with a wreath on the front.', category: 'christmas' },
  { src: '/images/photo-c.webp', alt: 'A brick home at night with colorful Christmas lights outlining the roof and a lit tree in the yard.', category: 'christmas' },
  { src: '/images/photo-d.webp', alt: 'A two-story home outlined in red, green, blue and white lights, with a lit candy cane pole in the front yard.', category: 'christmas' },
  { src: '/images/photo-e.webp', alt: 'A home with red, white and blue Christmas lights running along every gable.', category: 'christmas' },
  {
    src: '/images/photo-install.webp',
    alt: 'Daytime service visit with a ladder set against a home roof during Christmas lighting work.',
    category: 'christmas',
  },
  ...drivePhotos,
];

export const HOME_GALLERY_LIMIT = 9;

export const videos = driveVideos;

export const reviewsIntro = {
  eyebrow: 'REVIEWS',
  title: 'What neighbors say.',
  emptyTitle: 'Share your experience.',
  emptyText: 'Worked with Glow OKC? Leave a review on Facebook and help other homeowners and businesses find us.',
};

export const reviews = [];

export const steps = {
  eyebrow: 'HOW IT WORKS',
  title: 'Simple from start to glow.',
  steps: [
    { title: 'Get in touch', text: 'Call, text or send the quote form. Tell us whether your property is residential or commercial.' },
    { title: 'We design around your property', text: 'We plan lighting around your architecture, landscape and goals — with attention to detail at every line.' },
    { title: 'Install, support and enjoy', text: 'Professional install, quality materials and service you can count on after the lights go up.' },
  ],
};

export const christmasSteps = {
  eyebrow: 'CHRISTMAS PROCESS',
  title: 'What to expect for Christmas lighting.',
  steps: [
    { title: 'Consultation & free quote', text: 'We discuss your property, preferred look and timeline, then provide a clear quote.' },
    { title: 'Custom design', text: 'Every run is planned for your roofline, trees and entrance — not a one-size-fits-all layout.' },
    { title: 'Professional installation', text: 'Our crew installs everything so you never climb a ladder or untangle bins of lights.' },
    { title: 'Season-long service calls', text: 'If something needs attention during the season, we come back. Service is part of the package.' },
    { title: 'Takedown & returning pricing', text: 'We take the lights down when the season ends. Returning customers receive reduced annual pricing.' },
  ],
};

export const permanentSteps = {
  eyebrow: 'PERMANENT PROCESS',
  title: 'What to expect for permanent lighting.',
  steps: [
    { title: 'Consultation & site review', text: 'We walk the property, talk through everyday vs. holiday use and answer questions about the system.' },
    { title: 'System design & quote', text: 'We plan track layout, color matching and control setup, then quote based on your property.' },
    { title: 'Professional installation', text: 'OMNI-certified hardware is mounted cleanly with color-matched tracks and weather-ready finishes.' },
    { title: 'App setup & walkthrough', text: 'We help you set up smartphone controls and show you colors, scenes and everyday settings.' },
    { title: 'Ongoing support', text: 'You keep the system year-round. We stand behind the install and help if you need support later.' },
  ],
};

export const serviceArea = {
  eyebrow: 'SERVICE AREA',
  title: 'Lighting up the OKC metro.',
  cities: ['Oklahoma City', 'Edmond', 'Norman', 'Moore', 'Yukon', 'Mustang', 'Midwest City', 'Del City'],
  note: "Don't see your city? Ask us — we serve homes and businesses throughout the metro.",
};

export const faqIntro = {
  eyebrow: 'QUESTIONS',
  title: 'Straight answers.',
  text: 'Still wondering something? Call or text and ask. No pressure, no sales pitch.',
};

export const homeFaq = [
  {
    q: 'What services do you offer?',
    a: 'Custom Christmas lighting, permanent exterior lighting, commercial lighting and landscape lighting for residential and commercial properties across the OKC metro.',
  },
  {
    q: 'Do you work with businesses as well as homeowners?',
    a: 'Yes. We design and install for homes and commercial properties — storefronts, offices, restaurants and more.',
  },
  {
    q: 'How does pricing work?',
    a: 'Every property is different. Quotes are free and based on layout, linear footage, scope and the look you want. Christmas packages are all-inclusive; permanent systems are priced for your specific install.',
  },
  {
    q: 'What is included with Christmas lighting?',
    a: 'Custom design, installation, service calls throughout the season and takedown. Returning customers receive reduced annual pricing.',
  },
  {
    q: 'What makes your permanent lighting different from cheaper options?',
    a: 'We install OMNI-certified systems with color-matched tracks, weather-resistant build and smartphone controls — a professional finish designed to last, not a temporary clip-on look.',
  },
  {
    q: 'Where do you work?',
    a: `We serve ${CITIES_PHRASE}.`,
  },
  {
    q: 'How do I get a quote?',
    a: `Fill out the form or call ${PHONE}. Quotes are free for residential and commercial projects.`,
  },
];

export const contact = {
  eyebrow: 'FREE QUOTE',
  title: "Let's make your property glow.",
  script: SCRIPT_LINE,
  propertyTypes: ['Residential', 'Commercial'],
  services: [
    'Custom Christmas Lighting',
    'Permanent Exterior Lighting',
    'Commercial Lighting',
    'Landscape Lighting',
    'Not sure / multiple services',
  ],
};

export const footer = {
  blurb:
    'Professional Christmas, permanent, commercial and landscape lighting for homes and businesses across the Oklahoma City metro. Craftsmanship, quality materials and attentive service. Make OKC Glow.',
};

export const christmasPage = {
  hero: {
    eyebrow: 'CHRISTMAS LIGHTING',
    title: 'All-inclusive Christmas lighting, done right.',
    intro:
      'Custom design, professional installation, service calls throughout the season and takedown — so your home or business looks exceptional without the hassle. Returning customers receive reduced annual pricing.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See Our Work', href: '#gallery' },
  },
  what: {
    eyebrow: 'WHY GLOW OKC',
    title: 'A full-service Christmas lighting partner.',
    lead: 'We take pride in craftsmanship and attention to detail. You get a complete seasonal package — not a drop-and-go install.',
    cards: [
      {
        title: 'Custom design',
        text: 'Every layout is planned for your roofline, trees and entrance so the finished look feels intentional and balanced.',
      },
      {
        title: 'Professional installation',
        text: 'Our crew handles the ladders, clips and clean lines so you never climb or store tangled bins of lights.',
      },
      {
        title: 'Service calls all season',
        text: 'If a section needs attention during the season, we come back. Ongoing service is built into the package.',
      },
      {
        title: 'Takedown + returning pricing',
        text: 'We take everything down when the season ends. Come back next year and enjoy reduced annual pricing.',
      },
    ],
  },
  options: {
    eyebrow: 'WARM WHITE OR COLORFUL',
    title: 'Classic warm white, or full color.',
    lead: 'We match the lighting to your property and preference — traditional elegance or a bold holiday statement.',
    cards: [
      { title: 'Warm white', text: 'Classic warm white for a clean, traditional look that photographs beautifully.' },
      { title: 'Multicolor', text: 'Full color when you want the property to stand out for the holidays.' },
    ],
  },
  steps: christmasSteps,
  gallery: { eyebrow: 'OUR WORK', title: 'Christmas lights around the metro.' },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Christmas lighting questions.',
    items: [
      {
        q: 'What is included in your Christmas lighting service?',
        a: 'Custom design, installation, service calls throughout the entire season and takedown. It is an all-inclusive seasonal package.',
      },
      {
        q: 'Do you offer discounts for returning customers?',
        a: 'Yes. Returning customers receive reduced annual pricing so it is easier to keep the tradition going year after year.',
      },
      {
        q: 'What if lights go out during the season?',
        a: 'Service calls are included. Contact us and we will take care of it — you should not be climbing ladders mid-season.',
      },
      {
        q: 'How does Christmas lighting pricing work?',
        a: 'Pricing depends on property size, layout and design. Quotes are free. Tell us about your home or business and we will put together a clear proposal.',
      },
      {
        q: 'Do you light commercial properties for Christmas?',
        a: 'Yes. We design holiday lighting for businesses that want stronger curb appeal and seasonal brand presence.',
      },
      {
        q: 'Where do you install Christmas lighting?',
        a: `Across ${CITIES_PHRASE}.`,
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's get your Christmas lights handled.",
    lead: 'Tell us about your property and we will get back to you with a free quote.',
  },
  crossLink: { text: 'Want lights all year?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const permanentPage = {
  hero: {
    eyebrow: 'PERMANENT LIGHTING',
    title: 'Professional permanent lighting that lasts.',
    intro:
      'OMNI-certified systems with color-matched tracks, weather-resistant hardware and smartphone control — everyday architectural lighting with the flexibility to celebrate any occasion.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Permanent lighting questions.',
    items: [
      {
        q: 'What is OMNI certification?',
        a: 'OMNI certification reflects a professional product and installation standard. It is part of what separates a lasting, clean install from cheaper temporary-looking alternatives.',
      },
      {
        q: 'Can I use permanent lighting every night, not just holidays?',
        a: 'Absolutely. Many clients run warm white as everyday architectural lighting and switch to color for holidays, game days and events.',
      },
      {
        q: 'Are the tracks color-matched to my home?',
        a: 'Yes. We use low-profile, color-matched tracks so the hardware blends with your fascia when the lights are off.',
      },
      {
        q: 'How do smartphone controls work?',
        a: 'From your phone you can turn lights on or off, change colors, adjust brightness and select scenes anytime.',
      },
      {
        q: 'How weather-resistant is the system?',
        a: 'These systems are built for outdoor exposure year-round. Proper professional mounting and quality materials are designed for Oklahoma conditions.',
      },
      {
        q: 'What kind of warranty or maintenance should I expect?',
        a: 'We stand behind a professional install and help with support after the system is up. Ask us during your quote for current warranty details on the product we recommend for your property.',
      },
      {
        q: 'How is permanent lighting priced?',
        a: 'Pricing is based on linear footage, roof complexity and design goals. Request a free quote and we will price it for your specific property.',
      },
    ],
  },
  gallery: { eyebrow: 'OUR WORK', title: 'Permanent lighting installs.' },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's plan permanent lighting for your property.",
    lead: 'Tell us about your home or business and we will get back to you with a free quote.',
  },
  crossLink: { text: 'Looking for holiday lighting?', label: 'See Christmas lighting', to: '/christmas-lighting' },
};

export const commercialPage = {
  hero: {
    eyebrow: 'COMMERCIAL LIGHTING',
    title: 'Lighting that works for your business after dark.',
    intro:
      'Increase nighttime visibility, reinforce brand identity and elevate curb appeal — with flexible lighting for promotions, holidays and special events across the OKC metro.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See commercial work', href: '#gallery' },
  },
  what: {
    eyebrow: 'WHY BUSINESSES CHOOSE GLOW OKC',
    title: 'More than lights — a nighttime presence.',
    lead: 'We design commercial lighting with the same craftsmanship and attention to detail as our residential work, tailored to how your business shows up after sunset.',
    cards: [
      {
        title: 'Nighttime visibility',
        text: 'Help customers find you and feel welcome with lighting that makes your property stand out safely and clearly.',
      },
      {
        title: 'Brand identity',
        text: 'Use color and architectural lighting to reinforce your brand after dark — consistent, intentional and professional.',
      },
      {
        title: 'Curb appeal that converts',
        text: 'A polished nighttime exterior signals quality before guests walk through the door.',
      },
      {
        title: 'Promotions, holidays & events',
        text: 'Customize lighting for seasonal campaigns, holidays and special events without starting from scratch every time.',
      },
    ],
  },
  gallery: { eyebrow: 'OUR WORK', title: 'Commercial lighting around OKC.' },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Commercial lighting questions.',
    items: [
      {
        q: 'What types of commercial properties do you light?',
        a: 'Restaurants, storefronts, offices and other commercial exteriors across the Oklahoma City metro. Tell us about your property and goals.',
      },
      {
        q: 'Can lighting change for holidays and promotions?',
        a: 'Yes. Permanent and seasonal options can be designed so you can shift colors and looks for promotions, holidays and events.',
      },
      {
        q: 'Do you offer Christmas lighting for businesses?',
        a: 'Yes. Commercial Christmas lighting is available as an all-inclusive seasonal package with design, install, service and takedown.',
      },
      {
        q: 'How do commercial quotes work?',
        a: 'Quotes are free. We review your building, goals and timeline, then recommend the right mix of permanent, seasonal or landscape lighting.',
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's light up your business.",
    lead: 'Tell us about your commercial property and we will get back to you with a free quote.',
  },
  crossLink: { text: 'Also lighting homes year-round?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const landscapePage = {
  hero: {
    eyebrow: 'LANDSCAPE LIGHTING',
    title: 'Steps, patios and trees that glow after dark.',
    intro:
      'Extend the look of your property beyond the roofline with landscape lighting — step lights, patio lighting and permanent uplights on trees designed with the same attention to detail as our architectural installs.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See landscape work', href: '#gallery' },
  },
  what: {
    eyebrow: 'WHAT WE LIGHT',
    title: 'Landscape lighting that feels intentional.',
    lead: 'Whether you want safer walkways, a warmer patio or dramatic tree lighting, we plan each layer to complement your home or business.',
    cards: [
      {
        title: 'Steps lighting',
        text: 'Subtle step lights improve safety and guide guests while adding a finished nighttime look.',
      },
      {
        title: 'Patio lights',
        text: 'Patio and outdoor living spaces get inviting light for evenings, gatherings and year-round use.',
      },
      {
        title: 'Tree uplighting',
        text: 'Permanent uplights on trees create depth and drama that pairs beautifully with roofline lighting.',
      },
      {
        title: 'Paired with architectural lighting',
        text: 'Landscape lighting works especially well alongside Christmas or permanent roofline systems for a complete property glow.',
      },
    ],
  },
  gallery: { eyebrow: 'OUR WORK', title: 'Landscape lighting details.' },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Landscape lighting questions.',
    items: [
      {
        q: 'What landscape features do you light?',
        a: 'Common requests include steps, patios and permanent uplights on trees. Share photos of your property and we will recommend a plan.',
      },
      {
        q: 'Can landscape lighting be added with permanent roofline lighting?',
        a: 'Yes. Many clients combine landscape lighting with permanent or Christmas lighting for a cohesive nighttime look.',
      },
      {
        q: 'Is landscape lighting only for homes?',
        a: 'No. Businesses use landscape lighting for entrances, patios and outdoor seating to improve ambiance and curb appeal.',
      },
      {
        q: 'How is landscape lighting priced?',
        a: 'Pricing depends on the number of fixtures, wiring path and design goals. Quotes are free.',
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's plan your landscape lighting.",
    lead: 'Tell us about the steps, patio or trees you want lit and we will get back to you with a free quote.',
  },
  crossLink: { text: 'Need roofline lighting too?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const seo = {
  '/': {
    title: 'Christmas, Permanent & Commercial Lighting in Oklahoma City | Glow OKC Illuminations',
    description: `Professional Christmas, permanent, commercial and landscape lighting for homes and businesses across ${CITIES_PHRASE}. Craftsmanship, quality materials and free quotes from Glow OKC Illuminations.`,
    image: '/images/photo-a.webp',
  },
  '/christmas-lighting': {
    title: 'Christmas Lighting in Oklahoma City | All-Inclusive Install & Service | Glow OKC',
    description: `All-inclusive Christmas lighting with custom design, installation, season-long service calls and takedown in ${CITIES_PHRASE}. Reduced annual pricing for returning customers.`,
    image: '/images/photo-b.webp',
    crumb: 'Christmas Lighting',
  },
  '/permanent-lighting': {
    title: 'Permanent Exterior Lighting in Oklahoma City | OMNI Systems | Glow OKC',
    description: `OMNI-certified permanent exterior lighting with color-matched tracks, weather-resistant build and smartphone controls in ${CITIES_PHRASE}. Everyday architectural lighting done professionally.`,
    image: '/images/gallery/dji-0156-1600.webp',
    crumb: 'Permanent Lighting',
  },
  '/commercial-lighting': {
    title: 'Commercial Lighting in Oklahoma City | Storefronts & Businesses | Glow OKC',
    description: `Commercial exterior lighting for nighttime visibility, brand identity and curb appeal across ${CITIES_PHRASE}. Flexible lighting for promotions, holidays and events.`,
    image: '/images/gallery/other-design-255-1600.webp',
    crumb: 'Commercial Lighting',
  },
  '/landscape-lighting': {
    title: 'Landscape Lighting in Oklahoma City | Steps, Patio & Tree Lights | Glow OKC',
    description: `Landscape lighting for steps, patios and tree uplighting across ${CITIES_PHRASE}. Professional outdoor lighting that complements your home or business.`,
    image: '/images/gallery/other-177-1600.webp',
    crumb: 'Landscape Lighting',
  },
  '/gallery': {
    title: 'Gallery: Christmas, Permanent, Commercial & Landscape Lighting | Glow OKC',
    description: `Photos and videos of Christmas, permanent, commercial and landscape lighting installs around ${CITIES_PHRASE} by Glow OKC Illuminations.`,
    image: '/images/gallery/dji-0156-1600.webp',
    crumb: 'Gallery',
  },
  '/reviews': {
    title: 'Reviews | Glow OKC Illuminations',
    description: 'What neighbors and local businesses say about Glow OKC Illuminations. Share your experience on Facebook.',
    image: '/images/photo-a.webp',
    crumb: 'Reviews',
  },
  '/how-it-works': {
    title: 'How It Works | Christmas & Permanent Lighting Process | Glow OKC',
    description: `See what to expect from consultation through install and ongoing service for Christmas and permanent lighting across ${CITIES_PHRASE}.`,
    image: '/images/gallery/dji-0144-1600.webp',
    crumb: 'How It Works',
  },
  '/faq': {
    title: 'FAQ: Pricing, Warranties, Service Calls & Installation | Glow OKC',
    description:
      'Answers about pricing, warranties, maintenance, service calls, annual pricing, product quality and installation from Glow OKC Illuminations in Oklahoma City.',
    image: '/images/photo-b.webp',
    crumb: 'FAQ',
  },
  '/contact': {
    title: 'Contact & Free Quote | Residential & Commercial Lighting | Glow OKC',
    description: `Request a free quote for Christmas, permanent, commercial or landscape lighting. Call or text ${PHONE}. Serving ${CITIES_PHRASE}.`,
    image: '/images/photo-a.webp',
    crumb: 'Contact',
  },
};

export const extraPages = {
  gallery: {
    eyebrow: 'OUR WORK',
    title: 'Real properties. Real lights.',
    intro: 'Browse Christmas, permanent, commercial and landscape lighting installs from around the metro.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'Watch our work', href: '#videos' },
  },
  reviews: {
    eyebrow: 'REVIEWS',
    title: 'What neighbors say.',
    intro: 'We take pride in every install. Worked with us? Share your experience on Facebook.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  process: {
    eyebrow: 'HOW IT WORKS',
    title: 'Two clear processes. One standard of care.',
    intro:
      'Christmas and permanent lighting each follow their own path — from first consultation through install and ongoing service — with craftsmanship and clear communication at every step.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See Our Work', href: '/gallery' },
  },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Straight answers.',
    intro: 'Pricing, warranties, maintenance, service calls, annual pricing, product quality and installation — answered clearly.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's make your property glow.",
    lead: 'Tell us about your home or business and we will get back to you with a free quote.',
  },
};
