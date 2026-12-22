// Shared site content for GlowOKC Illuminations: navigation, home page, FAQ page, contact and SEO.
// Service page copy is in services.js. Photos and videos are in media.js.

export const SCRIPT_LINE = 'Make OKC Glow';
export const PHONE = '(580) 402-1024';
export const PHONE_HREF = 'tel:+15804021024';
export const EMAIL = 'glowokcilluminations@gmail.com';
export const FACEBOOK = 'https://www.facebook.com/share/1EENhw67CX/';
export const SERVICE_AREA = 'Oklahoma City Metro';
// TODO(client): business hours, e.g. 'Mon to Sat, 8am to 6pm'. The Contact page shows the row once this is filled in.
export const HOURS = '';

const CITIES_PHRASE =
  'Oklahoma City, Edmond, Norman, Moore, Yukon, Mustang, Midwest City, Del City and the surrounding OKC metro';

// Main navigation (each item is its own page).
export const NAV_PAGES = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Process', to: '/process' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export const SERVICE_PAGES = [
  { label: 'Christmas Lighting', to: '/christmas-lighting' },
  { label: 'Permanent Lighting', to: '/permanent-lighting' },
  { label: 'Commercial Lighting', to: '/commercial-lighting' },
  { label: 'Landscape & Outdoor Living', to: '/landscape-lighting' },
];

export const hero = {
  kicker: SCRIPT_LINE,
  headline: 'Make your property',
  glowWord: 'GLOW.',
  subline:
    'Christmas lighting installation, taken down for you in January, and permanent lighting you control from your phone all year. For homes and businesses in the Oklahoma City metro.',
  primary: { label: 'Get a Free Quote', href: '#contact' },
  secondary: { label: 'See Our Work', href: '#gallery' },
  photo: 'christmas/DJI_0175',
  trust: ['Homes and businesses', 'Service calls all season', 'Locally owned in OKC'],
};

export const marquee = [
  'CHRISTMAS LIGHTING',
  'PERMANENT ROOFLINE LIGHTING',
  'COMMERCIAL LIGHTING',
  'LANDSCAPE & OUTDOOR LIVING',
  'DESIGN · INSTALL · SERVICE · TAKEDOWN',
  'MAKE OKC GLOW',
];

export const services = {
  eyebrow: 'WHAT WE DO',
  title: 'Which kind of lighting are you after?',
  cards: [
    {
      id: 'christmas',
      to: '/christmas-lighting',
      title: 'Christmas Lighting',
      text: 'We design the display, hang it, fix anything that goes dark during the season and take it down after the holidays.',
      cta: 'Christmas lighting details',
      photo: 'christmas/DJI_0144',
      accent: 'blue',
    },
    {
      id: 'permanent',
      to: '/permanent-lighting',
      title: 'Permanent Lighting',
      text: 'An aluminum track under the eaves with LEDs you control from an app: warm white every night, any color when you want it.',
      cta: 'Permanent lighting details',
      photo: 'permanent/design-271-clean',
      accent: 'gold',
    },
    {
      id: 'commercial',
      to: '/commercial-lighting',
      title: 'Commercial Lighting',
      text: 'Rooflines, patios and storefronts that are easy to find at night and can switch colors for a promotion or a holiday.',
      cta: 'Commercial lighting details',
      photo: 'landscape/13-clean',
      accent: 'blue',
    },
    {
      id: 'landscape',
      to: '/landscape-lighting',
      title: 'Landscape & Outdoor Living',
      text: 'Tree uplighting, step lights, stone walls, patios and docks, run from the same app as a permanent roofline.',
      cta: 'Landscape and patio details',
      photo: 'landscape/166-clean',
      accent: 'gold',
    },
  ],
};

// Home page teaser for permanent lighting. The full details live on /permanent-lighting.
export const permanent = {
  eyebrow: 'PERMANENT LIGHTING',
  title: 'What if the lights never had to come down?',
  lead: 'A permanent system stays on the house year-round. Most owners run warm white every evening and switch to color for holidays and game days.',
  cta: 'How permanent lighting works',
  blocks: [
    {
      id: 'what',
      icon: 'info',
      title: 'No more ladders every fall',
      text: 'The lights sit in a low-profile track under the eaves. There is nothing to hang in November or take down in January.',
    },
    {
      id: 'how',
      icon: 'settings',
      title: 'Run it from your phone',
      text: 'Set a dusk-to-bedtime schedule, pick a saved scene or change a single light. The app works on Wi-Fi, Bluetooth or remotely.',
    },
    {
      id: 'weather',
      icon: 'sun',
      title: 'Low-key in daylight',
      text: 'The aluminum track is powder-coated to match your trim, so the house keeps its look when the lights are off.',
    },
    {
      id: 'warranty',
      icon: 'shield',
      title: 'Lifetime coverage',
      text: 'Defined main components are covered for life, and coverage can move to the next owner if you sell in the first 5 years.',
    },
    {
      id: 'colors',
      icon: 'palette',
      title: 'Warm white, or any color',
      text: 'Each light has a dedicated warm white diode for everyday use, plus full color for Christmas, Halloween, the Fourth and game days.',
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
  colorsPhoto: 'permanent/design-272-clean',
};

export const galleryFilters = [
  { id: 'all', label: 'All' },
  { id: 'christmas', label: 'Christmas' },
  { id: 'permanent', label: 'Permanent' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'landscape', label: 'Landscape' },
];

// Home page gallery: six photos at most, with at least one for every filter tab.
export const homeGallery = {
  title: 'Recent work around OKC',
  note: 'Christmas photos are our own installs. The permanent, commercial and landscape photos are example installations.',
  photos: [
    'christmas/DJI_0175',
    'christmas/DJI_0150',
    'christmas/DJI_0130',
    'permanent/design-268-clean',
    'commercial/design-256-clean',
    'landscape/178-clean',
  ],
};

export const homeVideos = {
  title: 'A closer look at how we install, and what it feels like to come home to it.',
};

export const reviewsIntro = {
  eyebrow: 'REVIEWS',
  title: 'What neighbors say.',
  emptyTitle: 'Share your experience.',
  emptyText: 'Worked with GlowOKC? Leave a review on Facebook and help other homeowners and businesses find us.',
};

// TODO(client): add Google reviews. The home page section stays hidden while this list is empty. Never add sample reviews.
export const reviews = [];

// Short version for the home page. The full 01-05 steps are only on /process.
export const homeSteps = {
  title: 'How it works, in short',
  steps: [
    { title: 'Free on-site quote', text: 'We look at the property and price it.' },
    { title: 'Professional installation', text: 'Our crew hangs, wires and tests everything.' },
    { title: 'We maintain it', text: 'If something needs attention, you call us.' },
  ],
  link: 'See the full process',
};

export const christmasSteps = {
  eyebrow: 'CHRISTMAS PROCESS',
  title: 'Christmas lighting, from quote to takedown',
  steps: [
    { title: 'Free quote', text: 'We look at the roofline, trees, walkway and power outlets, then quote the design you pick.' },
    { title: 'Design', text: 'Runs, colors and spacing are planned for your house, not copied from the last one.' },
    { title: 'Install day', text: 'Our crew hangs everything and tests it with you before we leave.' },
    { title: 'Service calls', text: 'A section goes dark mid-season? Call or text and we come back to fix it.' },
    { title: 'Takedown', text: 'We remove it all after the holidays. Next year, returning customers pay a reduced rate.' },
  ],
};

export const permanentSteps = {
  eyebrow: 'PERMANENT PROCESS',
  title: 'Permanent lighting, from site visit to app setup',
  steps: [
    { title: 'Site visit', text: 'We measure the roofline, check the eaves and fascia, and find the best spot for the power supply.' },
    { title: 'Design and quote', text: 'You pick the track color and which rooflines to light. We send a quote based on linear footage.' },
    { title: 'Installation', text: 'Track and lights are mounted, wired and tested. Most homes take a day.' },
    { title: 'App setup', text: 'We set up the app on your phone, build your first schedules and show you how to make scenes.' },
    { title: 'After the install', text: 'Questions, new scenes or a light that needs attention: call us directly.' },
  ],
};

export const serviceArea = {
  eyebrow: 'SERVICE AREA',
  title: 'Where do we work?',
  cities: ['Oklahoma City', 'Edmond', 'Norman', 'Moore', 'Yukon', 'Mustang', 'Midwest City', 'Del City'],
  note: "Don't see your city? Ask us. We work throughout the metro.",
};

// FAQ page only. Questions about one service in depth live on that service page (data/services.js).
// No question may appear in both places.
export const faqTabs = [
  {
    id: 'general',
    label: 'General',
    links: [
      { label: 'Commercial lighting', to: '/commercial-lighting' },
      { label: 'Landscape & outdoor living', to: '/landscape-lighting' },
    ],
    items: [
      {
        q: 'What is the difference between Christmas lighting and permanent lighting?',
        a: 'Christmas lighting goes up for the season and comes down after the holidays. Permanent lighting is mounted once under the eaves and stays there, so you can use it any night of the year.',
      },
      { q: 'Which areas do you serve?', a: `${CITIES_PHRASE}.` },
      { q: 'How do I get a quote?', a: `Use the form on the Contact page, or call or text ${PHONE}. Quotes are free.` },
      { q: 'How soon can you get to my property?', a: 'It depends on the season. Fall is the busiest time, so tell us your deadline when you reach out and we will give you real dates.' },
      // TODO(client): confirm payment methods, deposit and financing.
      { q: 'How does payment work?', a: 'Your quote lists the price and when payment is due. Ask us about payment options when we go over it with you.' },
      { q: 'Do you work with businesses as well as homeowners?', a: 'Yes. We light restaurants, storefronts, offices and other buildings, for the holidays and year-round.' },
    ],
  },
  {
    id: 'christmas',
    label: 'Christmas',
    links: [{ label: 'Christmas lighting', to: '/christmas-lighting' }],
    items: [
      { q: 'How is Christmas lighting priced?', a: 'By the size of the house, the number of rooflines, trees and features, and the design you choose.' },
      // TODO(client): confirm the returning-customer discount still applies.
      { q: 'Do returning customers pay less?', a: 'Yes. After your first season you get a reduced rate each year you come back.' },
      { q: 'Can you decorate a storefront or office for the holidays?', a: 'Yes. Businesses get the same start-to-finish service as homes, scheduled around opening hours.' },
    ],
  },
  {
    id: 'permanent',
    label: 'Permanent',
    links: [{ label: 'Permanent lighting', to: '/permanent-lighting' }],
    items: [
      { q: 'How is permanent lighting priced?', a: 'By linear footage, roof height and how complex the roofline is. We measure before we quote.' },
      { q: 'Do I have to use colors?', a: 'No. Plenty of people only ever run warm white. The colors are there for the nights you want them.' },
      { q: 'Will it hold up to Oklahoma weather?', a: 'The lights are IP68 rated and the track is aluminum, so the system is made to stay outside through heat, cold, wind and storms.' },
      { q: 'Can I start with the front of the house and add more later?', a: 'Yes. Tell us what you may add so we plan the power and controls for it from the start.' },
    ],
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
    'Landscape & Outdoor Living',
    'Not sure / multiple services',
  ],
};

// `/contact?service=<key>` pre-selects the service. The placeholder follows the selected service.
export const SERVICE_PARAMS = {
  christmas: 'Custom Christmas Lighting',
  permanent: 'Permanent Exterior Lighting',
  commercial: 'Commercial Lighting',
  landscape: 'Landscape & Outdoor Living',
};
export const DETAILS_PLACEHOLDERS = {
  'Custom Christmas Lighting': 'e.g., two-story brick home, roofline and front bushes, warm white',
  'Permanent Exterior Lighting': 'e.g., about 140 ft of roofline, want warm white daily plus holiday colors',
  'Commercial Lighting': 'e.g., restaurant storefront, about 200 ft, want brand colors',
  'Landscape & Outdoor Living': 'e.g., 3 large oaks out front, back deck steps and patio',
};
export const DEFAULT_PLACEHOLDER = 'Tell us about the property and what you want lit';

export const homeQuote = {
  title: 'Get a free quote',
  text: 'Leave your number and we will call you back.',
};

export const footer = {
  blurb: 'Christmas, permanent, commercial and landscape lighting for homes and businesses in the Oklahoma City metro.',
};

export const seo = {
  '/': {
    title: 'Christmas, Permanent & Commercial Lighting in Oklahoma City | GlowOKC Illuminations',
    description: `Christmas lighting with install, service and takedown, plus permanent, commercial and landscape lighting across ${CITIES_PHRASE}. Free quotes.`,
    image: '/assets/images/christmas/DJI_0175.jpg',
  },
  '/christmas-lighting': {
    title: 'Christmas Light Installation in Oklahoma City | GlowOKC',
    description: `Christmas light design, installation, season-long service calls and takedown in ${CITIES_PHRASE}. Reduced pricing for returning customers.`,
    image: '/assets/images/christmas/DJI_0175.jpg',
    crumb: 'Christmas Lighting',
  },
  '/permanent-lighting': {
    title: 'Permanent Roofline Lighting in Oklahoma City | GlowOKC',
    description: `Permanent LED roofline lighting with app control, a dedicated warm white, IP68-rated lights and lifetime coverage on defined main components. Installed across ${CITIES_PHRASE}.`,
    image: '/assets/images/permanent/design-268-clean.webp',
    crumb: 'Permanent Lighting',
  },
  '/commercial-lighting': {
    title: 'Commercial Exterior Lighting in Oklahoma City | GlowOKC',
    description: `Permanent roofline, bistro, strip and holiday lighting for restaurants, storefronts, offices and venues across ${CITIES_PHRASE}.`,
    image: '/assets/images/commercial/design-256-clean.webp',
    crumb: 'Commercial Lighting',
  },
  '/landscape-lighting': {
    title: 'Landscape & Outdoor Living Lighting in Oklahoma City | GlowOKC',
    description: `Tree uplighting, step lights, stone wall, patio and dock lighting in warm white or color across ${CITIES_PHRASE}.`,
    image: '/assets/images/landscape/178-clean.webp',
    crumb: 'Landscape & Outdoor Living',
  },
  '/gallery': {
    title: 'Gallery: Christmas, Permanent, Commercial & Landscape Lighting | GlowOKC',
    description: `Photos of GlowOKC holiday installs around ${CITIES_PHRASE}, plus examples of the permanent, commercial and landscape systems we install.`,
    image: '/assets/images/christmas/DJI_0144.jpg',
    crumb: 'Gallery',
  },
  '/reviews': {
    title: 'Reviews | GlowOKC Illuminations',
    description: 'What neighbors and local businesses say about GlowOKC Illuminations. Share your experience on Facebook.',
    image: '/assets/images/christmas/DJI_0150.jpg',
    crumb: 'Reviews',
  },
  '/process': {
    title: 'How It Works | Christmas & Permanent Lighting Process | GlowOKC',
    description: `What to expect from quote to install and service for Christmas and permanent lighting across ${CITIES_PHRASE}.`,
    image: '/assets/images/christmas/DJI_0144.jpg',
    crumb: 'Process',
  },
  '/faq': {
    title: 'FAQ: Service Area, Quotes, Scheduling & Payment | GlowOKC',
    description: 'Answers about service area, quotes, scheduling, payment and pricing from GlowOKC Illuminations in Oklahoma City.',
    image: '/assets/images/christmas/DJI_0137.jpg',
    crumb: 'FAQ',
  },
  '/contact': {
    title: 'Contact & Free Quote | Residential & Commercial Lighting | GlowOKC',
    description: `Request a free quote for Christmas, permanent, commercial or landscape lighting. Call or text ${PHONE}. Serving ${CITIES_PHRASE}.`,
    image: '/assets/images/christmas/DJI_0150.jpg',
    crumb: 'Contact',
  },
};

export const extraPages = {
  gallery: {
    hero: {
      eyebrow: 'GALLERY',
      title: 'See the lights before you pick yours',
      intro:
        'The Christmas photos are homes GlowOKC Illuminations lit around the metro. The permanent, commercial and landscape photos are example installations of the systems we install.',
    },
    cta: { title: 'See one that looks like your place?', text: 'Tell us which photo caught your eye and we will quote something like it.' },
  },
  reviews: {
    hero: {
      eyebrow: 'REVIEWS',
      title: 'How did we do?',
      intro: 'If GlowOKC Illuminations lit your home or business, a few words on Facebook help your neighbors find us.',
    },
    cta: { title: 'Not a customer yet?', text: 'Start with a free quote and see how we work.' },
  },
  process: {
    hero: {
      eyebrow: 'PROCESS',
      title: 'What happens after you call?',
      intro:
        'GlowOKC Illuminations runs Christmas lighting as a seasonal service, from install to takedown. Permanent lighting goes up once and is handed over to you. Here is each one, step by step.',
    },
    cta: { title: 'Step one is a phone call or a form', text: 'Either way, the quote costs nothing.' },
  },
  faq: {
    hero: {
      eyebrow: 'FAQ',
      title: 'Common questions',
      intro: 'The basics of working with GlowOKC Illuminations. For details on one kind of lighting, each service page has its own answers.',
    },
    cta: { title: "Didn't find your question?", text: 'Call or text and ask, or send the details with a quote request.' },
  },
};
