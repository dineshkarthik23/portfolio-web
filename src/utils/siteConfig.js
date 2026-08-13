import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
} from 'react-icons/fa6'

const DEVICON = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`
const DEVICON_PLAIN = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-plain.svg`
const DEVICON_WORDMARK = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original-wordmark.svg`

// ── Navigation ──────────────────────────────────────────────────────
export const navItems = [
  { label: 'Home',        href: '#hero'        },
  { label: 'About',       href: '#about'       },
  { label: 'Work',        href: '#work'        },
  { label: 'Skills',      href: '#skills'      },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact',     href: '#contact'     },
]

// ── Hero ────────────────────────────────────────────────────────────
export const heroData = {
  greeting: 'Hey there — I\'m',
  name: 'Dinesh Karthik',
  roles: ['Software Developer', 'Problem Solver', 'Product Builder'],
  bio: 'Turning ideas into reliable digital products through thoughtful design, strong engineering, and continuous learning.',
  ctaPrimary:   { label: 'Contact Me',      href: '#contact' },
  ctaSecondary: { label: 'Download Resume', href: '/resume.pdf', download: true },
  highlights: ['React', 'Node.js', 'TypeScript', 'Firebase', 'Docker', 'AWS'],
  stats: [
    { label: 'Projects',    value: '10+' },
    { label: 'Years Coding', value: '3+' },
  ],
}

export const heroHighlights = heroData.highlights
export const heroStats      = heroData.stats

// ── About ───────────────────────────────────────────────────────────
export const aboutData = {
  bio: [
    'I\'m Dinesh Karthik V, a Computer and Communication Engineering student at Amrita Vishwa Vidyapeetham who enjoys building software that creates real impact.',
    'I love turning ideas into practical solutions — whether it\'s solving engineering challenges, designing useful applications, or exploring new ways to improve user experiences. I’m constantly learning, experimenting, and building projects that connect technology with real-world problems.',
  ],
  personalityStats: [
    { label: 'Lines of Code Written',  value: '80K+',   icon: '💻' },
    { label: 'Coffee Cups Consumed',   value: '1,200+', icon: '☕' },
    { label: 'GitHub Contributions',   value: '...',    icon: '🐙', fetchLive: true },
  ],
  stats: [
    { label: 'CGPA',       value: '7.49' },
    { label: 'Projects',   value: '10+' },
    { label: 'Certs',      value: '2' },
    { label: 'Graduating', value: '2027' },
  ],
}

// ── Tech Stack ──────────────────────────────────────────────────────
// Icons: devicon SVG URLs (official logos)
export const techStackData = [
  // Frontend
  { name: 'React',       category: 'Frontend', proficiency: 92, iconUrl: DEVICON('react'),          color: '#61dafb' },
  { name: 'TypeScript',  category: 'Frontend', proficiency: 85, iconUrl: DEVICON('typescript'),     color: '#3178c6' },
  { name: 'Next.js',     category: 'Frontend', proficiency: 80, iconUrl: DEVICON_PLAIN('nextjs'),   color: '#ffffff' },
  { name: 'Tailwind',    category: 'Frontend', proficiency: 88, iconUrl: 'https://cdn.simpleicons.org/tailwindcss/38bdf8', color: '#38bdf8' },
  { name: 'Flutter',     category: 'Frontend', proficiency: 82, iconUrl: DEVICON('flutter'),        color: '#54c5f8' },
  { name: 'JavaScript',  category: 'Frontend', proficiency: 90, iconUrl: DEVICON('javascript'),     color: '#f7df1e' },

  // Backend
  { name: 'Node.js',     category: 'Backend',  proficiency: 88, iconUrl: DEVICON('nodejs'),        color: '#68a063' },
  { name: 'Express.js',  category: 'Backend',  proficiency: 85, iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', color: '#ffffff' },
  { name: 'Python',      category: 'Backend',  proficiency: 82, iconUrl: DEVICON('python'),        color: '#ffd43b' },
  { name: 'REST APIs',   category: 'Backend',  proficiency: 90, iconUrl: null,                     color: '#00f5ff', icon: '🔌' },

  // Database → folded into Backend
  { name: 'MySQL',       category: 'Backend',  proficiency: 78, iconUrl: DEVICON('mysql'),         color: '#00758f' },
  { name: 'Firebase',    category: 'Backend',  proficiency: 85, iconUrl: DEVICON('firebase'),      color: '#ffca28' },
  { name: 'Redis',       category: 'Backend',  proficiency: 70, iconUrl: DEVICON('redis'),         color: '#dc382d' },

  // DevOps
  { name: 'Docker',      category: 'DevOps',   proficiency: 80, iconUrl: DEVICON('docker'),        color: '#2496ed' },
  { name: 'AWS',         category: 'DevOps',   proficiency: 72, iconUrl: 'https://cdn.simpleicons.org/amazonwebservices/ff9900', color: '#ff9900' },
  { name: 'GitHub CI',   category: 'DevOps',   proficiency: 78, iconUrl: DEVICON('github'),        color: '#ffffff' },
  { name: 'Vercel',      category: 'DevOps',   proficiency: 88, iconUrl: 'https://cdn.simpleicons.org/vercel/ffffff', color: '#ffffff' },

  // Tools
  { name: 'Git',         category: 'Tools',    proficiency: 90, iconUrl: DEVICON('git'),           color: '#f05032' },
  { name: 'VS Code',     category: 'Tools',    proficiency: 95, iconUrl: DEVICON('vscode'),        color: '#007acc' },
  { name: 'Figma',       category: 'Tools',    proficiency: 75, iconUrl: DEVICON('figma'),         color: '#f24e1e' },
  { name: 'Postman',     category: 'Tools',    proficiency: 88, iconUrl: DEVICON('postman'),       color: '#ff6c37' },
  { name: 'Jupyter',     category: 'Tools',    proficiency: 78, iconUrl: DEVICON('jupyter'),       color: '#f37626' },
  { name: 'MATLAB',      category: 'Tools',    proficiency: 65, iconUrl: DEVICON('matlab'),        color: '#e16737' },
  { name: 'Arduino',     category: 'Tools',    proficiency: 70, iconUrl: DEVICON('arduino'),       color: '#00878a' },
]

// Constellation adjacency
export const techAdjacency = [
  ['React', 'TypeScript'], ['React', 'Next.js'], ['React', 'Tailwind'], ['React', 'JavaScript'],
  ['Node.js', 'Express.js'], ['Node.js', 'Socket.io'], ['Node.js', 'REST APIs'],
  ['Express.js', 'REST APIs'], ['Express.js', 'MongoDB'], ['Express.js', 'MySQL'],
  ['TypeScript', 'Node.js'], ['Python', 'REST APIs'],
  ['MongoDB', 'Firebase'],
  ['Docker', 'AWS'], ['AWS', 'GitHub CI'],
  ['Git', 'GitHub CI'], ['Git', 'VS Code'],
  ['Next.js', 'Vercel'],
  ['Flutter', 'Firebase'], ['Firebase', 'REST APIs'],
  ['Arduino', 'Git'],
]

// ── Skills (for SkillsSection) ──────────────────────────────────────
export const skillCategories = ['All', 'Languages', 'Web & App', 'ML & Data', 'Tools']

export const skills = [
  // Languages
  { name: 'TypeScript',      level: 85, category: 'Languages',  icon: '🔷', color: 'blue'   },
  { name: 'Python',          level: 82, category: 'Languages',  icon: '🐍', color: 'cyan'   },
  { name: 'JavaScript',      level: 90, category: 'Languages',  icon: 'JS', color: 'purple' },
  { name: 'Dart',            level: 75, category: 'Languages',  icon: '🎯', color: 'blue'   },
  { name: 'C / C++',         level: 65, category: 'Languages',  icon: '⚙',  color: 'pink'   },
  // Web & App
  { name: 'React.js',        level: 92, category: 'Web & App',  icon: '⚛',  color: 'cyan'   },
  { name: 'Node.js',         level: 88, category: 'Web & App',  icon: '🟢', color: 'green'  },
  { name: 'Next.js',         level: 80, category: 'Web & App',  icon: '▲',  color: 'blue'   },
  { name: 'Express.js',      level: 85, category: 'Web & App',  icon: '🚂', color: 'purple' },
  { name: 'Flutter',         level: 82, category: 'Web & App',  icon: '💙', color: 'blue'   },
  { name: 'Firebase',        level: 85, category: 'Web & App',  icon: '🔥', color: 'cyan'   },
  // ML & Data
  { name: 'Scikit-learn',    level: 75, category: 'ML & Data',  icon: '🤖', color: 'purple' },
  { name: 'NumPy',           level: 78, category: 'ML & Data',  icon: '🔢', color: 'blue'   },
  { name: 'Pandas',          level: 76, category: 'ML & Data',  icon: '🐼', color: 'cyan'   },
  { name: 'MATLAB',          level: 65, category: 'ML & Data',  icon: '📊', color: 'pink'   },
  // Tools
  { name: 'Git / GitHub',    level: 90, category: 'Tools',      icon: '🐙', color: 'purple' },
  { name: 'Docker',          level: 80, category: 'Tools',      icon: '🐳', color: 'blue'   },
  { name: 'VS Code',         level: 95, category: 'Tools',      icon: '💻', color: 'blue'   },
  { name: 'Figma',           level: 75, category: 'Tools',      icon: '🎨', color: 'pink'   },
  { name: 'Arduino',         level: 70, category: 'Tools',      icon: '⚡', color: 'cyan'   },
]

export const skillGroups = [
  {
    title: 'Frontend',
    description: 'UI frameworks, styling, and cross-platform.',
    items: [
      { name: 'React.js',    level: 92 },
      { name: 'TypeScript',  level: 85 },
      { name: 'Next.js',     level: 80 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Flutter',     level: 82 },
    ],
  },
  {
    title: 'Backend',
    description: 'Server-side, APIs, and databases.',
    items: [
      { name: 'Node.js',     level: 88 },
      { name: 'Express.js',  level: 85 },
      { name: 'Python',      level: 82 },
      { name: 'Firebase',    level: 85 },
      { name: 'MongoDB',     level: 80 },
    ],
  },
  {
    title: 'DevOps & Tools',
    description: 'CI/CD, containers, and cloud.',
    items: [
      { name: 'Git / GitHub', level: 90 },
      { name: 'Docker',       level: 80 },
      { name: 'AWS',          level: 72 },
      { name: 'Vercel',       level: 88 },
      { name: 'Arduino IDE',  level: 70 },
    ],
  },
]

// ── Projects ─────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    featured: true,
    title: 'ChargeIQ — EV Charging & Trip Planner',
    description: 'Real-time EV charging locator using Google Maps SDK and Places API with live station status, connector types, and distance-based sorting. Intelligent trip planner powered by Gemini AI.',
    tags: ['Flutter', 'Firebase', 'Dart', 'Google Maps', 'Gemini AI'],
    github: 'https://github.com/dineshkarthik23/ChargeIQ',
    demo: null,
    downloadUrl: '/ChargeIQ.apk',
    accentColor: 'cyan',
    year: '2025–26',
    caseStudy: {
      problem: 'EV users often struggle to find suitable charging stations with real-time availability, causing range anxiety and inefficient trip planning.',
      solution: 'Built a smart EV charging assistant that helps users discover nearby stations, compare options, and make better charging decisions through intelligent recommendations and route planning.',
      outcome: 'Created a user-focused platform that simplifies EV charging discovery with location-based search, station insights, navigation support, and personalized charging suggestions.',
    },
  },
  {
    id: 2,
    featured: false,
    title: 'ShowBookie — Movie Ticket Booking System',
    description: 'Web-based ticket booking platform with interactive seat selection, secure payments, and RESTful API. Optimised relational DB schema supporting booking, cancellation, and instant rebooking.',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
    github: 'https://github.com/dineshkarthik23/ShowBookie',
    demo: 'https://show-bookie.vercel.app/',
    accentColor: 'purple',
    year: '2025',
    caseStudy: {
      problem: 'Traditional movie booking methods are time-consuming, while existing systems often lack flexible cancellation and rebooking experiences.',
      solution: 'Developed a web-based ticket booking platform that allows users to browse movies, select seats, complete bookings, and easily cancel or rebook tickets without additional charges.',
      outcome: 'Built a complete reservation workflow with secure authentication, structured data management, and improved user convenience through flexible booking operations.',
    },
  },
  {
    id: 3,
    featured: false,
    title: 'LifeOS — Personal Productivity Suite',
    description: 'High-performance productivity suite unifying tasks, notes, expenses, and goals. Firebase real-time sync with offline-first architecture. Premium dark-mode UI with budget analytics.',
    tags: ['Flutter', 'Firebase', 'Firestore', 'Dart', 'Google Auth'],
    github: 'https://github.com/dineshkarthik23/LifeOS',
    demo: null,
    downloadUrl: '/LifeOS.apk',
    accentColor: 'purple',
    year: '2026',
    caseStudy: {
      problem: 'Managing daily tasks, ideas, finances, and long-term goals across multiple platforms can become fragmented, making it difficult to stay organized and maintain progress.',
      solution: 'Built an all-in-one productivity application that brings task management, idea tracking, expense monitoring, and goal planning together with a unified experience and real-time synchronization.',
      outcome: 'Created a centralized personal management platform that helps users organize their workflow, track progress, understand spending patterns, and turn ideas into actionable goals.',
    },
  },
  {
    id: 4,
    featured: false,
    title: 'ECG Arrhythmia Classification System',
    description: 'Automated pipeline for detecting cardiac arrhythmias from 12-lead ECG signals using feature extraction (QRS, HRV, RR intervals). Applied ML ensemble with SMOTE for class-imbalance handling.',
    tags: ['Python', 'Scikit-learn', 'NumPy', 'Pandas'],
    github: 'https://github.com/dineshkarthik23/Classification-of-Arrhythymias-in-ECG',
    demo: null,
    accentColor: 'cyan',
    year: 'Jan – Mar 2025',
    caseStudy: {
      problem: 'Manual ECG analysis is time-consuming and difficult to scale, making automated detection of abnormal heart rhythms highly valuable.',
      solution: 'Developed a machine learning-based system that processes ECG signals, extracts meaningful cardiac features, and classifies different arrhythmia patterns using multiple classification approaches.',
      outcome: 'Created an automated pipeline capable of analyzing ECG signals and assisting faster identification of cardiac abnormalities through data-driven classification.',
    },
  },
  {
    id: 5,
    featured: false,
    title: 'Automotive Drive Recorder for Low-End Vehicles',
    description: 'IoT-enabled vehicle black box using ESP32 to continuously log speed, acceleration, orientation, GPS location, brake, and indicator status. Crash detection via accelerometer & gyroscope data.',
    tags: ['ESP32', 'Arduino IDE', 'MPU6050', 'NEO-6M GPS', 'LM393', 'IoT'],
    github: 'https://github.com/dineshkarthik23/Automotive-Drive-Recorder',
    demo: null,
    accentColor: 'green',
    year: 'Nov 2025 – Mar 2026',
    caseStudy: {
      problem: 'Low-end vehicles lack advanced safety monitoring systems, making accident analysis and driver behaviour tracking difficult.',
      solution: 'Designed an IoT-based vehicle black box that captures driving parameters such as speed, acceleration, location, and vehicle conditions, while storing critical data during incidents.',
      outcome: 'Successfully implemented a real-time accident monitoring system capable of detecting abnormal events, recording vehicle data, and supporting post-incident analysis.',
    },
  },
  {
    id: 6,
    featured: false,
    title: 'Physiological Stress Detection System',
    description: 'Multi-class stress classification system using physiological signals (ECG, EDA, TEMP) from the WESAD dataset. ANN and ANFIS models with feature engineering for improved accuracy.',
    tags: ['Python', 'Scikit-learn', 'MATLAB', 'ANFIS', 'ANN'],
    github: 'https://github.com/dineshkarthik23/stress-detection',
    demo: null,
    accentColor: 'purple',
    year: '2025',
    caseStudy: {
      problem: 'Traditional stress assessment methods rely heavily on subjective evaluation and cannot provide continuous real-time monitoring.',
      solution: 'Built a physiological stress classification system using wearable sensor data and intelligent models to identify different emotional states such as stress, meditation, and baseline conditions.',
      outcome: 'Demonstrated the effectiveness of computational intelligence approaches for objective stress monitoring and real-time healthcare applications.',
    },
  },
]

export const projectPlaceholders = projects

export const certificationsData = [
  {
    id: 'cert4',
    title: 'Introduction to Software Engineering',
    issuer: 'IBM',
    issuerShort: 'IBM',
    date: 'Jun 2025',
    credentialUrl: 'https://www.coursera.org/learn/introduction-to-software-engineering',
    color: '#1f70c1',
    bgColor: 'rgba(31, 112, 193, 0.08)',
    borderColor: 'rgba(31, 112, 193, 0.25)',
    icon: null,
    logoUrl: '/logos/ibm.svg',
  },
  {
    id: 'cert5',
    title: 'Networking Basics',
    issuer: 'Cisco',
    issuerShort: 'Cisco',
    date: 'Apr 2026',
    credentialUrl: 'https://www.netacad.com/',
    color: '#00a5de',
    bgColor: 'rgba(0, 165, 222, 0.08)',
    borderColor: 'rgba(0, 165, 222, 0.25)',
    icon: null,
    logoUrl: '/logos/cisco.svg',
  },
]

export const certifications = certificationsData

// ── GitHub stats (placeholder — live data fetched in component) ──────
export const githubStats = {
  totalContributions: null, // fetched live
  longestStreak: null,
  currentStreak: null,
  repositories: null,
}

// ── Contact ──────────────────────────────────────────────────────────
export const contactData = {
  heading: 'Let\'s build something together',
  subheading: 'Open to internships, collaborations, and interesting projects.',
  email: 'dheenuumavenkat@gmail.com',
  availability: 'Available for hire · IST timezone',
}

export const contactLinks = [
  { label: 'Email',    href: 'mailto:dheenuumavenkat@gmail.com',                       icon: FaEnvelope },
  { label: 'GitHub',   href: 'https://github.com/dineshkarthik23',                     icon: FaGithub   },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dinesh-karthik-v-252634290/', icon: FaLinkedinIn },
  { label: 'Twitter',  href: 'https://twitter.com/dkk23_',                     icon: FaXTwitter },
]
