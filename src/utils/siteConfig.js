import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
} from 'react-icons/fa6'

export const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const heroData = {
  greeting: 'Hey there — I\'m',
  name: 'Dinesh Karthik',
  roles: ['App Developer', 'Web Developer', 'ML Enthusiast', 'B.Tech Student'],
  bio: 'B.Tech student in Computer & Communication Engineering at Amrita Vishwa Vidhyapeetham.',
  ctaPrimary: { label: 'View Projects', href: '#projects' },
  ctaSecondary: { label: 'Get in Touch', href: '#contact' },
  highlights: ['Flutter', 'React.js', 'Python', 'Firebase', 'Node.js', 'Machine Learning'],
  stats: [
    { label: 'Projects Built', value: '4+' },
    { label: 'Certifications', value: '2' },
    { label: 'Graduating', value: '2027' },
  ],
}

export const heroHighlights = heroData.highlights
export const heroStats = heroData.stats

export const aboutData = {
  bio: [
    'I\'m Dinesh Karthik V, a B.Tech student in Computer & Communication Engineering at Amrita Vishwa Vidhyapeetham, Coimbatore (2027). I enjoy building applications that solve real problems.',
    'My interests span App Development, Machine Learning, Cloud Computing, and IoT. I\'m always exploring new technologies and working on projects that challenge me to think beyond the classroom.',
  ],
  timeline: [
    {
      year: '2023 – 2027',
      title: 'B.Tech — Computer & Communication Engineering',
      place: 'Amrita Vishwa Vidhyapeetham · Ettimadai, Coimbatore',
      description: 'CGPA: 7.49/10. Studying operating systems, machine learning, networking, cloud computing, and agile software development.',
      color: 'blue',
    },
    {
      year: '2023',
      title: 'Class XII — CBSE (MPC)',
      place: 'Notre Dame Of Holy Cross School · Salem',
      description: 'Percentage: 80%. Completed higher secondary with Mathematics, Physics, and Chemistry stream.',
      color: 'pink',
    },
  ],
  stats: [
    { label: 'CGPA', value: '7.49' },
    { label: 'Projects', value: '4+' },
    { label: 'Certs', value: '2' },
    { label: 'Graduating', value: '2027' },
  ],
}

export const skillCategories = ['All', 'Languages', 'Web & App', 'ML & Data', 'Tools']

export const skills = [
  { name: 'Python', level: 82, category: 'Languages', icon: '🐍', color: 'blue' },
  { name: 'JavaScript', level: 78, category: 'Languages', icon: 'JS', color: 'cyan' },
  { name: 'Dart', level: 75, category: 'Languages', icon: '🎯', color: 'blue' },
  { name: 'Java', level: 70, category: 'Languages', icon: '☕', color: 'purple' },
  { name: 'C / C++', level: 68, category: 'Languages', icon: '⚙', color: 'cyan' },

  // Web & App
  { name: 'Flutter', level: 82, category: 'Web & App', icon: '💙', color: 'blue' },
  { name: 'React.js', level: 78, category: 'Web & App', icon: '⚛', color: 'cyan' },
  { name: 'Node.js', level: 72, category: 'Web & App', icon: '🟢', color: 'green' },
  { name: 'Express.js', level: 70, category: 'Web & App', icon: '🚂', color: 'purple' },
  { name: 'Firebase', level: 75, category: 'Web & App', icon: '🔥', color: 'pink' },
  { name: 'MySQL', level: 72, category: 'Web & App', icon: '🗄', color: 'blue' },

  // ML & Data
  { name: 'Scikit-learn', level: 75, category: 'ML & Data', icon: '🤖', color: 'purple' },
  { name: 'NumPy', level: 78, category: 'ML & Data', icon: '🔢', color: 'blue' },
  { name: 'Pandas', level: 76, category: 'ML & Data', icon: '🐼', color: 'cyan' },
  { name: 'Google Gemini', level: 65, category: 'ML & Data', icon: '✨', color: 'pink' },

  // Tools
  { name: 'Git / GitHub', level: 80, category: 'Tools', icon: '🐙', color: 'purple' },
  { name: 'VS Code', level: 90, category: 'Tools', icon: '💻', color: 'blue' },
  { name: 'Jupyter Notebook', level: 78, category: 'Tools', icon: '📓', color: 'cyan' },
  { name: 'MATLAB', level: 60, category: 'Tools', icon: '📊', color: 'pink' },
]

export const skillGroups = [
  {
    title: 'Languages',
    description: 'Core programming languages I write day-to-day.',
    items: skills.filter(s => s.category === 'Languages').map(s => ({ name: s.name, level: s.level })),
  },
  {
    title: 'Web & App',
    description: 'Frameworks and platforms I build full projects with.',
    items: skills.filter(s => s.category === 'Web & App').map(s => ({ name: s.name, level: s.level })),
  },
  {
    title: 'ML & Data',
    description: 'Libraries and tools for machine learning pipelines.',
    items: skills.filter(s => s.category === 'ML & Data').map(s => ({ name: s.name, level: s.level })),
  },
]

export const projects = [
  {
    id: 1,
    featured: true,
    title: 'ChargeIQ — EV Charging & Trip Planning App',
    description: 'Real-time EV charging locator using Google Maps SDK and Places API with live station status, connector types, and distance-based sorting. Intelligent trip planner powered by Gemini AI to optimise routes with charging stops based on vehicle range.',
    tags: ['Flutter', 'Firebase', 'Dart', 'Google Maps', 'Gemini AI'],
    github: 'https://github.com/lithigesh/ChargeIQ',
    demo: null,
    gradient: 'from-cyan-500/20 to-blue-500/20',
    accentColor: 'cyan',
    year: '2025–26',
  },
  {
    id: 2,
    featured: false,
    title: 'ShowBookie — Movie Ticket Booking System',
    description: 'Web-based ticket booking platform with seat selection, secure payments, and RESTful API integration. Optimised relational database schema supporting booking, cancellation, and instant rebooking features.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    github: 'https://github.com/dineshkarthik23/ShowBookie',
    demo: 'https://show-bookie.vercel.app/',
    gradient: 'from-purple-500/20 to-pink-500/20',
    accentColor: 'purple',
    year: '2025',
  },
  {
    id: 3,
    featured: false,
    title: 'ECG Arrhythmia Classification System',
    description: 'Automated pipeline for detecting arrhythmias from 12-lead ECG signals using feature extraction (QRS, HRV, RR intervals). Applied SVM, KNN, and Random Forest with hyperparameter tuning and SMOTE to improve classification performance.',
    tags: ['Python', 'Scikit-learn', 'NumPy', 'Pandas'],
    github: 'https://github.com/dineshkarthik23/Classification-of-Arrhythymias-in-ECG',
    demo: null,
    downloadUrl: null,
    gradient: 'from-green-500/20 to-cyan-500/20',
    accentColor: 'cyan',
    year: '2025',
  },
  {
    id: 4,
    featured: false,
    title: 'LifeOS — Personal Productivity App',
    description: 'Engineered a high-performance productivity suite unifying tasks, notes, expenses, and goals. Built with Firebase real-time sync and an offline-first architecture, it delivers a low-latency UX across devices. Features a premium dark-mode UI with integrated budget analytics and goal tracking.',
    tags: ['Flutter', 'Firebase', 'Firestore Database', 'Dart', 'Google Authentication'],
    github: 'https://github.com/dineshkarthik23/LifeOS',
    demo: null,
    downloadUrl: '/LifeOS.apk',
    gradient: 'from-violet-500/20 to-purple-500/20',
    accentColor: 'purple',
    year: '2026',
  },
]

export const projectPlaceholders = projects

// ─── Contact ────────────────────────────────────────────────────
export const contactData = {
  heading: 'Let\'s build something together',
  subheading: 'Open to internships, collaborations, and interesting projects.',
  email: 'dheenuumavenkat@gmail.com',
  availability: 'Available for internships & collaborations',
}

export const contactLinks = [
  { label: 'Email', href: 'mailto:dheenuumavenkat@gmail.com', icon: FaEnvelope },
  { label: 'GitHub', href: 'https://github.com/dineshkarthik23', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dinesh-karthik-v-252634290/', icon: FaLinkedinIn },
]

export const certifications = [
  {
    id: 'c1',
    title: 'Introduction to Software Engineering',
    issuer: 'IBM',
    date: 'Jun 2025',
    color: 'blue',
    icon: '🏅',
  },
  {
    id: 'c2',
    title: 'Networking Basics',
    issuer: 'Cisco',
    date: 'Apr 2026',
    color: 'cyan',
    icon: '🌐',
  },
]
