// Single source of truth for SITU — PORTFOLIO SERIES
// 100% authentic data for Situ Kumar.

export const profile = {
  firstName: 'SITU',
  displayName: 'Situ Kumar',
  fullName: 'Situ Kumar',
  handle: 'situcodex_',
  originalLabel: 'A SITU KUMAR ORIGINAL',
  seriesTag: 'PORTFOLIO SERIES',
  role: 'Full-Stack Developer & AI Learner',
  location: 'Bihar, India',
  college: 'Government Engineering College, West Champaran',
  university: 'Bihar Engineering University',
  phone: '+91-7256056072',
  email: 'situkumaryadav638@gmail.com',
  resumeUrl: './Situ_Kumar_Resume.pdf',
  batch: 'Expected 2029',
  degree: 'B.Tech, ECE',
  coursework: [
    'Data Structures & Algorithms',
    'Web Development',
    'OOP',
    'Programming Fundamentals',
    'Engineering Mathematics',
  ],
  achievements: [
    'Earned multiple badges in Microsoft’s AI Skill Fest.',
    'Completed structured coursework in HTML, CSS, and JavaScript; advancing in React, full-stack dev, and DSA.',
    'Shipped live authenticated full-stack rental platform (StayFinder) on Render and Tic-Tac-Toe on GitHub Pages.',
  ],
  portrait: './profile-3d-20.jpg',
  portraitCutout: './profile-3d-cutout.png',
  portraitOriginal: './Profile.jpeg',
  tagline: ['Full-Stack Developer', 'B.Tech ECE', 'AI Learner'],
  quote: '"where logic meets allegiance i craft the future through code"',
  intro:
    "Engineering student at GEC West Champaran and full-stack developer building clean web applications, interactive browser experiences, and practical software with a growing passion for AI.",
  interests: [
    'Full-Stack Engineering',
    'Clean UI Systems',
    'AI & Machine Learning',
    'Problem Solving (C++)',
    'Startup Building',
    'Interactive Web',
  ],
  links: {
    github: 'https://github.com/situyadav01',
    linkedin: 'https://www.linkedin.com/in/situ-kumar-064770385/',
    instagram: 'https://www.instagram.com/c2ydv0x_',
    whatsapp: 'https://wa.me/917256056072',
  },
};

export const viewerProfiles = [
  {
    id: 'situ',
    name: 'Situ',
    blurb: 'Watch the full story from the pilot episode',
    color: '#e5132b',
    badge: 'MAIN',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'contact'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Projects, stack & education straight away',
    color: '#2563eb',
    glyph: 'R',
    order: ['originals', 'skills', 'about', 'journey', 'picks', 'contact'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Codebase, originals & technical stack first',
    color: '#0d9488',
    glyph: '</>',
    order: ['skills', 'originals', 'picks', 'journey', 'about', 'contact'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'Highlights, story & visual originals first',
    color: '#9333ea',
    glyph: '✦',
    order: ['picks', 'originals', 'about', 'journey', 'skills', 'contact'],
  },
];

export const sectionMeta = {
  about: {
    nav: 'About',
    card: 'The Pilot',
    meta: 'Identity · Education',
    glyph: 'S',
    palette: { from: '#2b0912', via: '#5c0e22', to: '#0b0609', accent: '#ff3d5a' },
  },
  journey: {
    nav: 'Journey',
    card: 'Seasons',
    meta: '2 Seasons · 6 Episodes',
    glyph: 'S01',
    palette: { from: '#111827', via: '#1e293b', to: '#07090f', accent: '#60a5fa' },
  },
  originals: {
    nav: 'Originals',
    card: 'Originals',
    meta: '3 Real Projects',
    glyph: '03',
    palette: { from: '#380912', via: '#7a1124', to: '#090507', accent: '#ff5268' },
  },
  picks: {
    nav: 'Top 10',
    card: 'Top Picks',
    meta: 'Skills & Highlights',
    glyph: '10',
    palette: { from: '#1f1230', via: '#43206b', to: '#08050d', accent: '#c084fc' },
  },
  skills: {
    nav: 'Skills',
    card: 'Tech Stack',
    meta: '17 Tools · 5 Genres',
    glyph: '{ }',
    palette: { from: '#072227', via: '#0e4c56', to: '#040b0d', accent: '#2dd4bf' },
  },
  contact: {
    nav: 'Contact',
    card: 'Next Ep.',
    meta: "Let's connect & build",
    glyph: '▶',
    palette: { from: '#2a080f', via: '#611121', to: '#07070a', accent: '#e5132b' },
  },
};

export const projects = [
  {
    id: 'stayfinder',
    title: 'StayFinder',
    subtitle: 'Airbnb-Inspired Property Rental Prototype',
    year: '2026',
    rating: 'LIVE',
    runtime: 'Full Stack',
    category: 'Original Series',
    summary:
      'A full-stack property rental platform built with user authentication, sessions, full CRUD property listings, MongoDB persistence, and live cloud deployment on Render.',
    highlights: [
      'Complete authentication & session-based user access',
      'Create, read, update, and delete property listings',
      'Server-side rendering with EJS & Express.js',
      'Deployed live on Render with MongoDB backing',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'JavaScript', 'Render'],
    liveUrl: 'https://airbnb-prototype-vd8v.onrender.com',
    githubUrl: 'https://github.com/situyadav01/Airbnb-prototype',
    images: ['./istproject.png', './sec.png', './3rd.png', './4th.png'],
    palette: { from: '#3d0c18', via: '#7b1429', to: '#080507', accent: '#ff3d5a' },
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    subtitle: 'Interactive JavaScript Strategy Game',
    year: '2026',
    rating: 'LIVE',
    runtime: 'Interactive',
    category: 'Game Special',
    summary:
      'A responsive browser game built from scratch with HTML, CSS, and JavaScript featuring turn tracking, win/draw detection, instant resets, and both PvP & vs-Computer modes.',
    highlights: [
      'Two game modes: Player vs Player & Player vs Computer',
      'Clean win-pattern detection & instant round reset',
      'Responsive grid crafted for desktop and mobile',
      'Hosted live on GitHub Pages',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Game Logic', 'Responsive Design'],
    liveUrl: 'https://situyadav01.github.io/Tic-Tac-Toi/',
    githubUrl: 'https://github.com/situyadav01/Tic-Tac-Toi',
    images: ['./ticta.png'],
    palette: { from: '#16113a', via: '#2d2478', to: '#070612', accent: '#818cf8' },
  },
  {
    id: 'mern-chat',
    title: 'MERN Chat App',
    subtitle: 'Full-Stack Messaging Application',
    year: '2026',
    rating: 'BUILT',
    runtime: 'MERN Stack',
    category: 'Original Series',
    summary:
      'A completed full-stack messaging application built with MongoDB, Express.js, React.js, and Node.js — deployment coming soon.',
    highlights: [
      'Complete MERN stack build ready for deployment',
      'REST API & modular backend architecture',
      'Modern responsive chat interface',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
    liveUrl: null,
    githubUrl: 'https://github.com/situyadav01',
    images: [],
    previewType: 'chat',
    palette: { from: '#0b2530', via: '#145063', to: '#050b0e', accent: '#38bdf8' },
  },
];

export const seasons = [
  {
    number: 1,
    title: 'The Foundations',
    year: '2025',
    summary: 'Entering engineering, mastering programming fundamentals, and building first web interfaces.',
    episodes: [
      {
        code: 'S01 · E01',
        title: 'Hello, Engineering',
        duration: '2025',
        desc: 'Joined B.Tech in Electronics & Communication Engineering at GEC West Champaran (Batch 2k25–29).',
        tags: ['B.Tech ECE', 'GEC West Champaran'],
      },
      {
        code: 'S01 · E02',
        title: 'Logic in C, C++ & Java',
        duration: 'Core',
        desc: 'Built strong foundations in structured programming, OOP concepts, pointers, STL, and problem solving.',
        tags: ['C', 'C++', 'Java'],
      },
      {
        code: 'S01 · E03',
        title: 'First Pixels on the Web',
        duration: 'Frontend',
        desc: 'Learned HTML, CSS, and JavaScript by crafting responsive layouts and shipping Tic-Tac-Toe live.',
        tags: ['HTML', 'CSS', 'JavaScript'],
      },
    ],
  },
  {
    number: 2,
    title: 'Full Stack & AI',
    year: '2026',
    summary: 'Leveling up into React, backend APIs, MongoDB, real deployments, and AI learning.',
    episodes: [
      {
        code: 'S02 · E01',
        title: 'Going Full Stack',
        duration: 'Backend',
        desc: 'Built and deployed StayFinder (Airbnb Prototype) with Node.js, Express, MongoDB, auth, and sessions.',
        tags: ['Node.js', 'Express', 'MongoDB', 'Render'],
      },
      {
        code: 'S02 · E02',
        title: 'MERN Chat App Complete',
        duration: 'MERN',
        desc: 'Finished building the full-stack MERN Chat Application with React, Node.js, Express, and MongoDB — deployment next.',
        tags: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
      },
      {
        code: 'S02 · E03',
        title: 'Next Episode: AI & Startups',
        duration: 'Now Streaming',
        desc: 'Deepening Python, AI/ML concepts, and scalable product engineering toward startup ideas.',
        tags: ['Python', 'AI / ML', 'Builder Mindset'],
      },
    ],
  },
];

export const topPicks = [
  { label: 'Original', title: 'StayFinder', detail: 'Live full-stack rental app on Render', palette: { from: '#3d0c18', via: '#80152a', to: '#080507', accent: '#ff3d5a' } },
  { label: 'Frontend', title: 'React.js', detail: 'Component UI & hooks architecture', palette: { from: '#0c243a', via: '#164d7c', to: '#060a10', accent: '#38bdf8' } },
  { label: 'Backend', title: 'Node & Express', detail: 'REST APIs, auth & middleware', palette: { from: '#0e2b1d', via: '#1b5e3f', to: '#050c08', accent: '#34d399' } },
  { label: 'Game', title: 'Tic-Tac-Toe', detail: 'PvP & AI mode live on GitHub Pages', palette: { from: '#1a1242', via: '#342685', to: '#080614', accent: '#818cf8' } },
  { label: 'Database', title: 'MongoDB & SQL', detail: 'NoSQL schemas & relational SQL queries', palette: { from: '#102916', via: '#1e5c30', to: '#050b07', accent: '#4ade80' } },
  { label: 'Language', title: 'JavaScript', detail: 'ES6+, async logic & interactivity', palette: { from: '#332508', via: '#75530f', to: '#0b0803', accent: '#facc15' } },
  { label: 'Logic', title: 'C++ & Java', detail: 'OOP, STL & problem solving', palette: { from: '#2b132b', via: '#612861', to: '#0b050b', accent: '#e879f9' } },
  { label: 'Future', title: 'Python & AI', detail: 'Expanding into intelligent apps', palette: { from: '#0a202c', via: '#174864', to: '#050a0e', accent: '#22d3ee' } },
  { label: 'MERN App', title: 'MERN Chat App', detail: 'Full-stack chat built — deploying soon', palette: { from: '#0b2530', via: '#145063', to: '#050b0e', accent: '#38bdf8' } },
  { label: 'Workflow', title: 'Git & GitHub', detail: 'Clean versioning & deployments', palette: { from: '#1e1e26', via: '#3f3f52', to: '#08080b', accent: '#cbd5e1' } },
];

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    color: '#ff3d5a',
    orbitRadius: 2.35,
    tiltX: 0.32,
    tiltZ: -0.22,
    speed: 0.16,
    skills: [
      { name: 'HTML', short: 'H5', level: 'Core', summary: 'Semantic markup, accessible document structure, and SEO-friendly layouts.', usedIn: ['StayFinder', 'Tic-Tac-Toe'], url: 'https://www.w3.org/html/' },
      { name: 'CSS', short: 'C3', level: 'Core', summary: 'Responsive Grid/Flexbox layouts, animations, and custom design systems.', usedIn: ['StayFinder', 'Tic-Tac-Toe', 'MERN Chat App'], url: 'https://www.w3.org/Style/CSS/' },
      { name: 'JavaScript', short: 'JS', level: 'Core', summary: 'ES6+, async/await, DOM logic, REST fetching, and client-side interactivity.', usedIn: ['StayFinder', 'Tic-Tac-Toe', 'MERN Chat App'], url: 'https://www.javascript.com/' },
      { name: 'React.js', short: 'Re', level: 'Intermediate', summary: 'Component-driven UI architecture, hooks, state management, and Vite apps.', usedIn: ['MERN Chat App', 'Portfolio'], url: 'https://react.dev/' },
      { name: 'Redux', short: 'Rx', level: 'Learning', summary: 'Predictable global state patterns for scaling multi-view React interfaces.', usedIn: ['Frontend Practice'], url: 'https://redux.js.org/' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    color: '#60a5fa',
    orbitRadius: 2.08,
    tiltX: -0.52,
    tiltZ: 0.36,
    speed: -0.14,
    skills: [
      { name: 'Node.js', short: 'Nd', level: 'Intermediate', summary: 'Server-side JavaScript runtime for APIs, auth flows, and full-stack apps.', usedIn: ['StayFinder', 'MERN Chat App'], url: 'https://nodejs.org/' },
      { name: 'Express.js', short: 'Ex', level: 'Intermediate', summary: 'Routing, middleware pipelines, sessions, and RESTful CRUD endpoints.', usedIn: ['StayFinder', 'MERN Chat App'], url: 'https://expressjs.com/' },
      { name: 'REST APIs', short: 'API', level: 'Intermediate', summary: 'Designing clean HTTP endpoints connecting frontends with databases.', usedIn: ['StayFinder', 'MERN Chat App'], url: 'https://restfulapi.net/' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    color: '#34d399',
    orbitRadius: 1.78,
    tiltX: 0.62,
    tiltZ: -0.42,
    speed: 0.19,
    skills: [
      { name: 'MongoDB', short: 'MG', level: 'Intermediate', summary: 'Schema design, document modeling, and persistent CRUD storage.', usedIn: ['StayFinder', 'MERN Chat App'], url: 'https://www.mongodb.com/' },
      { name: 'SQL', short: 'SQL', level: 'Intermediate', summary: 'Relational database design, tables, joins, queries, and data management.', usedIn: ['Database Practice', 'Coursework'], url: 'https://www.w3schools.com/sql/' },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    color: '#c084fc',
    orbitRadius: 2.65,
    tiltX: 0.92,
    tiltZ: 0.18,
    speed: 0.11,
    skills: [
      { name: 'C', short: 'C', level: 'Foundations', summary: 'Structured programming, pointers, memory fundamentals, and logic building.', usedIn: ['Coursework & Logic'], url: 'https://en.cppreference.com/w/c' },
      { name: 'C++', short: 'C++', level: 'Intermediate', summary: 'Object-oriented programming, STL containers, and problem-solving practice.', usedIn: ['DSA & Problem Solving'], url: 'https://cplusplus.com/' },
      { name: 'Python', short: 'Py', level: 'Foundations', summary: 'Clean scripting, automation, and building foundations for AI/ML learning.', usedIn: ['AI Learning Journey'], url: 'https://www.python.org/' },
      { name: 'Java', short: 'Jv', level: 'Foundations', summary: 'Strong OOP concepts, classes, inheritance, and core software principles.', usedIn: ['Academic Practice'], url: 'https://www.java.com/' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    color: '#cbd5e1',
    orbitRadius: 1.44,
    tiltX: -0.18,
    tiltZ: -0.58,
    speed: -0.2,
    skills: [
      { name: 'Git', short: 'Gt', level: 'Core', summary: 'Branching, clean commit history, version tracking, and safe rollbacks.', usedIn: ['All Projects'], url: 'https://git-scm.com/' },
      { name: 'GitHub', short: 'GH', level: 'Core', summary: 'Repository hosting, project documentation, and GitHub Pages deploys.', usedIn: ['All Projects'], url: 'https://github.com/' },
      { name: 'VS Code', short: 'VS', level: 'Core', summary: 'Primary editor configured for fast React, Node.js, and multi-language work.', usedIn: ['Daily Workflow'], url: 'https://code.visualstudio.com/' },
    ],
  },
];

export const allSkills = skillCategories.flatMap((cat) =>
  cat.skills.map((skill, idx) => ({
    ...skill,
    categoryId: cat.id,
    categoryLabel: cat.label,
    color: cat.color,
    orbitRadius: cat.orbitRadius,
    tiltX: cat.tiltX,
    tiltZ: cat.tiltZ,
    speed: cat.speed,
    angleOffset: (idx / cat.skills.length) * Math.PI * 2,
  }))
);

export const introSlides = [
  {
    kicker: 'Origin',
    title: 'SITU KUMAR',
    lines: [
      'B.Tech Electronics & Communication Engineering',
      'GEC West Champaran · Batch 2k25–29',
    ],
    chips: ['Discipline', 'Logic', 'Builder Mindset'],
  },
  {
    kicker: 'Flagship Original',
    title: 'STAYFINDER',
    lines: [
      'Full-stack Airbnb-inspired property rental prototype',
      'Authentication · CRUD listings · Sessions · Deployed live on Render',
    ],
    chips: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
  },
  {
    kicker: 'Interactive Builds',
    title: 'SHIPPING CODE',
    lines: [
      'Tic-Tac-Toe (PvP & AI mode) live on GitHub Pages',
      'MERN Chat Application completed — deployment coming next',
    ],
    chips: ['React.js', 'JavaScript', 'CSS', 'REST APIs'],
  },
  {
    kicker: 'The Stack',
    title: '17 CORE TOOLS',
    lines: [
      'From frontend craft to backend APIs and systems foundations',
      'Continuously deepening AI / ML and scalable engineering',
    ],
    chips: ['React', 'Node.js', 'MongoDB', 'SQL', 'C++', 'Python', 'Java'],
  },
];
