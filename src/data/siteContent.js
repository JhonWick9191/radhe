import { POSTER_PLACEHOLDER_URL } from './images';

export const SITE_INFO = {
  name: 'Shri Thakur Nagri Trust',
  shortName: 'Shri Thakur Nagri',
  location: 'Vrindavan, Braj',
  tagline: 'Seva, Humanity & Compassion in the Name of Shri Radha Krishna',
  domain: 'https://shrithakurnagritrust.org',
  address: 'Seva Kutir Lane, Near Parikrama Marg, Vrindavan, Mathura, Uttar Pradesh 281121, India',
  phone: '+91 98000 00000 (Placeholder)',
  email: 'seva@shrithakurnagritrust.org',
  timings: 'Daily Seva Hours: 6:00 AM – 8:30 PM IST',
  copyright: '© 2026 Shri Thakur Nagri Trust, Vrindavan. All rights reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Seva', path: '/seva' },
  { label: 'Events', path: '/events' },
  { label: 'Blogs', path: '/blogs' },
  { label: 'Contact Us', path: '/contact' },
];

export const WHAT_WE_DO_CONTENT = {
  title: 'What We Do – Seva',
  paragraphs: [
    'Shri Thakur Nagri was started in Vrindavan with one simple belief: there are always helping hands to help others.',
    'Inspired by the love of Shri Radha Krishna, we serve people of every age with food, clothing and care. We began with a few neighbours, one kitchen and a handful of plates. Today our volunteers move through the lanes and ghats of Braj every week, sharing prasad with sadhus and elders, and bringing smiles to children and families.',
    "We are not a large institution. We are families of Vrindavan who decided that a blessing is only real when it reaches someone's hands — a hot meal, a new shirt, a lamp lit at dusk, a cow fed before the day begins.",
  ],
  cards: [
    {
      id: 'food',
      label: '01 · Annadan',
      title: 'Food',
      description:
        'We cook and serve prasad to sadhus, elders and the needy, so that no one in our lanes sleeps hungry.',
      path: '/seva',
    },
    {
      id: 'clothes',
      label: '02 · Vastra Seva',
      title: 'Clothes',
      description:
        'We give new shirts and clothes to children and families, especially before school and before the festivals.',
      path: '/seva',
    },
    {
      id: 'care',
      label: '03 · Karuna Care',
      title: 'Care',
      description:
        'We sit with elders who have no one, and help families who come to our door with nothing but a problem.',
      path: '/seva',
    },
    {
      id: 'festivals',
      label: '04 · Braj Utsav',
      title: 'Festivals',
      description:
        "We keep Braj's festivals together, with seva at the centre of every one of them.",
      path: '/events',
    },
  ],
};

export const TRUST_INTRO_CONTENT = {
  title: 'Building blessed homes and better lives.',
  paragraphs: [
    'Shri Thakur Nagri is a trust in Vrindavan that serves with love: feeding the hungry, clothing children and bringing people together in the name of Thakur ji.',
    'Every day, in the lanes and ghats of Braj, our volunteers carry hot prasad to sadhus and elders, hand new clothes to children, and sit with families who have no one else. No one who comes to our door goes away hungry or unseen.',
  ],
};

export const EVENTS_SECTION_CONTENT = {
  title: 'Events & Celebrations',
  paragraphs: [
    'In Braj, the year turns with the festivals. We keep them the way our elders did: a full plate of prasad, a courtyard of lamps, and every hand busy in seva.',
    'Each festival begins before dawn and ends late at night. Devotees bring flour, milk and fruit; our volunteers cook, clean and serve. If you are visiting Vrindavan, you are welcome to join any of them — there is no fee, only love.',
  ],
  buttonLabel: 'Explore All Events',
  buttonPath: '/events',
};

export const WHAT_YOUR_SEVA_DOES_CONTENT = {
  title: 'What Your Seva Does',
  intro:
    'Every small act of kindness creates a meaningful difference. Your support helps us bring food, dignity, care and compassion to the people and animals of Braj.',
  cards: [
    {
      id: 'full-plate',
      label: 'Nourishment',
      title: 'A full plate',
      description: 'One hot meal, served with both hands, to someone who has waited for it.',
    },
    {
      id: 'new-shirt',
      label: 'Dignity',
      title: 'A new shirt',
      description: 'A child who walks to school without shame.',
    },
    {
      id: 'cow-fed',
      label: 'Gau Seva',
      title: 'A cow fed',
      description: "Braj's animals cared for, the way our elders taught us.",
    },
    {
      id: 'helping-hand',
      label: 'Compassion',
      title: 'A helping hand',
      description: 'Your kindness brings comfort, hope and support to families who need it most.',
    },
  ],
};

export const JOIN_CTA_CONTENT = {
  title: 'Be a Part of Our Seva',
  description:
    'Every helping hand makes a difference. Join Shri Thakur Nagri in spreading kindness, compassion and the blessings of Thakur ji.',
  joinLabel: 'Join Us',
  joinPath: '/join-us',
  talkLabel: 'Talk To Us',
  talkPath: '/contact',
};

export const SEO_META = {
  '/': {
    title: 'Shri Thakur Nagri Trust | Seva, Humanity & Compassion in Vrindavan',
    description:
      'Shri Thakur Nagri Trust serves Vrindavan through food distribution, clothing, care for elders and community celebrations inspired by Shri Radha Krishna.',
    canonical: 'https://shrithakurnagritrust.org/',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'NGO',
  },
  '/about': {
    title: 'About Us | Shri Thakur Nagri Trust, Vrindavan',
    description:
      'Learn how families of Vrindavan started Shri Thakur Nagri Trust to serve sadhus, elders, children, and Braj communities with food, clothing, and human care.',
    canonical: 'https://shrithakurnagritrust.org/about',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'NGO',
  },
  '/seva': {
    title: 'Our Seva Initiatives | Food, Clothing, Care & Gau Seva in Vrindavan',
    description:
      'Explore the daily and weekly seva initiatives of Shri Thakur Nagri Trust across Vrindavan and Braj: Annadan prasad, Vastra seva, elder care, and festival kitchens.',
    canonical: 'https://shrithakurnagritrust.org/seva',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'NGO',
  },
  '/events': {
    title: 'Events & Braj Celebrations | Shri Thakur Nagri Trust, Vrindavan',
    description:
      'Join seasonal festivals and weekly community seva gatherings hosted by Shri Thakur Nagri Trust in Vrindavan — open to all visitors with love and no fee.',
    canonical: 'https://shrithakurnagritrust.org/events',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'Organization',
  },
  '/blogs': {
    title: 'Stories & Reflections from Vrindavan | Shri Thakur Nagri Trust',
    description:
      'Read gentle stories from the lanes and ghats of Braj, volunteer reflections, and traditional insights on seva from Shri Thakur Nagri Trust.',
    canonical: 'https://shrithakurnagritrust.org/blogs',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'Organization',
  },
  '/contact': {
    title: 'Contact Us | Shri Thakur Nagri Trust, Vrindavan',
    description:
      'Reach out to Shri Thakur Nagri Trust in Vrindavan for seva visits, prasad support, family assistance, or community inquiries.',
    canonical: 'https://shrithakurnagritrust.org/contact',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'NGO',
  },
  '/join-us': {
    title: 'Join Our Mission & Volunteer | Shri Thakur Nagri Trust, Vrindavan',
    description:
      'Volunteer with Shri Thakur Nagri Trust in Vrindavan. Lend your hands in cooking prasad, serving elders, distributing clothes, or supporting Braj festivals.',
    canonical: 'https://shrithakurnagritrust.org/join-us',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'NGO',
  },
  '/support-seva': {
    title: 'Support Seva & Donate | Shri Thakur Nagri Trust, Vrindavan',
    description:
      'Support daily prasad, children’s clothing, cow feeding, and elder care in Vrindavan through Shri Thakur Nagri Trust.',
    canonical: 'https://shrithakurnagritrust.org/support-seva',
    ogImage: POSTER_PLACEHOLDER_URL,
    schemaType: 'NGO',
  },
};
