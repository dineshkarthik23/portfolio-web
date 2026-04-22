import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6'

export const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const heroHighlights = [
  'React + Vite foundation',
  'Tailwind + theme system',
  'Motion and scroll ready',
]

export const heroStats = [
  { label: 'Theme Modes', value: '2' },
  { label: 'Primary Sections', value: '5' },
  { label: 'Future Ready', value: '3D + Motion' },
]

export const skillGroups = [
  {
    title: 'Frontend Core',
    description: 'The stack that powers fast UI delivery and maintainable design systems.',
    items: [
      { name: 'React', level: 90 },
      { name: 'Vite', level: 88 },
      { name: 'Tailwind CSS', level: 86 },
      { name: 'JavaScript', level: 84 },
    ],
  },
  {
    title: 'Motion Stack',
    description: 'Lightweight interactions for reveal patterns, transitions, and scroll rhythm.',
    items: [
      { name: 'Framer Motion', level: 82 },
      { name: 'GSAP', level: 78 },
      { name: 'ScrollTrigger', level: 74 },
      { name: 'Lenis', level: 76 },
    ],
  },
  {
    title: '3D Stack',
    description: 'Ready for the next phase where immersive visuals and 3D scenes are introduced.',
    items: [
      { name: 'Three.js', level: 68 },
      { name: 'React Three Fiber', level: 65 },
      { name: '@react-three/drei', level: 62 },
      { name: 'Shader Basics', level: 55 },
    ],
  },
]

export const projectPlaceholders = [
  {
    title: 'Neon Commerce UI',
    description:
      'A polished storefront concept with modular sections, smooth transitions, and adaptable theming.',
    tags: ['React', 'Tailwind', 'Framer Motion'],
    cta: '#',
  },
  {
    title: 'Creative Studio Landing',
    description:
      'A conversion-focused marketing page that blends storytelling blocks with confident typography.',
    tags: ['Vite', 'GSAP', 'Lenis'],
    cta: '#',
  },
  {
    title: 'Future 3D Showcase',
    description:
      'A reserved slot for upcoming 3D experiments, interactive canvases, and shader-driven visuals.',
    tags: ['Three.js', 'R3F', 'drei'],
    cta: '#',
  },
]

export const contactLinks = [
  {
    label: 'Email',
    href: 'mailto:hello@portfolio.dev',
    icon: FaEnvelope,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/yourhandle',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/yourhandle',
    icon: FaLinkedinIn,
  },
]
