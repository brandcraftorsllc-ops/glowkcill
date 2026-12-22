// Copy for the four service pages. Each page has its own layout in src/pages.
// Product facts come from the client's Drive folder: the 2026 catalog, the 2026 comparison chart and the door hanger.
// FAQ questions here must not be repeated on /faq (see data/site.js).

export const christmasPage = {
  hero: {
    eyebrow: 'Christmas lighting',
    title: "Christmas lights, professionally installed, and taken down when the season's over.",
    intro: "Custom design, commercial-grade lights, installation, mid-season service and January removal. You don't touch a ladder.",
  },
  // TODO(client): confirm what's included and whether lights are leased or purchased.
  included: {
    title: 'What do you get with a Christmas install?',
    lead: 'GlowOKC Illuminations handles the whole season, from the first sketch to the empty roofline in January.',
    items: [
      { icon: 'palette', title: 'Design consult', text: 'We walk the property with you and plan colors, rooflines and trees.' },
      { icon: 'sparkles', title: 'Lights provided', text: 'Nothing to buy and no bins to store in the garage.' },
      { icon: 'settings', title: 'Installation and timers', text: 'We hang it, test it and set it to come on by itself.' },
      { icon: 'check', title: 'Takedown and storage', text: 'After the holidays we take everything down and pack it away.' },
    ],
  },
  story: {
    title: 'Homes we lit around the metro',
    lead: 'Every one is a real holiday install, photographed from our drone.',
    photos: ['0137', '0154', '0158', '0147', '0161', '0140', '0170', '0171'],
  },
  video: { title: 'See what coming home to it feels like' },
  // TODO(client): confirm GlowOKC offers the smart C9 seasonal system, and whether the photos above are that product.
  smart: {
    title: 'Want holiday colors without the yearly install?',
    text: 'Smart C9 lighting is installed once in the fall and controlled from your phone. Switch from Halloween orange to Thanksgiving to Christmas red and green without anyone climbing back on your roof.',
    link: { label: 'Compare it with permanent lighting', to: '/permanent-lighting' },
  },
  faq: {
    title: 'Christmas lighting questions',
    items: [
      // TODO(client): confirm booking window and first install date.
      { q: 'When should I book?', a: 'Early fall is best, because install dates fill up as December gets closer. If it is already late in the season, call and ask what is open.' },
      // TODO(client): leased or purchased?
      { q: 'Do I need to buy the lights?', a: 'No. We bring the lights, clips, cords and timers, and your quote covers them.' },
      // TODO(client): confirm response time.
      { q: 'What happens if a bulb goes out mid-season?', a: 'Call or text us and we come back to fix it. Service visits during the season are part of the job.' },
      // TODO(client): confirm takedown dates.
      { q: 'When do you take them down?', a: 'In January, once the holidays are over. We contact you to set the day.' },
      { q: 'Can you decorate trees and bushes too?', a: 'Yes. We wrap trunks and porch columns, light bushes and line walkways. Point out what you want lit when we visit.' },
    ],
  },
  crossSell: {
    text: 'Love the look but not the yearly install? Permanent lighting stays up and changes with every holiday.',
    label: 'See permanent lighting',
    to: '/permanent-lighting',
  },
  cta: { title: 'Ready to hand off the ladder this year?', text: 'Tell us about the house and we will plan the lights around it.' },
};

export const permanentPage = {
  hero: {
    eyebrow: 'Permanent lighting',
    title: "Year-round lighting that's hard to spot by day and stunning at night.",
    intro:
      'Permanent roofline lighting, installed once and controlled from your phone: warm white every evening, team colors on game day, holiday colors whenever you want.',
  },
  looks: {
    title: 'One install, every occasion',
    lead: 'Tap a look to change the lights.',
    caption: 'Same building, same lights, three looks, changed from an app.',
    options: [
      { label: 'Everyday', color: '#FFD9A0', photo: 'permanent/design-268-clean' },
      { label: 'Game Day', color: '#D9F26B', photo: 'permanent/design-269-clean' },
      { label: 'Holiday', color: '#FF2B2B', photo: 'permanent/design-270-clean' },
    ],
  },
  app: {
    title: 'What can you control from the app?',
    items: [
      { icon: 'sun', title: 'Schedules and timers', text: 'On at dusk, off at bedtime, without touching a switch.' },
      { icon: 'palette', title: 'Scenes and presets', text: 'Save a look once and bring it back next year.' },
      { icon: 'sparkles', title: 'Individual light control', text: 'Set lights one by one for custom patterns and movement.' },
      { icon: 'settings', title: 'Remote access', text: 'Connect over Wi-Fi or Bluetooth, at home or away.' },
      { icon: 'volume', title: 'Voice control and music sync', text: 'Ask for a scene out loud, or let the lights follow a playlist.' },
      { icon: 'mapPin', title: 'Zones', text: 'Run the roofline, landscape and patio together or separately.' },
    ],
  },
  worth: {
    title: 'Why homeowners make the switch',
    cards: [
      { title: 'Blends in by day', text: "The track sits low against the trim, so it doesn't look like holiday lights in July." },
      { title: 'Every holiday, no ladders', text: 'Orange in October, red and green in December, red, white and blue in July. You change it from the couch.' },
      { title: 'Curb appeal and security', text: 'Light up entries, walkways and dark corners on a schedule.' },
      { title: 'Lifetime coverage on main components', text: 'The parts that matter most are covered for life. The warranty row below has the terms.' },
    ],
  },
  specs: {
    title: "What's in the system",
    lead: "The numbers come from the manufacturer's 2026 product documents.",
    // `verified: false` keeps a row off the site until the client confirms it.
    // Lumens, spacing, IP68, V-0 and 100,000 hours were checked against the manufacturer's 2026 comparison chart.
    // TODO(client): approve naming the manufacturer's product line here (one extra row) before adding it.
    rows: [
      { label: 'Light', value: 'Full color plus a separate warm white (3000K), up to 120 lumens per foot', verified: true },
      { label: 'Spacing', value: 'Every 8 inches; custom spacing available', verified: true },
      { label: 'Weather rating', value: 'IP68', verified: true },
      { label: 'Fire rating', value: 'V-0', verified: true },
      { label: 'Rated life', value: '100,000 hours', verified: true },
      { label: 'Track', value: 'Powder-coated aluminum in eight stock colors; custom colors available', verified: true },
      { label: 'Power supply', value: 'Mounts indoors or outdoors', verified: true },
      {
        label: 'Warranty',
        value: 'Lifetime warranty on defined main components. Transferable to a new homeowner if the home sells within the first 5 years.',
        verified: true,
      },
    ],
  },
  questions: {
    title: 'Questions to ask any installer',
    lead: 'Permanent systems vary a lot, so ask these of everyone who quotes your house, including us.',
    // TODO(client): confirm certification before claiming it.
    items: [
      'Are you certified by the manufacturer?',
      'Is there a separate warm white, or is white mixed from red, green and blue?',
      'What is the weather rating, and where does the power supply go?',
      'Is the track aluminum, and can it match my trim color?',
      'How long is the warranty, what does it cover, and does it transfer if I sell?',
      'Can landscape or patio lighting be added later on the same app?',
    ],
  },
  gallery: {
    title: 'A closer look at the lights',
    photos: ['permanent/159-clean', 'permanent/design-268-clean', 'permanent/design-269-clean', 'permanent/design-270-clean'],
  },
  faq: {
    title: 'Permanent lighting questions',
    items: [
      // TODO(client): confirm typical install time.
      { q: 'How long does installation take?', a: 'Most homes take about a day. Long or steep rooflines can take longer, and your quote will say so.' },
      { q: 'Can I still do Christmas colors?', a: 'Yes. Pick red and green, multicolor or all white in the app, then go back to warm white in January.' },
      { q: 'What does it look like during the day?', a: 'You see a slim line of trim-colored track under the eave. From the street most people miss it.' },
      { q: 'Does it need my Wi-Fi?', a: 'The controller works over Wi-Fi or Bluetooth. Bluetooth covers you when you are near the house; changing lights while you are away needs an internet connection.' },
      // TODO(client): provide the full warranty document and the labor terms.
      { q: 'What does the warranty cover?', a: 'The main components named in the warranty, for life. Ask for the full terms with your quote, including how labor is handled.' },
    ],
  },
  crossSell: {
    text: 'Want the yard to match? Add landscape and patio lighting to the same app.',
    label: 'See landscape and outdoor living',
    to: '/landscape-lighting',
  },
  cta: { title: 'What would your roofline look like in warm white?', text: 'We measure the house, talk through colors and leave you with a price.' },
};

export const commercialPage = {
  hero: {
    eyebrow: 'Commercial lighting',
    title: 'Lighting that gets your business noticed after dark.',
    intro:
      'Permanent, programmable lighting for restaurants, retail, offices and venues: brand colors, promotions, holidays and game days from one app.',
  },
  strip: {
    title: 'One storefront, four moods',
    caption: 'Change the look for a promotion, a holiday or a home game in seconds.',
    photos: ['commercial/design-255-clean', 'commercial/design-260-clean', 'commercial/design-261-clean', 'commercial/design-264-clean'],
  },
  built: {
    title: 'Built for the way a business runs',
    lead: 'GlowOKC Illuminations plans commercial lighting around your hours, your brand and your customers.',
    cards: [
      { title: 'Brand colors on the building', text: 'Your colors across the parapet every night, set once and left alone.' },
      { title: 'Seasonal and event promotions', text: 'Save a scene for the grand opening, the holidays or a big sale, and schedule it ahead.' },
      { title: 'Brighter, safer entrances', text: 'Put steady white light over doors and parking-side walls while the rest of the building shows color.' },
      { title: 'One partner from storefront to patio', text: 'Roofline, accents and bistro strands from the same crew, on the same controls.' },
    ],
  },
  who: {
    title: "Who it's for",
    items: ['Restaurants and bars', 'Retail centers', 'Offices', 'Churches', 'HOAs and entrances', 'Venues'],
  },
  bistro: {
    title: 'Give the patio its own glow',
    text: 'Warm string lighting for patios, streetscapes and event spaces, in white or full color.',
    photos: ['landscape/13-clean', 'landscape/163-clean'],
  },
  faq: {
    title: 'Commercial lighting questions',
    items: [
      { q: 'Can it match our brand colors?', a: 'Yes. Send us your brand colors and we save them as a scene you can run nightly.' },
      // TODO(client): confirm after-hours availability.
      { q: 'Do you work after hours?', a: 'Tell us when you are open and we plan the install around it, so crews and ladders stay out of the way of customers.' },
      // TODO(client): confirm multi-location control.
      { q: 'Can multiple locations be controlled together?', a: 'Areas of one property can be grouped and run together. If you have several locations, tell us and we will go over the options in your proposal.' },
      { q: 'How is pricing calculated for large buildings?', a: 'By the length of roofline, the height, access for equipment and how many areas you want lit. We visit before we price it.' },
    ],
  },
  cta: { title: 'Want people to notice you from the road?', text: 'We will meet you at the building and put a plan in writing.', button: 'Request a Commercial Quote' },
};

export const landscapePage = {
  hero: {
    eyebrow: 'Landscape & Outdoor Living',
    title: 'Bring your yard to life after dark.',
    intro: 'Lighting for trees, steps, stone walls, docks and patios, in warm white or color, designed and installed by GlowOKC Illuminations.',
  },
  zones: [
    {
      title: 'Trees and landscape',
      text: 'Uplighting for trees and plantings in warm white or color: depth, focal points and seasonal looks.',
      photos: ['landscape/178-clean'],
    },
    {
      title: 'Steps, decks and walls',
      text: 'Built-in lights on steps and under wall caps for safer footing and a finished look.',
      photos: ['landscape/2-clean', 'landscape/177-clean', 'landscape/162-clean'],
    },
    {
      title: 'Docks and waterfront',
      text: 'Lighting for docks, boathouses and lake properties.',
      photos: ['landscape/166-clean', 'landscape/179-clean'],
    },
  ],
  patio: {
    title: 'Where does everyone end up after dinner?',
    text: 'String lighting and roofline accents that turn a patio into a place to hang out.',
    photo: 'landscape/163-clean',
  },
  app: {
    title: 'One app for the whole property',
    text: 'Landscape, patio and roofline lighting can be grouped and scheduled together. Dim the trees at ten, leave the steps on, or switch everything to one color for a party.',
  },
  faq: {
    title: 'Landscape lighting questions',
    items: [
      { q: 'Do lights stay on all night?', a: 'Only if you want them to. Set a schedule per area, such as trees off at eleven and steps on until sunrise.' },
      // TODO(client): confirm the weather rating of the landscape and hardscape fixtures.
      { q: 'Are fixtures weatherproof?', a: 'They are made for permanent outdoor use. Ask for the rating of the exact fixtures in your quote, especially near water.' },
      { q: 'Can landscape lights change color?', a: 'Yes. Leave them on soft white most nights and pick a color for a holiday, a game or a party.' },
      { q: 'Can you add to my existing permanent lighting?', a: 'If we installed it, usually yes: the yard becomes another zone in your app. If another company did, send us photos and the brand and we will tell you what works.' },
    ],
  },
  crossSell: { text: 'Light the roofline too: permanent lighting on the same app.', label: 'How permanent lighting works', to: '/permanent-lighting' },
  cta: { title: 'Which part of the yard goes dark first?', text: 'Send a few photos or have us walk it with you at dusk.' },
};
