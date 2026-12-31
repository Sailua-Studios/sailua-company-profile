// Replace provisional identity fields only with approved files and public contacts.
export const studio = {
  origin: 'https://www.sailuastudios.com',
  logo: '/assets/brand/logo.svg',
  footerLogo: '/assets/brand/logo-transparent.svg',
  email: 'hello@sailuastudios.com',
  social: [
    ['Instagram', 'https://www.instagram.com/sailuastudios/'],
    ['YouTube', 'https://www.youtube.com/@sailuastudios'],
    ['X', 'https://x.com/sailuastudios'],
  ],
}

export const disciplines = [
  {
    slug: 'software-development',
    name: 'Software Development',
    category: 'Software',
    intro:
      'We design and build software for the web, mobile devices and desktops, from a single internal tool to a product used across platforms.',
    services: {
      'ui-ux-design': 'UI/UX Design',
      'web-applications': 'Web Application Development',
      'mobile-applications': 'Mobile Application Development',
      'desktop-applications': 'Desktop Application Development',
      pwa: 'Progressive Web Applications',
    },
  },
  {
    slug: 'multimedia',
    name: 'Multimedia',
    category: 'Multimedia',
    intro:
      'We make images, films and motion graphics for brands and products, with versions tailored to the places people will see them.',
    services: {
      'graphic-design': 'Graphic Design',
      'social-media-design': 'Social Media Design',
      'video-editing': 'Video Editing',
      'motion-graphics': 'Motion Graphics',
      '3d-animation': '3D Animation',
    },
  },
]

export const projects = [
  {
    slug: 'trek',
    year: 2026,
    name: 'Trek',
    category: 'Software',
    type: 'Concept Project',
    intro: 'A mobile route planner that puts the steepest part of a walk in context.',
    alt: 'Trek phone interface showing the Mount Prau route and its elevation profile.',
    services: ['ui-ux-design', 'mobile-applications'],
    article: 'offline',
  },
  {
    slug: 'pace',
    year: 2026,
    name: 'Pace',
    category: 'Multimedia',
    type: 'Concept Project',
    intro: 'A short title sequence for a fictional running event, built around the rhythm of a sprint.',
    alt: 'Orange and black sprint portrait with streaks trailing the runner.',
    services: ['graphic-design', 'motion-graphics', 'social-media-design', 'video-editing'],
    article: 'cutdowns',
  },
  {
    slug: 'split',
    year: 2026,
    name: 'Split',
    type: 'Experiment',
    intro: 'A broadcast graphic that turns a producer’s race selection into an on-screen title.',
    alt: 'Split broadcast graphic with a race title over cobalt track markings.',
    services: ['web-applications', 'graphic-design', 'ui-ux-design'],
    article: 'broadcast',
  },
]

export const articles = [
  [
    'offline',
    'What should your app do offline?',
    'Software & Engineering',
    'Walk through a lost connection before choosing what to save on a device and when to sync it.',
    'trek',
    'pwa',
  ],
  [
    'cutdowns',
    'One film, three screen sizes',
    'Design & Multimedia',
    'How to plan framing, captions and shorter edits before the first shot is recorded.',
    'pace',
    'video-editing',
  ],
  [
    'broadcast',
    'Designing for the person behind the broadcast',
    'Case Studies',
    'Inside Split, an independent experiment in changing race titles under time pressure.',
    'split',
    'web-applications',
  ],
  [
    'evidence',
    'What to bring to a product discovery session',
    'Research & Insights',
    'Three pieces of evidence that make an early product discussion more specific.',
    'trek',
    'ui-ux-design',
  ],
  [
    'motion',
    'When a still frame works better',
    'Behind the Decisions',
    'A simple test for deciding which parts of a visual identity should move.',
    'pace',
    'motion-graphics',
  ],
].map(([slug, title, category, intro, project, service]) => ({
  slug,
  title,
  category,
  intro,
  project,
  service,
  date: '2026-12-16',
  minutes: 2,
}))

export const service = (key) => {
  const group = disciplines.find((d) => d.services[key])
  return { name: group.services[key], url: `/expertise/${group.slug}/${key}/` }
}
