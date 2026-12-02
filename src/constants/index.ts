export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'tech', label: 'Tech' },
  { id: 'contact', label: 'Contact' },
] as const

export const HERO = {
  name: 'Thành',
  role: 'Software Engineer',
  title: '3D Dev Portfolio',
  subtitle: 'with ReactJS & ThreeJS',
  tagline:
    'Building immersive web experiences with React, Three.js, and motion-driven interfaces.',
}

export const ABOUT = {
  heading: 'Overview',
  body: `I'm a software engineer focused on polished product UI and interactive web experiences.
  I enjoy turning ideas into performant React apps — from clean component systems to
  GPU-accelerated 3D scenes that feel alive.`,
  cards: [
    {
      title: 'Frontend',
      description: 'React, TypeScript, and design systems that scale.',
    },
    {
      title: '3D Web',
      description: 'Three.js / R3F scenes with thoughtful lighting and motion.',
    },
    {
      title: 'Motion',
      description: 'GSAP-driven storytelling and scroll-based interactions.',
    },
    {
      title: 'Product',
      description: 'End-to-end features with clear UX and maintainable code.',
    },
  ],
}

export const EXPERIENCES = [
  {
    title: 'Software Engineer',
    company: 'Your Company',
    date: '2024 — Present',
    points: [
      'Shipped production React features with TypeScript and modern tooling.',
      'Collaborated on product UX, performance, and accessibility.',
      'Explored immersive UI patterns with WebGL and motion design.',
    ],
  },
  {
    title: 'Frontend Developer',
    company: 'Previous Role',
    date: '2022 — 2024',
    points: [
      'Built responsive interfaces and reusable component libraries.',
      'Improved load performance and interaction polish across key flows.',
      'Partnered with design to translate visual systems into code.',
    ],
  },
]

export const PROJECTS = [
  {
    name: 'Interactive Desk Scene',
    description:
      'A stylized isometric workspace rendered with React Three Fiber — neon accents, soft shadows, and scroll-linked motion.',
    tags: ['Three.js', 'R3F', 'GSAP'],
    image: null,
  },
  {
    name: 'Product Dashboard',
    description:
      'A clean analytics surface with composable charts, keyboard-friendly navigation, and fast client-side filtering.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    image: null,
  },
  {
    name: 'Motion Landing System',
    description:
      'Reusable landing sections with GSAP timelines, intersection-driven reveals, and accessible reduced-motion fallbacks.',
    tags: ['GSAP', 'Vite', 'A11y'],
    image: null,
  },
]

export const TECH = [
  'React',
  'TypeScript',
  'Three.js',
  'R3F',
  'Drei',
  'GSAP',
  'Tailwind',
  'Vite',
  'Node.js',
  'Git',
]

export const CONTACT = {
  heading: "Let's build something",
  body: 'Open to collaborations, frontend roles, and interactive web projects.',
  email: 'hello@example.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
  ],
}
