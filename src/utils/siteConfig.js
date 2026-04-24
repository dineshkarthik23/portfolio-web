import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
} from 'react-icons/fa6'

// ─── Navigation ────────────────────────────────────────────────
export const navItems = [
  { label: 'Home',     href: '#hero' },
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
]

// ─── Hero ───────────────────────────────────────────────────────
export const heroData = {
  greeting:     'Hey there — I\'m',
  name:         'Dheen',
  roles:        ['UI/UX Engineer', 'Frontend Developer', '3D Web Creator', 'Creative Technologist'],
  bio:          'I craft high-performance web experiences with a focus on motion design, interactive 3D, and clean UI systems. I love turning complex ideas into smooth, delightful interfaces.',
  ctaPrimary:   { label: 'View Projects', href: '#projects' },
  ctaSecondary: { label: 'Get in Touch',  href: '#contact' },
  highlights:   ['React + Vite', 'Framer Motion', 'GSAP + Three.js', 'TypeScript', 'Figma'],
  stats: [
    { label: 'Years Experience', value: '3+' },
    { label: 'Projects Shipped', value: '20+' },
    { label: 'Happy Clients',    value: '15+' },
  ],
}

// kept for backward compat
export const heroHighlights = heroData.highlights
export const heroStats      = heroData.stats

// ─── About ──────────────────────────────────────────────────────
export const aboutData = {
  bio: [
    'I\'m a frontend engineer who blends code and design to build web experiences people remember. My work spans interactive UI systems, 3D web visualizations, and motion-rich interfaces.',
    'When I\'m not shipping features, I\'m exploring generative art, tinkering with shaders, or contributing to open-source design tools.',
  ],
  timeline: [
    {
      year:  '2024',
      title: 'Senior Frontend Engineer',
      place: 'Tech Startup · Remote',
      description: 'Leading the frontend architecture for a B2B SaaS platform — design system, 3D data visualizations, performance optimization.',
      color: 'blue',
    },
    {
      year:  '2023',
      title: 'UI/UX Engineer',
      place: 'Creative Agency · Hybrid',
      description: 'Built motion-driven marketing sites and interactive prototypes for global brand campaigns using GSAP and Three.js.',
      color: 'purple',
    },
    {
      year:  '2022',
      title: 'Frontend Developer',
      place: 'Product Studio · On-site',
      description: 'Delivered pixel-perfect React UIs from Figma, established the component library, and integrated REST + GraphQL APIs.',
      color: 'cyan',
    },
    {
      year:  '2021',
      title: 'B.Sc. Computer Science',
      place: 'University · Graduated with Distinction',
      description: 'Focused on human-computer interaction, data structures, and algorithmic thinking. Final thesis on procedural 3D web rendering.',
      color: 'pink',
    },
  ],
  stats: [
    { label: 'Years Coding', value: '3+' },
    { label: 'Projects',     value: '20+' },
    { label: 'Cups of Tea',  value: '∞'   },
    { label: 'Open Source',  value: '8+'  },
  ],
}

// ─── Skills ─────────────────────────────────────────────────────
export const skillCategories = ['All', 'Frontend', 'Motion', '3D', 'Tools']

export const skills = [
  // Frontend
  { name: 'React',       level: 92, category: 'Frontend', icon: '⚛',  color: 'blue'   },
  { name: 'TypeScript',  level: 85, category: 'Frontend', icon: 'TS', color: 'blue'   },
  { name: 'Tailwind CSS',level: 90, category: 'Frontend', icon: '🎨', color: 'cyan'   },
  { name: 'Next.js',     level: 82, category: 'Frontend', icon: '▲',  color: 'purple' },
  { name: 'Vite',        level: 88, category: 'Frontend', icon: '⚡', color: 'cyan'   },

  // Motion
  { name: 'Framer Motion', level: 85, category: 'Motion', icon: '🌊', color: 'purple' },
  { name: 'GSAP',          level: 80, category: 'Motion', icon: '🏃', color: 'green'  },
  { name: 'ScrollTrigger', level: 78, category: 'Motion', icon: '📜', color: 'green'  },
  { name: 'Lenis',         level: 82, category: 'Motion', icon: '🌀', color: 'cyan'   },

  // 3D
  { name: 'Three.js',     level: 72, category: '3D', icon: '🔷', color: 'blue'   },
  { name: 'React R3F',    level: 70, category: '3D', icon: '🎯', color: 'purple' },
  { name: '@drei',        level: 68, category: '3D', icon: '🌐', color: 'cyan'   },
  { name: 'GLSL Shaders', level: 55, category: '3D', icon: '✨', color: 'pink'   },

  // Tools
  { name: 'Figma',     level: 80, category: 'Tools', icon: '🖌',  color: 'pink'   },
  { name: 'Git/GitHub',level: 88, category: 'Tools', icon: '🐙',  color: 'purple' },
  { name: 'Node.js',   level: 74, category: 'Tools', icon: '🟢',  color: 'green'  },
]

// kept for backward compat
export const skillGroups = [
  {
    title: 'Frontend Core',
    description: 'The stack that powers fast UI delivery and maintainable design systems.',
    items: skills.filter(s => s.category === 'Frontend').map(s => ({ name: s.name, level: s.level })),
  },
  {
    title: 'Motion Stack',
    description: 'Lightweight interactions for reveal patterns, transitions, and scroll rhythm.',
    items: skills.filter(s => s.category === 'Motion').map(s => ({ name: s.name, level: s.level })),
  },
  {
    title: '3D Stack',
    description: 'Ready for the next phase where immersive visuals and 3D scenes are introduced.',
    items: skills.filter(s => s.category === '3D').map(s => ({ name: s.name, level: s.level })),
  },
]

// ─── Projects ───────────────────────────────────────────────────
export const projects = [
  {
    id:          1,
    featured:    true,
    title:       'NeonCommerce — Headless Storefront',
    description: 'A full-stack e-commerce platform with headless CMS, real-time inventory, and a glass-morphism UI system. Built for performance-first rendering with React Server Components.',
    tags:        ['React', 'Next.js', 'Tailwind', 'Framer Motion', 'Stripe'],
    github:      'https://github.com/yourhandle/neon-commerce',
    demo:        'https://neon-commerce.vercel.app',
    gradient:    'from-accent-blue/20 to-accent-purple/20',
    accentColor: 'blue',
    year:        '2024',
  },
  {
    id:          2,
    featured:    false,
    title:       'Creative Studio Landing',
    description: 'A scroll-driven marketing page with parallax sections, custom cursor, and WebGL distortion effects. Achieved 99 Lighthouse performance score.',
    tags:        ['Vite', 'GSAP', 'Three.js', 'Lenis'],
    github:      'https://github.com/yourhandle/studio-landing',
    demo:        'https://studio-landing.vercel.app',
    gradient:    'from-accent-purple/20 to-neon-pink/20',
    accentColor: 'purple',
    year:        '2023',
  },
  {
    id:          3,
    featured:    false,
    title:       'LifeOS — Personal Dashboard',
    description: 'A full-featured productivity app with todos, goals, ideas, and expense tracking. Built with Flutter + Firebase, shipped on Android and iOS.',
    tags:        ['Flutter', 'Firebase', 'Dart', 'Riverpod'],
    github:      'https://github.com/yourhandle/lifeos',
    demo:        null,
    gradient:    'from-accent-cyan/20 to-neon-lime/20',
    accentColor: 'cyan',
    year:        '2024',
  },
  {
    id:          4,
    featured:    false,
    title:       'Shader Playground',
    description: 'An interactive GLSL shader explorer where users can tweak uniforms in real-time and export animations as GIFs. Built with React Three Fiber.',
    tags:        ['R3F', 'GLSL', 'Three.js', 'React'],
    github:      'https://github.com/yourhandle/shader-lab',
    demo:        'https://shader-lab.vercel.app',
    gradient:    'from-neon-pink/20 to-accent-blue/20',
    accentColor: 'pink',
    year:        '2023',
  },
]

// kept for backward compat
export const projectPlaceholders = projects

// ─── Contact ────────────────────────────────────────────────────
export const contactData = {
  heading:     'Let\'s build something great',
  subheading:  'Available for freelance projects and full-time opportunities.',
  email:       'hello@dheen.dev',
  availability: 'Open to work · Typically replies within 24h',
}

export const contactLinks = [
  { label: 'Email',    href: 'mailto:hello@dheen.dev',                 icon: FaEnvelope },
  { label: 'GitHub',   href: 'https://github.com/yourhandle',          icon: FaGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/yourhandle',     icon: FaLinkedinIn },
  { label: 'Twitter',  href: 'https://twitter.com/yourhandle',         icon: FaXTwitter },
]
