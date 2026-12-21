// Site content for Glow OKC Illuminations.
// Product facts on the service pages come from the client's resource folder (Drive > Other types of lighting):
// the 2026 contractor catalog, the 2026 permanent lighting comparison chart and the residential door hanger.
import { drivePhotos, driveVideos } from './media';

export const SCRIPT_LINE = 'Make OKC Glow';
export const PHONE = '(580) 402-1024';
export const PHONE_HREF = 'tel:+15804021024';
export const EMAIL = 'glowokcilluminations@gmail.com';
export const FACEBOOK = 'https://www.facebook.com/share/1EENhw67CX/';
export const SERVICE_AREA = 'Oklahoma City Metro';

const CITIES_PHRASE =
  'Oklahoma City, Edmond, Norman, Moore, Yukon, Mustang, Midwest City, Del City and the surrounding OKC metro';

const img = (slug, alt, example = false, caption) => ({
  src: `/images/gallery/${slug}-1600.webp`,
  alt,
  example,
  caption,
});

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
    'Christmas lights hung and taken down for you, permanent roofline lighting you control from your phone, and lighting for businesses and landscapes. Based in Oklahoma City.',
  primary: { label: 'Get a Free Quote', href: '#contact' },
  secondary: { label: 'See Our Work', href: '#gallery' },
  trust: ['Homes and businesses', 'Service calls all season', 'Locally owned in OKC'],
};

export const marquee = [
  'CHRISTMAS LIGHTING',
  'PERMANENT ROOFLINE LIGHTING',
  'COMMERCIAL LIGHTING',
  'LANDSCAPE LIGHTING',
  'DESIGN · INSTALL · SERVICE · TAKEDOWN',
  'MAKE OKC GLOW',
];

export const services = {
  eyebrow: 'WHAT WE DO',
  title: 'Four ways to light a property.',
  cards: [
    {
      id: 'christmas',
      to: '/christmas-lighting',
      title: 'Christmas Lighting',
      text: 'We design the display, hang it, fix anything that goes dark during the season and take it down after the holidays.',
      cta: 'Christmas lighting details',
      image: '/images/gallery/dji-0144-1600.webp',
      alt: 'Aerial view of a home with multicolor roofline lights and a green-lit palm tree in the front yard.',
      accent: 'blue',
    },
    {
      id: 'permanent',
      to: '/permanent-lighting',
      title: 'Permanent Lighting',
      text: 'An aluminum track under the eaves with LEDs you control from an app: warm white every night, any color when you want it.',
      cta: 'Permanent lighting details',
      image: '/images/gallery/other-design-269-1600.webp',
      alt: 'Two-story farmhouse with warm white permanent lights under the eaves at dusk.',
      accent: 'gold',
    },
    {
      id: 'commercial',
      to: '/commercial-lighting',
      title: 'Commercial Lighting',
      text: 'Rooflines, patios and storefronts that are easy to find at night and can switch colors for a promotion or a holiday.',
      cta: 'Commercial lighting details',
      image: '/images/gallery/other-design-261-1600.webp',
      alt: 'Restaurant parapet lit in magenta with a permanent roofline system.',
      accent: 'blue',
    },
    {
      id: 'landscape',
      to: '/landscape-lighting',
      title: 'Landscape Lighting',
      text: 'Tree uplighting, step lights, stone walls and docks, run from the same app as a permanent roofline.',
      cta: 'Landscape lighting details',
      image: '/images/gallery/other-178-1600.webp',
      alt: 'Trees uplit in white with red accents.',
      accent: 'gold',
    },
  ],
};

// Home page teaser for permanent lighting. The full details live on /permanent-lighting.
export const permanent = {
  eyebrow: 'PERMANENT LIGHTING',
  title: 'Hang it once. Use it every night.',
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
      title: 'Hard to see in daylight',
      text: 'The aluminum track is powder-coated to match your trim, so in daytime the house looks like it did before.',
    },
    {
      id: 'warranty',
      icon: 'shield',
      title: 'Lifetime coverage',
      text: 'The main components carry a limited lifetime warranty that transfers to a buyer if you sell within the first five years.',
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
  colorsImage: {
    src: '/images/gallery/other-design-270-1600.webp',
    alt: 'Farmhouse with permanent lights set to red under the eaves.',
  },
  miniFaq: [
    { q: 'Do I have to use colors?', a: 'No. Plenty of owners only ever use warm white. The colors are there for the nights you want them.' },
    { q: 'Can I see the track during the day?', a: 'Very little. It mounts under the eave or along the fascia and is color-matched to your trim.' },
    { q: 'How do I get a price?', a: 'Request a free quote. Price depends on linear footage, roof height and how complex the roofline is.' },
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
  exampleNote: 'Photos labeled "Example project" show the permanent, commercial and landscape systems we install, on properties outside OKC.',
  videoTitle: 'Watch our work',
  videoNote: 'Drone footage from our holiday installs.',
};

export const gallery = [
  { src: '/images/photo-a.webp', alt: 'Home with white Christmas lights tracing every roofline.', category: 'christmas' },
  { src: '/images/photo-b.webp', alt: 'Warm white Christmas lights along the roofline, with a lit wreath on the gable.', category: 'christmas' },
  { src: '/images/photo-c.webp', alt: 'Brick home with multicolor Christmas lights on the roof and a lit tree in the yard.', category: 'christmas' },
  { src: '/images/photo-d.webp', alt: 'Two-story home in multicolor lights, with a lit pole in the front yard.', category: 'christmas' },
  { src: '/images/photo-e.webp', alt: 'Home with red, white and blue Christmas lights along every gable.', category: 'christmas' },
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
  title: 'Three steps to a lit house.',
  steps: [
    { title: 'Call, text or send the form', text: 'Tell us the address, what you want lit and whether it is for the holidays or year-round.' },
    { title: 'We design and quote it', text: 'We look at the property, plan where every run goes and send a written quote.' },
    { title: 'We install and stay on call', text: 'Our crew installs on the scheduled day. If something needs attention later, you call us, not a hotline.' },
  ],
};

export const christmasSteps = {
  eyebrow: 'CHRISTMAS PROCESS',
  title: 'From quote to takedown.',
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
  title: 'What happens after you call.',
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
  title: 'Lighting up the OKC metro.',
  cities: ['Oklahoma City', 'Edmond', 'Norman', 'Moore', 'Yukon', 'Mustang', 'Midwest City', 'Del City'],
  note: "Don't see your city? Ask us. We work throughout the metro.",
};

export const faqIntro = {
  eyebrow: 'QUESTIONS',
  title: 'Straight answers.',
  text: 'Still wondering something? Call or text and ask. No pressure, no sales pitch.',
};

export const homeFaq = [
  {
    q: 'What is the difference between Christmas lighting and permanent lighting?',
    a: 'Christmas lighting is hung for the season and taken down after the holidays. Permanent lighting is installed once in a track under the eaves and stays up, so you can use it every night of the year and change colors from an app.',
  },
  {
    q: 'Do you work with businesses as well as homeowners?',
    a: 'Yes. We light restaurants, storefronts, offices and other commercial buildings, both for the holidays and year-round.',
  },
  {
    q: 'How does pricing work?',
    a: 'Every quote is free and based on the property: linear footage, roof height, the number of trees or features and the look you want. Christmas packages include install, service calls and takedown.',
  },
  {
    q: 'Where do you work?',
    a: `We serve ${CITIES_PHRASE}.`,
  },
  {
    q: 'How do I get a quote?',
    a: `Fill out the form or call or text ${PHONE}.`,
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
  blurb: 'Christmas, permanent, commercial and landscape lighting for homes and businesses in the Oklahoma City metro.',
};

/* ------------------------------------------------------------------ */
/* Service pages. Each page is: hero, sections (in order), FAQ, CTA.   */
/* ------------------------------------------------------------------ */

export const christmasPage = {
  hero: {
    eyebrow: 'CHRISTMAS LIGHTING',
    title: 'Christmas lights, hung right and taken down for you.',
    intro:
      'We design the display, install it, fix anything that goes out during the season and take it all down after the holidays. You never climb a ladder or untangle a box of lights.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See holiday installs', href: '#gallery' },
    image: img('dji-0175', 'Aerial view of a large home outlined in red, white and blue holiday lights.'),
  },
  sections: [
    {
      type: 'intro',
      id: 'what',
      eyebrow: 'HOW WE WORK',
      title: 'One crew for the whole season.',
      body: [
        'Every display starts with a look at the property: the rooflines, which trees and columns are worth wrapping, the front walk, and where power is available. From that we put together a design and a written quote.',
        'On install day our crew hangs everything and tests it with you. If a section goes dark in the middle of December, call or text and we come back to fix it. Service calls are part of the package, not an extra.',
        'After the holidays we take it all down. Returning customers get a reduced rate every year after the first.',
      ],
      image: img('dji-0140', 'Close-up of warm white lights on the roof peaks with green-wrapped columns below.', false, 'Straight lines and even spacing on every peak.'),
    },
    {
      type: 'cards',
      id: 'what-we-light',
      eyebrow: 'WHAT WE LIGHT',
      title: 'From the roofline to the front walk.',
      cards: [
        {
          title: 'Rooflines and gables',
          text: 'C9 bulbs clipped along the gutters and up every peak, evenly spaced, in warm white, cool white, one color or a mix.',
        },
        {
          title: 'Trees and columns',
          text: 'Trunks, palms and porch columns wrapped tightly in mini lights. Green, red and white are the usual picks, or a color to match the roof.',
        },
        {
          title: 'Walkways and driveways',
          text: 'Lit stakes along the front walk or drive, so the display reads from the street and guests can see where they are walking.',
        },
        {
          title: 'Garage, entry and wreaths',
          text: 'Color washed over the garage, the front door framed in light, or a lit wreath on the main gable to anchor the design.',
        },
      ],
    },
    {
      type: 'cards',
      id: 'looks',
      eyebrow: 'PICK A LOOK',
      title: 'Classic, bold or somewhere between.',
      lead: 'Every house in our gallery chose differently. These are the looks we install most.',
      columns: 4,
      cards: [
        { title: 'Warm white', text: 'Soft, traditional and the best match for brick and stone.' },
        { title: 'Cool white', text: 'Crisp and bright. Shows off a complicated roofline.' },
        { title: 'One color', text: 'All blue, all purple or all red. Simple and easy to spot from the street.' },
        { title: 'Mixed colors', text: 'Red and white, red, white and blue, or full multicolor.' },
      ],
    },
    { type: 'steps', id: 'process', ...christmasSteps },
    {
      type: 'gallery',
      category: 'christmas',
      eyebrow: 'OUR WORK',
      title: 'Holiday installs around the metro.',
      limit: 9,
    },
    {
      type: 'callout',
      title: 'Tired of putting lights up every year?',
      text: 'Permanent lighting is installed once and stays on the house. It shows red and green in December, orange at Halloween and warm white the rest of the year, all from an app. No install day, no takedown.',
      link: { label: 'How permanent lighting works', to: '/permanent-lighting' },
    },
  ],
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Christmas lighting questions.',
    items: [
      {
        q: 'What is included?',
        a: 'Design, installation, service calls for the whole season and takedown after the holidays.',
      },
      {
        q: 'When should I book?',
        a: 'As early as you can. Install dates fill up in the fall, so ask about current openings when you request a quote.',
      },
      {
        q: 'What if lights go out during the season?',
        a: 'Call or text us and we will come fix it. You should not be on a ladder in December.',
      },
      {
        q: 'Do returning customers pay less?',
        a: 'Yes. After your first season, you get reduced pricing each year you come back.',
      },
      {
        q: 'How is Christmas lighting priced?',
        a: 'By the size of the house, the number of rooflines, trees and features, and the design you choose. Quotes are free.',
      },
      {
        q: 'Do you do Christmas lighting for businesses?',
        a: 'Yes. Storefronts, offices and restaurants get the same package: design, install, service and takedown.',
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's get your Christmas lights handled.",
    lead: 'Send the address and what you have in mind. We will follow up with a free quote.',
  },
  crossLink: { text: 'Want lights all year?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const permanentPage = {
  hero: {
    eyebrow: 'PERMANENT LIGHTING',
    title: 'Permanent lighting: installed once, used every night.',
    intro:
      'A low-profile track of individually controlled LEDs runs along your roofline. Warm white for everyday, any color for holidays and game days, all from your phone. When the lights are off, the track blends into the trim.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See the specs', href: '#specs' },
    image: img('other-design-269', 'Two-story farmhouse with warm white permanent lights under the eaves at dusk.', true),
  },
  sections: [
    {
      type: 'intro',
      id: 'what',
      eyebrow: 'WHAT IT IS',
      title: 'Lights that live on the house.',
      body: [
        'Permanent lighting replaces the yearly hang-and-remove routine. Instead of bulbs clipped to the gutter, small LED lights sit in an aluminum channel mounted under the eave or along the fascia. The channel is powder-coated to match your trim, so in daylight most people never notice it.',
        'Each light has red, green and blue diodes plus a separate warm white diode (3000K). That matters more than it sounds: a dedicated warm white looks like real architectural lighting, not the slightly blue white you get from mixing colors.',
        'Every light can also be controlled on its own. That is how the same system shows solid warm white on a Tuesday, a red-and-green pattern in December and your team colors on game day.',
      ],
      image: img(
        'other-design-274',
        'Farmhouse in daylight: the permanent light track is hard to see under the eaves.',
        true,
        'The same house in daylight. The track sits under the eaves.',
      ),
    },
    {
      type: 'cards',
      id: 'uses',
      eyebrow: 'EVERYDAY USES',
      title: 'More than a holiday display.',
      cards: [
        {
          title: 'Everyday architectural lighting',
          text: 'Warm white on a schedule, from dusk to whatever time you choose. The house looks finished after dark every night of the year.',
        },
        {
          title: 'Every holiday, no ladders',
          text: 'Christmas, Halloween, Thanksgiving, the Fourth of July, Hanukkah, Diwali. Change the scene in the app and you are done.',
        },
        {
          title: 'Game days and celebrations',
          text: 'Team colors on Saturday, a birthday, a graduation. Save a scene once and it is there next year too.',
        },
        {
          title: 'Light where you need it',
          text: 'Program bright white over a dark side yard, the driveway or the back door, on a schedule or while you are away.',
        },
      ],
    },
    {
      type: 'specs',
      id: 'specs',
      eyebrow: 'THE SYSTEM WE INSTALL',
      title: 'What is in the track.',
      lead: 'We are certified installers of a professional permanent lighting system. It is not sold online or in stores, only through trained installers.',
      items: [
        { label: 'Light', value: 'Full RGB color plus a dedicated warm white diode (3000K). Up to 120 lumens per foot.' },
        { label: 'Weather rating', value: 'IP68: sealed against dust and rated for water immersion. The power supply can be mounted indoors or outdoors.' },
        { label: 'Fire rating', value: 'V-0, the highest flammability rating for plastics.' },
        { label: 'Rated life', value: '100,000 hours.' },
        { label: 'Track', value: 'Aluminum, powder-coated. Eight stock colors, custom colors available. Hat, double and parapet track styles.' },
        { label: 'Spacing', value: 'Lights every 8 inches as standard; custom spacing available.' },
        { label: 'Control', value: 'App over Wi-Fi and Bluetooth, with remote access from anywhere. Schedules, saved scenes, individual-light control, grouped zones, voice control and music sync.' },
        { label: 'Warranty', value: 'Limited lifetime warranty on the main components. It transfers to a new owner if the house sells within the first five years.' },
      ],
      note: "Specifications are from the manufacturer's 2026 product documents. Ask us for the full warranty terms with your quote.",
    },
    {
      type: 'checklist',
      id: 'compare',
      eyebrow: 'SHOPPING AROUND?',
      title: 'Questions to ask any permanent lighting installer.',
      lead: 'Permanent systems vary a lot. Across the brands on the market, warranties run from one year to lifetime, tracks range from aluminum to vinyl, and some installers need no training at all. These are the questions worth asking.',
      items: [
        'Does each light have a separate warm white diode, or is white mixed from red, green and blue?',
        'What is the IP rating, and where does the power supply go?',
        'Is the track aluminum, and can it be color-matched to my trim?',
        'How long is the warranty, what does it cover, and does it transfer if I sell the house?',
        'Does the manufacturer require the installer to be certified?',
        'Can landscape, patio or strip lighting be added later and run from the same app?',
      ],
    },
    { type: 'steps', id: 'process', ...permanentSteps },
    {
      type: 'gallery',
      category: 'permanent',
      eyebrow: 'SEE IT',
      title: 'One house, any color.',
      lead: 'The same farmhouse and restaurant, photographed on different nights. These are example projects of the system we install.',
      limit: 9,
    },
  ],
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Permanent lighting questions.',
    items: [
      {
        q: 'Can I use it every night, not just for holidays?',
        a: 'Yes, and most owners do. Warm white on a dusk-to-bedtime schedule is the most common setting.',
      },
      {
        q: 'Will I see the track during the day?',
        a: 'Very little. It mounts under the eave or along the fascia and is powder-coated to match your trim.',
      },
      {
        q: 'How do the phone controls work?',
        a: 'The app connects over Wi-Fi or Bluetooth, and works remotely too. You can turn lights on and off, set schedules, pick saved scenes, change individual lights and sync to music.',
      },
      {
        q: 'Will it hold up to Oklahoma weather?',
        a: 'The lights are IP68 rated and the track is aluminum. They are built to stay outside year-round through heat, cold, wind and storms.',
      },
      {
        q: 'What is the warranty?',
        a: 'The main components carry a limited lifetime warranty, transferable to a new owner within the first five years. We will give you the full terms with your quote.',
      },
      {
        q: 'Can I add more lighting later?',
        a: 'Yes. Landscape lights, patio strands and strip lighting can be added later and controlled from the same app.',
      },
      {
        q: 'How is it priced?',
        a: 'By linear footage, roof height and how complex the roofline is. Request a free quote and we will measure and price your property.',
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's plan permanent lighting for your property.",
    lead: 'Send the address and we will set up a time to measure and quote.',
  },
  crossLink: { text: 'Only need lights for December?', label: 'See Christmas lighting', to: '/christmas-lighting' },
};

export const commercialPage = {
  hero: {
    eyebrow: 'COMMERCIAL LIGHTING',
    title: 'Commercial lighting that changes when your business does.',
    intro:
      'Roofline, patio and accent lighting for restaurants, shops, offices and venues across the metro. Switch colors for a promotion, a holiday or a home game without calling a crew.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See commercial examples', href: '#gallery' },
    image: img('other-design-256', 'Restaurant corner and patio with the roofline in mixed colors.', true),
  },
  sections: [
    {
      type: 'intro',
      id: 'why',
      eyebrow: 'WHY IT PAYS OFF',
      title: 'A building people notice at night.',
      body: [
        'After dark, a well-lit storefront is easier to find, looks open and feels safer to walk up to. A permanent color system on the parapet does branding work too: your brand colors by default, red and green in December, school colors on Friday night.',
        'Everything runs from one app. Set schedules for opening and closing, group the roofline, patio and accent lighting into zones, and change any of it from your phone.',
      ],
      image: img('other-design-260', 'Restaurant parapet set to teal and green above the awnings.', true),
    },
    {
      type: 'cards',
      id: 'options',
      eyebrow: 'WHAT WE INSTALL',
      title: 'Options for commercial properties.',
      cards: [
        {
          title: 'Permanent roofline and parapet',
          text: 'Individually controlled LEDs in an aluminum track along the roofline or parapet. Warm white every night, brand and seasonal colors on demand.',
        },
        {
          title: 'Bistro and patio lighting',
          text: 'Overhead strands for patios, beer gardens, pergolas and streetscapes. Warm white for ambiance, programmed color for events.',
        },
        {
          title: 'Strip and neon accents',
          text: 'Low-profile linear lighting for awnings, coves, bars, signs and architectural details.',
        },
        {
          title: 'Holiday displays',
          text: 'Christmas lighting for storefronts and offices, with design, install, service calls and takedown included.',
        },
      ],
    },
    {
      type: 'checklist',
      id: 'who',
      eyebrow: 'WHO WE WORK WITH',
      title: 'Built for properties that are open after dark.',
      lead: 'Commercial projects range from a single storefront to thousands of feet of roofline. We quote each one on site.',
      items: [
        'Restaurants, bars and patios',
        'Retail storefronts and shopping centers',
        'Offices and professional buildings',
        'Car dealerships',
        'Venues and event spaces',
        'Municipal buildings and public spaces',
      ],
    },
    {
      type: 'gallery',
      category: 'commercial',
      eyebrow: 'SEE IT',
      title: 'Same storefront, different nights.',
      lead: 'Example projects of the commercial systems we install.',
      limit: 9,
    },
    {
      type: 'steps',
      id: 'process',
      eyebrow: 'COMMERCIAL PROCESS',
      title: 'How a commercial project runs.',
      steps: [
        { title: 'Walkthrough', text: 'We meet on site, look at the building and talk through hours, branding and events.' },
        { title: 'Proposal', text: 'You get a written plan with what goes where, the colors and controls, and the price.' },
        { title: 'Install and handoff', text: 'We schedule around your hours, install and test, then set up schedules and scenes for your staff.' },
      ],
    },
  ],
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Commercial lighting questions.',
    items: [
      {
        q: 'Can the lights match our brand colors?',
        a: 'Yes. The permanent system can show any color, so we can save your brand colors as a scene and schedule it nightly.',
      },
      {
        q: 'Can we change the lighting for promotions and holidays?',
        a: 'Yes. Save as many scenes as you like and switch from the app, or schedule them ahead of time.',
      },
      {
        q: 'Do you do Christmas lighting for businesses?',
        a: 'Yes. It comes with design, installation, service calls through the season and takedown.',
      },
      {
        q: 'How large a property can you light?',
        a: 'From a single storefront to multi-building properties with thousands of feet of roofline.',
      },
      {
        q: 'How do commercial quotes work?',
        a: 'Quotes are free. We visit the property, talk through goals and timeline, then send a written proposal.',
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's light up your business.",
    lead: 'Tell us about the property and we will set up a walkthrough.',
  },
  crossLink: { text: 'Lighting your home too?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const landscapePage = {
  hero: {
    eyebrow: 'LANDSCAPE LIGHTING',
    title: 'Landscape lighting for the rest of the property.',
    intro:
      'Tree uplighting, step lights, stone walls and docks. Warm white or full color, and run from the same app as a permanent roofline system.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See landscape examples', href: '#gallery' },
    image: img('other-178', 'Trees uplit in white with red accents.', true),
  },
  sections: [
    {
      type: 'intro',
      id: 'why',
      eyebrow: 'BEYOND THE ROOFLINE',
      title: 'Depth, safety and somewhere to sit after dark.',
      body: [
        'Roofline lighting outlines the house. Landscape lighting fills in the rest: trees lit from below give the yard depth, step lights make stairs safe at night, and a lit patio or dock becomes a place you actually use after sunset.',
        'The fixtures are color-changing and tunable, so they can sit in soft warm white most nights and match the roofline when it switches to holiday or game-day colors.',
      ],
      image: img('other-2', 'Warm white lights set into deck stairs.', true),
    },
    {
      type: 'cards',
      id: 'what-we-light',
      eyebrow: 'WHAT WE LIGHT',
      title: 'Where landscape lighting goes.',
      cards: [
        {
          title: 'Trees and plantings',
          text: 'Uplights at the base of trees and beds create depth and a focal point. Use white year-round or color for the seasons.',
        },
        {
          title: 'Steps and paths',
          text: 'Lights set into stair treads and along paths, for safer footing and a finished look.',
        },
        {
          title: 'Walls and outdoor kitchens',
          text: 'Under-cap lighting for retaining walls, seat walls, outdoor kitchens and other hardscape.',
        },
        {
          title: 'Docks and waterfront',
          text: 'Boathouse rooflines, dock edges and railings, lit for safety and for how they reflect on the water.',
        },
      ],
    },
    {
      type: 'callout',
      title: 'One app for the whole property.',
      text: 'If you have, or plan to add, a permanent roofline system, landscape lighting joins it as another zone in the same app. Schedule the roofline and yard together, give them different scenes, or run them separately.',
      link: { label: 'How permanent lighting works', to: '/permanent-lighting' },
    },
    {
      type: 'gallery',
      category: 'landscape',
      eyebrow: 'SEE IT',
      title: 'Trees, steps, walls and docks.',
      lead: 'Example projects of the landscape systems we install.',
      limit: 9,
    },
  ],
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Landscape lighting questions.',
    items: [
      {
        q: 'What can you light?',
        a: 'Trees, beds, steps, paths, retaining walls, outdoor kitchens, patios, docks and boathouses. Send photos and we will suggest a plan.',
      },
      {
        q: 'Can landscape lights change color?',
        a: 'Yes. The fixtures can show warm white or any color, and can be scheduled with your roofline lights.',
      },
      {
        q: 'Can it be added to a permanent roofline system?',
        a: 'Yes. It runs from the same app as another zone.',
      },
      {
        q: 'Is landscape lighting only for homes?',
        a: 'No. Businesses use it for entrances, patios and outdoor seating.',
      },
      {
        q: 'How is it priced?',
        a: 'By the number of fixtures, the wiring path and the design. Quotes are free.',
      },
    ],
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's plan your landscape lighting.",
    lead: 'Tell us which trees, steps, walls or docks you want lit and we will follow up with a free quote.',
  },
  crossLink: { text: 'Need roofline lighting too?', label: 'See permanent lighting', to: '/permanent-lighting' },
};

export const seo = {
  '/': {
    title: 'Christmas, Permanent & Commercial Lighting in Oklahoma City | Glow OKC Illuminations',
    description: `Christmas lighting with install, service and takedown, plus permanent, commercial and landscape lighting across ${CITIES_PHRASE}. Free quotes.`,
    image: '/images/gallery/dji-0175-1600.webp',
  },
  '/christmas-lighting': {
    title: 'Christmas Light Installation in Oklahoma City | Glow OKC',
    description: `Christmas light design, installation, season-long service calls and takedown in ${CITIES_PHRASE}. Reduced pricing for returning customers.`,
    image: '/images/gallery/dji-0175-1600.webp',
    crumb: 'Christmas Lighting',
  },
  '/permanent-lighting': {
    title: 'Permanent Roofline Lighting in Oklahoma City | Glow OKC',
    description: `Permanent LED roofline lighting with app control, a dedicated warm white, IP68-rated lights and a limited lifetime warranty. Installed across ${CITIES_PHRASE}.`,
    image: '/images/gallery/other-design-269-1600.webp',
    crumb: 'Permanent Lighting',
  },
  '/commercial-lighting': {
    title: 'Commercial Exterior Lighting in Oklahoma City | Glow OKC',
    description: `Permanent roofline, bistro, strip and holiday lighting for restaurants, storefronts, offices and venues across ${CITIES_PHRASE}.`,
    image: '/images/gallery/other-design-256-1600.webp',
    crumb: 'Commercial Lighting',
  },
  '/landscape-lighting': {
    title: 'Landscape Lighting in Oklahoma City | Trees, Steps & Docks | Glow OKC',
    description: `Tree uplighting, step lights, hardscape and dock lighting in warm white or color across ${CITIES_PHRASE}.`,
    image: '/images/gallery/other-178-1600.webp',
    crumb: 'Landscape Lighting',
  },
  '/gallery': {
    title: 'Gallery: Christmas, Permanent, Commercial & Landscape Lighting | Glow OKC',
    description: `Photos and drone video of Glow OKC holiday installs around ${CITIES_PHRASE}, plus examples of the permanent, commercial and landscape systems we install.`,
    image: '/images/gallery/dji-0144-1600.webp',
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
    description: `What to expect from quote to install and service for Christmas and permanent lighting across ${CITIES_PHRASE}.`,
    image: '/images/gallery/dji-0144-1600.webp',
    crumb: 'How It Works',
  },
  '/faq': {
    title: 'FAQ: Pricing, Warranty, Service Calls & Installation | Glow OKC',
    description: 'Answers about pricing, warranty, service calls, returning-customer pricing and installation from Glow OKC Illuminations in Oklahoma City.',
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
    intro: 'Drone photos and video of our holiday installs around the metro, plus examples of the permanent, commercial and landscape systems we install.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'Watch our work', href: '#videos' },
  },
  reviews: {
    eyebrow: 'REVIEWS',
    title: 'What neighbors say.',
    intro: 'Worked with us? Share your experience on Facebook. It helps other homeowners and businesses find us.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  process: {
    eyebrow: 'HOW IT WORKS',
    title: 'Two services, two processes.',
    intro: 'Christmas lighting is a seasonal service we handle from install to takedown. Permanent lighting is installed once and handed over to you. Here is what each looks like.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
    secondary: { label: 'See Our Work', href: '/gallery' },
  },
  faq: {
    eyebrow: 'QUESTIONS',
    title: 'Straight answers.',
    intro: 'Pricing, warranty, service calls, returning-customer pricing and installation, grouped by service.',
    primary: { label: 'Get a Free Quote', href: '#contact' },
  },
  cta: {
    eyebrow: 'FREE QUOTE',
    title: "Let's make your property glow.",
    lead: 'Tell us about your home or business and we will follow up with a free quote.',
  },
};
