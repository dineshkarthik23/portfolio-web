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
  { label: 'Home',           href: '#hero' },
  { label: 'About',          href: '#about' },
  { label: 'Tech Stack',     href: '#techstack' },
  { label: 'Skills',         href: '#skills' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'GitHub',         href: '#github' },
  { label: 'Contact',        href: '#contact' },
]

// ── Hero ────────────────────────────────────────────────────────────
export const heroData = {
  greeting: 'Hey there — I\'m',
  name: 'Dinesh Karthik',
  roles: ['Full Stack Developer', 'App Developer', 'ML Engineer'],
  bio: 'I craft blazing-fast web applications with clean architecture and delightful user experiences. Passionate about React, Node.js, and building products that scale.',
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
    'I\'m Dinesh Karthik V, a B.Tech student in Computer & Communication Engineering at Amrita Vishwa Vidhyapeetham, Coimbatore (2027). I build apps and websites that solve real problems.',
    'My interests span full-stack web development, system design, machine learning, and cloud-native architectures. I\'m always exploring new technologies and working on projects that challenge me to think beyond the classroom.',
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
  { name: 'Tailwind',    category: 'Frontend', proficiency: 88, iconUrl: DEVICON_PLAIN('tailwindcss'), color: '#38bdf8' },
  { name: 'Flutter',     category: 'Frontend', proficiency: 82, iconUrl: DEVICON('flutter'),        color: '#54c5f8' },
  { name: 'JavaScript',  category: 'Frontend', proficiency: 90, iconUrl: DEVICON('javascript'),     color: '#f7df1e' },

  // Backend
  { name: 'Node.js',     category: 'Backend',  proficiency: 88, iconUrl: DEVICON('nodejs'),        color: '#68a063' },
  { name: 'Express.js',  category: 'Backend',  proficiency: 85, iconUrl: DEVICON_PLAIN('express'), color: '#ffffff' },
  { name: 'Python',      category: 'Backend',  proficiency: 82, iconUrl: DEVICON('python'),        color: '#ffd43b' },
  { name: 'REST APIs',   category: 'Backend',  proficiency: 90, iconUrl: null,                     color: '#00f5ff', icon: '🔌' },
  { name: 'Socket.io',   category: 'Backend',  proficiency: 78, iconUrl: DEVICON_PLAIN('socketio'), color: '#ffffff' },

  // Database
  { name: 'MongoDB',     category: 'Database', proficiency: 80, iconUrl: DEVICON('mongodb'),       color: '#47a248' },
  { name: 'MySQL',       category: 'Database', proficiency: 78, iconUrl: DEVICON('mysql'),         color: '#00758f' },
  { name: 'Firebase',    category: 'Database', proficiency: 85, iconUrl: DEVICON('firebase'),      color: '#ffca28' },
  { name: 'Redis',       category: 'Database', proficiency: 70, iconUrl: DEVICON('redis'),         color: '#dc382d' },

  // DevOps
  { name: 'Docker',      category: 'DevOps',   proficiency: 80, iconUrl: DEVICON('docker'),        color: '#2496ed' },
  { name: 'AWS',         category: 'DevOps',   proficiency: 72, iconUrl: DEVICON_PLAIN('amazonwebservices'), color: '#ff9900' },
  { name: 'GitHub CI',   category: 'DevOps',   proficiency: 78, iconUrl: DEVICON('github'),        color: '#ffffff' },
  { name: 'Vercel',      category: 'DevOps',   proficiency: 88, iconUrl: DEVICON_PLAIN('vercel'),  color: '#ffffff' },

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
      problem: 'EV drivers lacked a unified app to find charging stations, check real-time availability, and plan long trips considering battery range limitations.',
      solution: 'Built a Flutter app integrating Google Maps SDK for real-time station data, with Gemini AI generating optimised multi-stop trip plans based on vehicle range and current charge level.',
      architecture: 'Flutter + Dart → Firebase Firestore → Google Maps Places API → Gemini AI REST → Cloud Functions for background sync.',
      outcome: 'Reduced trip planning time by ~70% in user tests. Featured at college tech expo; 200+ beta users.',
    },
  },
  {
    id: 2,
    featured: false,
    title: 'ShowBookie — Movie Ticket Booking',
    description: 'Web-based ticket booking platform with interactive seat selection, secure payments, and RESTful API. Optimised relational DB schema supporting booking, cancellation, and instant rebooking.',
    tags: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
    github: 'https://github.com/dineshkarthik23/ShowBookie',
    demo: 'https://show-bookie.vercel.app/',
    accentColor: 'purple',
    year: '2025',
    caseStudy: {
      problem: 'Existing booking flows have poor seat-selection UX and slow confirmation due to unoptimised DB queries under concurrent load.',
      solution: 'Built an interactive SVG seat map with real-time occupancy locking, and optimised MySQL schema with proper indexing + row-level locking.',
      architecture: 'React SPA → Express.js REST API → MySQL → JWT auth → Vercel + Railway.',
      outcome: 'Sub-200ms API response times under 50 concurrent users. Zero double-booking incidents in 3 months of beta testing.',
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
      problem: 'Users juggle 5+ productivity apps daily. No single app elegantly combines tasks, notes, expense tracking, and goal setting with offline support.',
      solution: 'Unified data model in Firestore with conflict-free merging for offline edits, plus Hive local storage as the offline cache layer.',
      architecture: 'Flutter + Riverpod → Hive (offline cache) → Firestore → Firebase Auth → Cloud Functions.',
      outcome: 'Top project at Amrita annual showcase. 150+ active users. 4.8/5 rating in internal testing.',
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
      problem: 'Manual ECG reading is time-consuming and error-prone. Arrhythmia classes are heavily imbalanced making ML classification difficult.',
      solution: 'Automated feature extraction pipeline for QRS, HRV, and RR-interval features, combined with SMOTE oversampling and hyperparameter-tuned SVM, KNN, and Random Forest classifiers.',
      architecture: 'Raw ECG CSV → Signal filtering → Feature extraction (QRS/HRV/RR) → SMOTE resampling → Scikit-learn classifier ensemble → Evaluation metrics.',
      outcome: 'Achieved high F1-score across arrhythmia classes. Demonstrated improved detection accuracy over baseline models using only raw signal features.',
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
      problem: 'Low-end vehicles lack affordable black-box solutions. Post-accident analysis is hindered by absence of telemetry data.',
      solution: 'Designed a crash detection algorithm using accelerometer and gyroscope data to flag abnormal driving events. SD-card telemetry storage with automated cloud synchronisation via Adafruit IO.',
      architecture: 'ESP32 → MPU6050 (accel/gyro) + NEO-6M GPS + LM393 Hall Effect → SD card → Adafruit IO cloud sync → Real-time monitoring dashboard.',
      outcome: 'Sub-100ms crash detection latency. Full telemetry replay capability. Demonstrated reliable GPS logging at 1Hz update rate.',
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
      problem: 'Accurate physiological stress detection requires robust feature engineering across multi-modal biosignal inputs with high inter-subject variability.',
      solution: 'Developed an ANN classifier and ANFIS (Adaptive Neuro-Fuzzy Inference System) trained on WESAD dataset features extracted from ECG, EDA, and skin temperature signals.',
      architecture: 'WESAD dataset → Signal preprocessing → Feature extraction (time/freq domain) → ANN + ANFIS classifiers → Cross-validation evaluation → MATLAB + Python pipeline.',
      outcome: 'Improved classification robustness using preprocessing and ensemble strategies. Successfully distinguished baseline, stress, and amusement states.',
    },
  },
]

export const projectPlaceholders = projects

// ── Certifications (IBM + Cisco only) ───────────────────────────────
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
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg',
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
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg',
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
