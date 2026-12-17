// Content extracted verbatim from the reference site (see /reference),
// plus the client's photos/videos (./media.js) and the extra pages they requested.
import { drivePhotos, driveVideos } from './media';

export const SCRIPT_LINE = 'Make OKC Glow';
export const PHONE = '(580) 402-1024';
export const PHONE_HREF = 'tel:+15804021024';
export const EMAIL = 'glowokcilluminations@gmail.com';
export const FACEBOOK = 'https://www.facebook.com/share/1EENhw67CX/';
export const SERVICE_AREA = 'Oklahoma City Metro';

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
];

export const hero = {
  kicker: SCRIPT_LINE,
  headline: 'Make your home',
  glowWord: 'GLOW.',
  subline: 'Custom Christmas and permanent exterior lighting across the OKC metro.',
  primary: { label: 'Get a Free Quote', href: '#contact' },
  secondary: { label: 'See Our Work', href: '#gallery' },
  trust: ['Free quotes', 'Christmas + year-round', 'Locally owned in OKC'],
};

export const marquee = [
  'CUSTOM CHRISTMAS LIGHTING',
  'PERMANENT EXTERIOR LIGHTING',
  'FREE QUOTES',
  'LOCALLY OWNED IN OKC',
  'MAKE OKC GLOW',
];

export const services = {
  eyebrow: 'WHAT WE DO',
  title: 'Two ways to light your home.',
  cards: [
    {
      id: 'christmas',
      to: '/christmas-lighting',
      title: 'Custom Christmas Lighting',
      text: 'Seasonal lighting designed around your roofline, trees and entrance.',
      cta: 'Ask about Christmas lighting',
      image: '/images/photo-b.webp',
      alt: 'Warm white Christmas lights along the roofline of a home, with a wreath on the front.',
      accent: 'blue',
    },
    {
      id: 'permanent',
      to: '/permanent-lighting',
      title: 'Permanent Exterior Lighting',
      text: 'Year-round. Install once, use it every holiday and every night.',
      cta: 'See permanent lighting',
      image: '/images/photo-a.webp',
      alt: 'A home at night with warm white lights tracing the roofline.',
      accent: 'gold',
    },
  ],
};

export const permanent = {
  eyebrow: 'PERMANENT LIGHTING',
  title: 'Light your home every night. Not just December.',
  lead: 'A lighting system built into your roofline, run from your phone. No ladders, no tangled cords, no storing bins of lights every January.',
  cta: 'Ask about permanent lighting',
  blocks: [
    {
      id: 'what',
      icon: 'info',
      title: 'What is permanent lighting',
      text: 'Permanent exterior lighting is a lighting system installed on your home that stays up all year, so you never hang lights again.',
    },
    {
      id: 'how',
      icon: 'settings',
      title: 'How it works',
      text: 'The lights are mounted along your roofline on a low-profile track and controlled from your phone. Turn them on, change colors, pick a scene.',
    },
    {
      id: 'colors',
      icon: 'palette',
      title: 'Colors and scenes',
      text: 'Warm white every day, custom holiday colors, game-day colors, patriotic, Halloween, Christmas.',
    },
    {
      id: 'benefits',
      icon: 'shield',
      title: 'Benefits',
      text: 'No more ladders and yearly install. Curb appeal all year. Security and safety lighting. It stays up year after year.',
    },
    {
      id: 'who',
      icon: 'users',
      title: 'Who it is for',
      text: 'Homeowners who want great-looking lights without the yearly work: holiday lovers, game-day fans, busy families, anyone who wants a standout house.',
    },
    { id: 'more', icon: 'sparkles', title: 'More details', text: '' },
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
    src: '/images/photo-c.webp',
    alt: 'A brick home at night with colorful Christmas lights outlining the roof and a lit tree in the yard.',
  },
  miniFaq: [
    { q: 'Is permanent lighting only for holidays?', a: 'No. Use it any night, any color you like.' },
    { q: 'Can I change colors?', a: 'Yes, from your phone.' },
    { q: 'Do I have to take it down?', a: 'No, it stays up.' },
    { q: 'How do I get pricing?', a: 'Request a free quote and we will talk through your home.' },
  ],
};

export const galleryIntro = {
  eyebrow: 'OUR WORK',
  title: 'Real homes. Real lights.',
  filters: [
    { id: 'all', label: 'All' },
    { id: 'christmas', label: 'Christmas' },
    { id: 'permanent', label: 'Permanent' },
    { id: 'other', label: 'Other Lighting' },
  ],
  videoTitle: 'Watch our work',
};

export const gallery = [
  { src: '/images/photo-a.webp', alt: 'A home at night with warm white lights tracing the roofline.', category: 'permanent' },
  { src: '/images/photo-b.webp', alt: 'Warm white Christmas lights along the roofline of a home, with a wreath on the front.', category: 'christmas' },
  { src: '/images/photo-c.webp', alt: 'A brick home at night with colorful Christmas lights outlining the roof and a lit tree in the yard.', category: 'christmas' },
  { src: '/images/photo-d.webp', alt: 'A two-story home outlined in red, green, blue and white lights, with a lit candy cane pole in the front yard.', category: 'christmas' },
  { src: '/images/photo-e.webp', alt: 'A home with red, white and blue Christmas lights running along every gable.', category: 'christmas' },
  { src: '/images/photo-install.webp', alt: 'A ladder set against the roof of a home during a daytime permanent lighting installation.', category: 'permanent' },
  ...drivePhotos,
];

// Photos shown in the home page gallery before "View full gallery".
export const HOME_GALLERY_LIMIT = 9;

export const videos = driveVideos;

export const reviewsIntro = {
  eyebrow: 'REVIEWS',
  title: 'What neighbors say.',
  emptyTitle: 'Be our first review.',
  emptyText: 'Worked with us? Leave a review on Google or Facebook.',
};

// The reference site has no reviews yet (shows the empty state).
export const reviews = [];

export const steps = {
  eyebrow: 'HOW IT WORKS',
  title: 'Simple from start to glow.',
  steps: [
    { title: 'Get in touch', text: "Call, text or send the quote form. It's free." },
    { title: 'We design your lighting around your home', text: 'We plan it around your roofline, trees and entrance.' },
    { title: 'Enjoy the glow', text: 'Sit back and let the neighborhood take notice.' },
  ],
};

export const serviceArea = {
  eyebrow: 'SERVICE AREA',
  title: 'Lighting up the OKC metro.',
  cities: ['Oklahoma City', 'Edmond', 'Norman', 'Moore', 'Yukon', 'Mustang', 'Midwest City', 'Del City'],
  note: "Don't see your city? Ask us.",
};

export const faqIntro = {
  eyebrow: 'QUESTIONS',
  title: 'Good questions.',
  text: 'Still wondering something? Call or text and ask. No pressure, no sales pitch.',
};

export const homeFaq = [
  { q: 'What services do you offer?', a: 'Custom Christmas lighting and permanent exterior lighting.' },
  { q: 'Where do you work?', a: 'Across the Oklahoma City metro.' },
  { q: 'How do I get a quote?', a: 'Fill out the form or call (580) 402-1024. Quotes are free.' },
  { q: 'Warm white or colorful?', a: 'Both. We design around your home and what you like.' },
  { q: 'Is permanent lighting only for holidays?', a: 'No. Use it any night, in any color you choose.' },
  {
    q: 'What should I include in a quote request?',
    a: 'Your name, phone, property location, which service you want, and any details about your home.',
  },
];

export const contact = {
  eyebrow: 'FREE QUOTE',
  title: "Let's make your home glow.",
  script: SCRIPT_LINE,
  services: ['Custom Christmas Lighting', 'Permanent Exterior Lighting', 'Both - not sure'],
};

export const footer = {
  blurb: 'Custom Christmas and permanent exterior lighting across the Oklahoma City metro. Make OKC Glow.',
};

export const christmasPage = {
  hero: {
    eyebrow: 'CHRISTMAS LIGHTING',
    title: 'Christmas lighting, done for you.',
    intro: 'Seasonal lighting designed around your roofline, trees and entrance.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See Our Work', href: '#gallery' },
  },
  what: {
    eyebrow: 'WHAT WE DO',
    title: 'Custom Christmas lighting, start to finish.',
    lead: 'We design custom Christmas lighting for rooflines, trees and entrances, then install it for you, so you are not the one on the ladder.',
    cards: [
      {
        title: 'Rooflines, trees and entrances',
        text: 'Every run is planned for your home: the roofline, the trees, the path to your door.',
      },
      { title: 'Installed by us', text: 'No ladders to climb and no bins of tangled lights. We put it up for you.' },
    ],
  },
  options: {
    eyebrow: 'WARM WHITE OR COLORFUL',
    title: 'Classic warm white, or full color.',
    lead: 'We can do classic warm white or multicolor, matched to the home.',
    cards: [
      { title: 'Warm white', text: 'Classic warm white for a clean, traditional look.' },
      { title: 'Multicolor', text: 'Colorful lights if you want the house to stand out.' },
    ],
  },
  steps,
  gallery: { eyebrow: 'OUR WORK', title: 'Christmas lights around the metro.' },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Christmas lighting questions.',
    items: [
      { q: 'How do I get a quote?', a: `Call or text ${PHONE}, or send the form on this page. It's free.` },
      { q: 'Warm white or colorful?', a: 'Both. We can do classic warm white or multicolor, matched to your home.' },
      {
        q: 'What should I include in a quote request?',
        a: 'Your name, phone, email and the city or address, plus anything you already know: one story or two, the trees you want lit, and whether you want warm white or color.',
      },
      { q: 'Where do you work?', a: "Oklahoma City, Edmond, Norman and Moore. Don't see your city? Ask us." },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's get your Christmas lights handled.",
    lead: 'Tell us about your home and we will get back to you with a free quote.',
  },
  crossLink: { text: 'Want lights all year?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const permanentPage = {
  hero: {
    eyebrow: 'PERMANENT LIGHTING',
    title: 'Light your home every night. Not just December.',
    intro: 'A lighting system built into your roofline, run from your phone. No ladders, no tangled cords, no storing bins of lights every January.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Permanent lighting questions.',
    items: [
      { q: 'Is permanent lighting only for holidays?', a: 'No. Use it any night, any color you like.' },
      { q: 'Can I change colors?', a: 'Yes, from your phone.' },
      { q: 'Do I have to take it down?', a: 'No, it stays up.' },
      { q: 'How do I get pricing?', a: "Request a free quote and we'll price it for your home." },
    ],
  },
  gallery: { eyebrow: 'OUR WORK', title: 'Permanent lighting installs.' },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's plan the lights for your home.",
    lead: 'Tell us about your home and we will get back to you with a free quote.',
  },
  crossLink: { text: 'Looking for holiday lighting?', label: 'See Christmas lighting', to: '/christmas-lighting' },
};

export const seo = {
  '/': {
    title: 'Custom Christmas & Permanent Exterior Lighting in Oklahoma City | Glow OKC Illuminations',
    description:
      'Custom Christmas lighting and permanent exterior lighting across the Oklahoma City metro. Request a free quote from Glow OKC Illuminations.',
    image: '/images/photo-a.webp',
  },
  '/christmas-lighting': {
    title: 'Christmas Lighting in Oklahoma City | Glow OKC Illuminations',
    description:
      'Custom Christmas lighting designed and installed around your roofline, trees and entrance. Free quotes in Oklahoma City, Edmond, Norman and Moore.',
    image: '/images/photo-b.webp',
    crumb: 'Christmas Lighting',
  },
  '/permanent-lighting': {
    title: 'Permanent Exterior Lighting in Oklahoma City | Glow OKC Illuminations',
    description:
      'Permanent exterior lighting installed along your roofline and controlled from your phone. Free quotes in Oklahoma City, Edmond, Norman and Moore.',
    image: '/images/photo-a.webp',
    crumb: 'Permanent Lighting',
  },
  '/gallery': {
    title: 'Gallery: Christmas & Permanent Lighting Photos and Videos | Glow OKC Illuminations',
    description:
      'Photos and videos of real Christmas and permanent exterior lighting installs around the Oklahoma City metro by Glow OKC Illuminations.',
    image: '/images/gallery/dji-0156-1600.webp',
    crumb: 'Gallery',
  },
  '/reviews': {
    title: 'Reviews | Glow OKC Illuminations',
    description:
      'What neighbors say about Glow OKC Illuminations. Worked with us? Leave a review on Google or Facebook.',
    image: '/images/photo-a.webp',
    crumb: 'Reviews',
  },
  '/how-it-works': {
    title: 'How It Works & Service Area | Glow OKC Illuminations',
    description:
      'Simple from start to glow: get in touch, we design your lighting around your home, and you enjoy the glow. Serving Oklahoma City, Edmond, Norman, Moore and more.',
    image: '/images/gallery/dji-0144-1600.webp',
    crumb: 'How It Works',
  },
  '/faq': {
    title: 'FAQ: Christmas & Permanent Lighting Questions | Glow OKC Illuminations',
    description:
      'Answers about custom Christmas lighting, permanent exterior lighting, quotes and service area from Glow OKC Illuminations in Oklahoma City.',
    image: '/images/photo-b.webp',
    crumb: 'FAQ',
  },
  '/contact': {
    title: 'Contact & Free Quote | Glow OKC Illuminations',
    description:
      'Request a free quote for Christmas or permanent exterior lighting. Call or text (580) 402-1024 or email glowokcilluminations@gmail.com.',
    image: '/images/photo-a.webp',
    crumb: 'Contact',
  },
};

// Heroes for the extra pages, built from the site's existing copy.
export const extraPages = {
  gallery: {
    eyebrow: 'OUR WORK',
    title: 'Real homes. Real lights.',
    intro: 'Real installs from around the metro.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'Watch our work', href: '#videos' },
  },
  reviews: {
    eyebrow: 'REVIEWS',
    title: 'What neighbors say.',
    intro: 'Worked with us? Leave a review on Google or Facebook.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  process: {
    eyebrow: 'HOW IT WORKS',
    title: 'Simple from start to glow.',
    intro: 'We design custom Christmas lighting for rooflines, trees and entrances, then install it for you, so you are not the one on the ladder.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See Our Work', href: '/gallery' },
  },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Good questions.',
    intro: 'Still wondering something? Call or text and ask. No pressure, no sales pitch.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's make your home glow.",
    lead: 'Tell us about your home and we will get back to you with a free quote.',
  },
};
