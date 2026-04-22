import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6'

export const navItems = [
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
    items: ['React', 'Vite', 'Tailwind CSS', 'clsx'],
  },
  {
    title: 'Motion Stack',
    items: ['Framer Motion', 'GSAP', 'ScrollTrigger', 'Lenis'],
  },
  {
    title: '3D Stack',
    items: ['Three.js', 'React Three Fiber', '@react-three/drei'],
  },
]

export const projectPlaceholders = [
  {
    title: 'Featured Case Study',
    description:
      'A large project spotlight block reserved for your most polished work.',
  },
  {
    title: 'Interactive Experiment',
    description:
      'A motion-heavy piece where we can later layer GSAP and scroll choreography.',
  },
  {
    title: '3D Playground',
    description:
      'A future home for React Three Fiber scenes, shaders, or immersive storytelling.',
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
