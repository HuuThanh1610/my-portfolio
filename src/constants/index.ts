export const SITE = {
  brand: 'ThanhNH',
  logoLetter: 'T',
  available: 'Open to software roles & projects',
  tagline: 'Thoughtful software. Carefully crafted code.',
}

export const DOCK_LINKS = [
  { id: 'hero', label: 'Home', icon: 'home' },
  { id: 'about', label: 'About', icon: 'user' },
  { id: 'work', label: 'Work', icon: 'code' },
  { id: 'projects', label: 'Projects', icon: 'briefcase' },
  { id: 'process', label: 'Process', icon: 'sparkles' },
  { id: 'contact', label: 'Contact', icon: 'mail' },
] as const

export const HERO = {
  headlineTop: 'Software',
  headlineBottom: 'Developer',
  line2: 'Happy code, happy life',
  aside: 'Curious by default. Reliable in production.',
  bubbleLead: 'Good code.',
  bubbleStrong: 'Great systems.',
  hello: 'Hello, internet!',
  identity: 'Nguyen Huu Thanh',
  body: 'I turn ideas into reliable software and thoughtful digital systems. Built with care. Made to scale a little better every day.',
}

export const WHAT_I_DO = {
  label: 'What I build',
  title: 'Reliable systems.',
  titleLine2: 'Thoughtful engineering.',
  body: 'Java/Spring Boot apps, REST APIs, and integrations — clean architecture and maintainable code.',
  cta: 'View selected work',
  status: 'Available',
  statusRole: 'Java Backend / Full-Stack',
  statusBody: 'Open to real products, hard problems, and growing with a collaborative team.',
  talk: "Let's connect",
}

export const TECH = [
  'Java',
  'Spring Boot',
  'Node.js',
  'TypeScript',
  'React',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Docker',
  'Git',
]

export const ABOUT = {
  label: 'About me',
  role: 'Software developer',
  headline: 'Learning by building.',
  traits: ['Curious', 'Clear code', 'Coachable'],
  manifesto: [
    { text: 'I am a ', strong: false },
    { text: 'software developer', strong: true },
    { text: ' focused on ', strong: false },
    { text: 'learning by building', strong: true },
    { text: '. I work with ', strong: false },
    { text: 'APIs, databases, and full-stack features', strong: true },
    { text: ' — writing ', strong: false },
    { text: 'clear code', strong: true },
    { text: ', asking ', strong: false },
    { text: 'good questions', strong: true },
    { text: ', and ', strong: false },
    { text: 'improving with every project', strong: true },
    { text: '. I also explore practical ways to ', strong: false },
    { text: 'integrate AI', strong: true },
    { text: ' where it creates ', strong: false },
    { text: 'real value', strong: true },
    { text: '.', strong: false },
  ] as const,
}

export const PROJECTS = [
  {
    name: 'HSMIBot',
    description:
      'Software for a conversational product — service orchestration, auth, and structured APIs connecting clients to AI workflows.',
    tags: ['Java', 'React', 'PostgreSQL'],
    url: 'https://github.com/GFA26SE22-HSMIBot/HSMIBot',
  },
  {
    name: 'Family Finance',
    description:
      'Application for household finance: accounts, transactions, permissions, and reporting across a clear domain model.',
    tags: ['React', 'PostgreSQL', 'Docker'],
    url: 'https://github.com/HuuThanh1610/family-finance-platform',
  },
  {
    name: 'Service Foundations',
    description:
      'Shared engineering patterns for validation, error contracts, logging, and Dockerized deployment-ready services.',
    tags: ['Docker', 'Java', 'ROS2'],
    url: 'https://github.com/Vuhayya/design_patterm_saga',
  },
]

/** Featured tech filters only */
export const PROJECT_TECH_FILTERS = [
  'All',
  'Java',
  'React',
  'PostgreSQL',
  'Docker',
  'ROS2',
] as const

export const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    body: 'Understand the problem, who it helps, and the constraints — then define a small, clear success check.',
  },
  {
    step: '02',
    title: 'Design',
    body: 'Sketch data flow, main entities, and simple API or module boundaries before writing code.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'Implement in small steps with clear commits, keeping the first version intentionally focused.',
  },
  {
    step: '04',
    title: 'Verify',
    body: 'Test the happy path and edge cases so the feature behaves as expected before release.',
  },
  {
    step: '05',
    title: 'Ship & learn',
    body: 'Deploy, gather feedback, and improve — treating every release as a chance to learn.',
  },
]

export const CONTACT = {
  headingLead: "Let's talk",
  headingAccent: 'anytime.',
  body: 'Open to software roles & collaborations. If you have an opportunity — or just want to connect — send a short message.',
  badges: ['Open to opportunities', 'Fresher / Junior', 'Ho Chi Minh'],
  email: 'nghuuthanh004@gmail.com',
  phone: '0346479987',
  phoneHref: 'tel:+84346479987',
  location: 'Ho Chi Minh, Viet Nam',
}

export const GITHUB = {
  username: 'HuuThanh1610',
  url: 'https://github.com/HuuThanh1610',
}

export const LINKEDIN = {
  label: 'Thanh Nguyen Huu',
  url: 'https://www.linkedin.com/in/th%C3%A0nh-nguy%E1%BB%85n-h%E1%BB%AFu-4b9375384/',
}

export const CONTRIBUTION = {
  titleLead: 'A little progress,',
  titleAccent: 'every day.',
  body: 'Consistent shipping — small improvements that compound into reliable software.',
}
