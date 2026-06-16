/* ============================================================
   PORTFOLIO — script.js
   Premium vanilla-JS portfolio for Eklavya Gond
   All content rendered dynamically from data objects.
   ============================================================ */

'use strict';

/* ============================================================
   SECTION 1: DATA OBJECTS
   ============================================================ */

const PORTFOLIO_DATA = {
  personal: {
    name: 'Eklavya Gond',
    role: 'AI & Backend Developer',
    tagline: 'Building scalable backend systems and AI-powered applications.',
    description:
      'Building scalable backend systems and AI-powered applications using JavaScript, Python, SQL, and modern web technologies.',
    image: 'profile.png',
    resume: 'resume.pdf',
    email: 'eklavyagond2563@gmail.com',
    phone: '+91 9235693365',
    location: 'India',
  },

  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/eklavyagond', icon: 'github' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/eklavyagond', icon: 'linkedin' },
    { name: 'Vercel', url: 'https://vercel.com/eklavyagond', icon: 'vercel' },
    { name: 'Email', url: 'mailto:eklavyagond2563@gmail.com', icon: 'mail' },
  ],

  navLinks: [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ],

  typingTexts: [
    'AI & Backend Developer',
    'Backend Engineer',
    'Hackathon Team Lead',
    'Problem Solver',
  ],

  trustBar: [
    { icon: 'briefcase', text: 'Backend Intern @ PWIOI LEAPX' },
    { icon: 'users', text: 'Team Lead @ NeuroTwin' },
    { icon: 'award', text: 'Brainwave 2.0 Hackathon' },
    { icon: 'cpu', text: 'AI & ML Student' },
  ],

  stats: [
    { value: 5, suffix: '+', label: 'Projects', icon: 'folder' },
    { value: 2, suffix: '+', label: 'Hackathons', icon: 'zap' },
    { value: 1, suffix: '', label: 'Internships', icon: 'briefcase' },
    { value: 12, suffix: '+', label: 'Technologies', icon: 'layers' },
  ],

  about: {
    story:
      'As a child, I was fascinated by people who could build technology and turn ideas into real products. That curiosity evolved into a passion for software engineering, backend development, AI systems, and product building. Today I focus on building intelligent systems, scalable backend architectures, and practical software solutions.',
    timeline: [
      {
        year: 'Early Days',
        title: 'The Spark of Curiosity',
        description:
          'Fascinated by technology and the people who build it. Wondered how software could turn ideas into reality.',
      },
      {
        year: 'Discovery',
        title: 'Diving into Code',
        description:
          'Started learning programming, exploring web technologies, and building small projects. Discovered a passion for backend systems and problem-solving.',
      },
      {
        year: 'Growth',
        title: 'Backend & AI Focus',
        description:
          'Deepened expertise in JavaScript, Python, SQL, and backend architecture. Started exploring AI/ML and building intelligent systems.',
      },
      {
        year: 'Present',
        title: 'Building & Leading',
        description:
          'Backend Intern at PWIOI LEAPX, Team Lead of NeuroTwin at Brainwave 2.0. Building production-grade systems and leading technical teams.',
      },
      {
        year: 'Future',
        title: "What's Next",
        description:
          'Aiming to contribute to impactful products at scale, deepen AI systems expertise, and build technology that solves real-world problems.',
      },
    ],
  },

  skills: [
    {
      category: 'Languages',
      icon: 'code',
      items: [
        { name: 'SQL', level: 92 },
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 82 },
        { name: 'Python', level: 78 },
        { name: 'C', level: 75 },
        { name: 'C++', level: 72 },
        { name: 'HTML', level: 90 },
        { name: 'CSS', level: 85 },
      ],
    },
    {
      category: 'Frontend',
      icon: 'layout',
      items: [
        { name: 'EJS', level: 80 },
        { name: 'Responsive Design', level: 85 },
      ],
    },
    {
      category: 'Backend',
      icon: 'server',
      items: [
        { name: 'Node.js', level: 82 },
        { name: 'Express.js', level: 85 },
        { name: 'REST APIs', level: 88 },
        { name: 'Authentication', level: 82 },
        { name: 'Middleware', level: 80 },
      ],
    },
    {
      category: 'Database',
      icon: 'database',
      items: [
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 75 },
      ],
    },
    {
      category: 'Tools',
      icon: 'tool',
      items: [
        { name: 'Git & GitHub', level: 88 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 85 },
        { name: 'Vercel', level: 80 },
        { name: 'Docker', level: 60 },
      ],
    },
    {
      category: 'Core CS',
      icon: 'cpu',
      items: [
        { name: 'Data Structures', level: 80 },
        { name: 'Algorithms', level: 75 },
        { name: 'OOP', level: 85 },
        { name: 'OS Concepts', level: 70 },
        { name: 'DBMS', level: 80 },
      ],
    },
  ],

  experience: [
    {
      company: 'PWIOI LEAPX',
      role: 'Backend Developer Intern',
      duration: '2025 - Present',
      type: 'Internship',
      description:
        'Building and maintaining backend systems for production-grade applications.',
      highlights: [
        'Designed and implemented secure authentication systems with JWT and session management',
        'Architected RESTful API endpoints following best practices for scalability',
        'Built backend simulation layers for frontend testing and rapid prototyping',
        'Implemented efficient pagination systems for handling large datasets',
        'Provided frontend integration support ensuring seamless API consumption',
        'Developed modular, maintainable architecture for long-term codebase health',
      ],
    },
  ],

  featuredProject: {
    name: 'NeuroTwin',
    tagline: 'AI-Powered Digital Twin for Technical Recruitment',
    description:
      'NeuroTwin creates an intelligent digital replica of a candidate by analyzing their resume, GitHub activity, and conducting AI-powered voice interviews. Recruiters get deep, verified insights without scheduling a single call.',
    role: 'Team Lead & Full-Stack Developer',
    event: 'Brainwave 2.0 Hackathon',
    problem:
      'Traditional hiring processes are slow, biased, and fail to assess true technical depth. Recruiters spend hours screening candidates who may not match their requirements.',
    solution:
      'An AI-powered platform that creates a comprehensive digital twin of each candidate, enabling recruiters to evaluate technical skills, personality, and potential through automated analysis and AI interviews.',
    architecture:
      'Monolithic Next.js application with Gemini AI integration, GitHub API sync, voice processing pipeline, and real-time recruiter dashboard. Built with PostgreSQL + Prisma ORM for structured data management.',
    features: [
      { title: 'Resume Processing', description: 'AI-powered resume parsing and skill extraction using Gemini', icon: 'file-text' },
      { title: 'GitHub Sync', description: 'Automatic GitHub profile analysis - repos, languages, contributions', icon: 'github' },
      { title: 'Identity Verification', description: 'Multi-step verification ensuring candidate authenticity', icon: 'shield' },
      { title: 'Voice Interview', description: 'AI-conducted voice interviews with real-time processing', icon: 'mic' },
      { title: 'AI Evaluation', description: 'Comprehensive skill scoring and personality assessment', icon: 'brain' },
      { title: 'Recruiter Dashboard', description: 'Rich analytics dashboard for talent pipeline management', icon: 'bar-chart' },
    ],
    techStack: [
      'Next.js', 'React', 'Prisma', 'PostgreSQL', 'Gemini AI',
      'GitHub API', 'Voice Processing', 'Vercel',
    ],
    challenges: [
      'Integrating multiple AI services (Gemini, voice processing) with real-time performance',
      'Designing a data model that captures complex candidate profiles accurately',
      'Building a recruiter dashboard that surfaces actionable insights from raw data',
      'Managing team coordination and technical decisions under hackathon time pressure',
    ],
    impact:
      'Demonstrated at Brainwave 2.0 hackathon. Showcased how AI can fundamentally transform the recruitment pipeline by automating candidate evaluation while maintaining human-level insight quality.',
    images: [],
    liveDemo: 'https://neuro-twin-v3-jfp1x6gi2-eklavya-gond.vercel.app/',
    github: 'https://github.com/EKLAVYAGO/NeuroTwinV3',
  },

  projects: [
    {
      id: 'shopinduct',
      name: 'ShopInduct',
      role: 'Backend Developer',
      description:
        'A full-featured e-commerce backend with authentication, cart management, and product catalog integration. Built with focus on scalable architecture and secure user flows.',
      image: 'ecommerce-1.png',
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'JWT', 'REST API'],
      category: 'backend',
      features: [
        'JWT-based authentication with secure session handling',
        'Persistent cart system with server-side state management',
        'Paginated product browsing with efficient database queries',
        'Product data integration with external catalog APIs',
        'User account management with profile customization',
      ],
      liveDemo: 'https://gauravdey-sot-25.github.io/ShopInduct/',
      github: 'https://github.com/eklavyagond/ShopInduct',
    },
    {
      id: 'gym-dashboard',
      name: 'Gym Member Dashboard',
      role: 'Backend Simulation Developer',
      description:
        'A comprehensive gym management dashboard with real-time member analytics, class booking, loyalty perks, and detailed fitness tracking. Features a polished dark-mode SaaS interface.',
      image: 'gym-1.png',
      techStack: ['JavaScript', 'HTML/CSS', 'Mock APIs', 'LocalStorage', 'Chart.js'],
      category: 'fullstack',
      features: [
        'Mock API layer simulating real backend responses',
        'Real-time dashboard updates with live gym traffic',
        'Fitness analytics with session tracking and calorie data',
        'Class booking system with reservation management',
        'Loyalty perks and rewards point system',
      ],
      liveDemo: 'https://gauravdey-sot-25.github.io/Gym-Member-Dashboard/',
      github: 'https://github.com/eklavyagond/Gym-Member-Dashboard',
    },
  ],

  achievements: [
    {
      title: 'Backend Developer Intern',
      organization: 'PWIOI LEAPX',
      date: '2025',
      description:
        'Selected for a backend development internship focused on building production-grade systems.',
      icon: 'briefcase',
      type: 'career',
    },
    {
      title: 'Team Lead - Brainwave 2.0',
      organization: 'NeuroTwin Project',
      date: '2025',
      description:
        'Led a team to build an AI-powered recruitment platform at the Brainwave 2.0 hackathon.',
      icon: 'award',
      type: 'leadership',
    },
    {
      title: "RIFT'26 Coordinator",
      organization: 'College Technical Event',
      date: '2026',
      description:
        'Coordinated a major technical event, managing logistics, participants, and event execution.',
      icon: 'calendar',
      type: 'leadership',
    },
    {
      title: 'JavaScript Certification',
      organization: 'Professional Certification',
      date: '2024',
      description:
        'Earned professional certification validating JavaScript proficiency and best practices.',
      icon: 'check-circle',
      type: 'certification',
    },
    {
      title: 'NCC A Certificate',
      organization: 'National Cadet Corps',
      date: '2023',
      description:
        'Completed NCC training demonstrating discipline, leadership, and commitment.',
      icon: 'shield',
      type: 'certification',
    },
  ],
};


/* ============================================================
   SECTION 2: SVG ICON SYSTEM
   Each icon is a 24×24 stroke-based SVG using currentColor.
   ============================================================ */

const ICONS = {
  github:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',

  linkedin:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',

  vercel:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 20 2 20"/></svg>',

  mail:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',

  phone:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',

  briefcase:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',

  users:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',

  award:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',

  cpu:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',

  folder:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',

  zap:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',

  layers:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',

  code:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',

  layout:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',

  server:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',

  database:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',

  tool:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',

  'file-text':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',

  shield:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',

  mic:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',

  brain:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A5.5 5.5 0 0 0 5 5.96V6a5.5 5.5 0 0 0 0 11h.5a5 5 0 0 0 4 2v3"/><path d="M14.5 2A5.5 5.5 0 0 1 19 5.96V6a5.5 5.5 0 0 1 0 11h-.5a5 5 0 0 1-4 2v3"/><path d="M8 10h8"/><path d="M8 14h8"/></svg>',

  'bar-chart':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',

  calendar:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',

  'check-circle':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',

  'arrow-up':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',

  'arrow-right':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',

  sun:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',

  moon:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',

  menu:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',

  x:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',

  search:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',

  'external-link':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',

  'chevron-down':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',

  'map-pin':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',

  star:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',

  heart:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>',

  globe:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',

  terminal:
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',

  'git-branch':
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
};

/**
 * Helper – return an icon's SVG string or empty string when missing.
 * @param {string} name – key in the ICONS map
 * @returns {string}
 */
function icon(name) {
  return ICONS[name] || '';
}


/* ============================================================
   SECTION 3: RENDERING FUNCTIONS
   Each function creates HTML from PORTFOLIO_DATA and injects
   it into the corresponding container element.
   ============================================================ */

/* ---------- 3-1  Loader ---------- */
function renderLoader() {
  const el = document.getElementById('loader');
  if (!el) return;

  const { name, role } = PORTFOLIO_DATA.personal;

  el.innerHTML = `
    <div class="loader-content">
      <div class="loader-name">${name}</div>
      <div class="loader-subtitle">${role}</div>
      <div class="loader-bar"><div class="loader-bar-fill"></div></div>
    </div>
  `;

  // Animate loader bar, then hide
  const fill = el.querySelector('.loader-bar-fill');
  if (fill) {
    requestAnimationFrame(() => {
      fill.style.width = '100%';
    });
  }

  setTimeout(() => {
    el.classList.add('loader-hidden');
    document.body.classList.add('loaded');
    setTimeout(() => {
      el.style.display = 'none';
    }, 500);
  }, 1500);
}


/* ---------- 3-2  Scroll Progress ---------- */
function renderScrollProgress() {
  const el = document.getElementById('scroll-progress');
  if (!el) return;
  el.innerHTML = '<div class="scroll-progress-fill" id="scroll-progress-fill"></div>';
}


/* ---------- 3-3  Navigation ---------- */
function renderNavigation() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const { navLinks, personal } = PORTFOLIO_DATA;
  const isLight = document.body.classList.contains('light-mode');

  nav.innerHTML = `
    <div class="nav-container">
      <a href="#hero" class="nav-brand" aria-label="Home">
        <span class="brand-bracket">&lt;</span>${personal.name.split(' ')[0]}<span class="brand-bracket">/&gt;</span>
      </a>
      <ul class="nav-menu">
        ${navLinks
          .map(
            (link) =>
              `<li><a href="${link.href}" class="nav-link" aria-label="${link.name}">${link.name}</a></li>`
          )
          .join('')}
      </ul>
      <div class="nav-actions">
        <button class="theme-toggle" id="theme-toggle" aria-label="Toggle colour theme">
          ${isLight ? icon('sun') : icon('moon')}
        </button>
        <button class="nav-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
          <span class="toggle-icon">${icon('menu')}</span>
        </button>
      </div>
    </div>
  `;
}


/* ---------- 3-4  Hero ---------- */
function renderHero() {
  const el = document.getElementById('hero');
  if (!el) return;

  const { name, description, image, resume } = PORTFOLIO_DATA.personal;

  el.innerHTML = `
    <div class="hero-container">
      <div class="hero-content reveal">
        <p class="hero-greeting">Hello, I'm</p>
        <h1 class="hero-name">${name}</h1>
        <h2 class="hero-typing">
          <span class="typing-text" id="typing-text"></span>
          <span class="typing-cursor">|</span>
        </h2>
        <p class="hero-description">${description}</p>
        <div class="hero-cta">
          <a href="#projects" class="btn btn-primary" aria-label="View projects">
            <span>View Projects</span>${icon('arrow-right')}
          </a>
          <button class="btn btn-outline" id="download-resume-btn" aria-label="Download resume">
            <span>Download Resume</span>${icon('external-link')}
          </button>
          <a href="#contact" class="btn btn-text" aria-label="Contact me">
            <span>Contact Me</span>${icon('arrow-right')}
          </a>
        </div>
        <div class="hero-socials">
          ${PORTFOLIO_DATA.socialLinks
            .map(
              (s) =>
                `<a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${s.name}">${icon(s.icon)}</a>`
            )
            .join('')}
        </div>
      </div>
      <div class="hero-image reveal">
        <div class="hero-image-wrapper">
          <div class="hero-image-bg"></div>
          <img src="${image}" alt="${name}" class="hero-profile-img" loading="eager" onerror="this.style.display='none'" />
        </div>
      </div>
    </div>
    <a href="#trust-bar" class="hero-scroll-indicator" aria-label="Scroll down">
      ${icon('chevron-down')}
    </a>
  `;
}


/* ---------- 3-5  Trust Bar ---------- */
function renderTrustBar() {
  const el = document.getElementById('trust-bar');
  if (!el) return;

  el.innerHTML = `
    <div class="trust-bar-container reveal">
      ${PORTFOLIO_DATA.trustBar
        .map(
          (item) => `
        <div class="trust-item">
          <span class="trust-icon">${icon(item.icon)}</span>
          <span class="trust-text">${item.text}</span>
        </div>`
        )
        .join('')}
    </div>
  `;
}


/* ---------- 3-6  Stats ---------- */
function renderStats() {
  const el = document.getElementById('stats');
  if (!el) return;

  el.innerHTML = `
    <div class="stats-grid">
      ${PORTFOLIO_DATA.stats
        .map(
          (s) => `
        <div class="stat-card reveal">
          <div class="stat-icon">${icon(s.icon)}</div>
          <div class="stat-value">
            <span class="stat-number" data-target="${s.value}">0</span>${s.suffix}
          </div>
          <div class="stat-label">${s.label}</div>
        </div>`
        )
        .join('')}
    </div>
  `;
}


/* ---------- 3-7  About ---------- */
function renderAbout() {
  const el = document.getElementById('about');
  if (!el) return;

  const { story, timeline } = PORTFOLIO_DATA.about;

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">About Me</h2>
      <p class="section-subtitle">My journey so far</p>
    </div>
    <div class="about-content">
      <div class="about-story reveal">
        <p>${story}</p>
      </div>
      <div class="about-timeline">
        ${timeline
          .map(
            (t, i) => `
          <div class="timeline-item reveal" style="transition-delay:${i * 100}ms">
            <div class="timeline-marker">
              <span class="timeline-year">${t.year}</span>
            </div>
            <div class="timeline-content">
              <h3>${t.title}</h3>
              <p>${t.description}</p>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}


/* ---------- 3-8  Skills ---------- */
function renderSkills() {
  const el = document.getElementById('skills');
  if (!el) return;

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">Skills & Technologies</h2>
      <p class="section-subtitle">Tools I work with</p>
    </div>
    <div class="skills-grid">
      ${PORTFOLIO_DATA.skills
        .map(
          (cat, ci) => `
        <div class="skill-category reveal" style="transition-delay:${ci * 80}ms">
          <div class="skill-category-header">
            <span class="skill-category-icon">${icon(cat.icon)}</span>
            <h3 class="skill-category-title">${cat.category}</h3>
          </div>
          <div class="skill-items">
            ${cat.items
              .map(
                (item) => `
              <div class="skill-badge">
                <span class="skill-name">${item.name}</span>
                <div class="skill-bar">
                  <div class="skill-bar-fill" data-level="${item.level}" style="width:0%"></div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}


/* ---------- 3-9  Experience ---------- */
function renderExperience() {
  const el = document.getElementById('experience');
  if (!el) return;

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">Experience</h2>
      <p class="section-subtitle">Professional journey</p>
    </div>
    <div class="experience-timeline">
      ${PORTFOLIO_DATA.experience
        .map(
          (exp) => `
        <div class="experience-card reveal">
          <div class="experience-header">
            <div class="experience-meta">
              <h3 class="experience-role">${exp.role}</h3>
              <p class="experience-company">${exp.company}</p>
            </div>
            <div class="experience-info">
              <span class="experience-duration">${exp.duration}</span>
              <span class="experience-type">${exp.type}</span>
            </div>
          </div>
          <p class="experience-description">${exp.description}</p>
          <ul class="experience-highlights">
            ${exp.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </div>`
        )
        .join('')}
    </div>
  `;
}


/* ---------- 3-10  Featured Project ---------- */
function renderFeaturedProject() {
  const el = document.getElementById('featured-project');
  if (!el) return;

  const fp = PORTFOLIO_DATA.featuredProject;

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">Featured Project</h2>
      <p class="section-subtitle">Deep-dive case study</p>
    </div>

    <div class="featured-hero reveal">
      <span class="featured-badge">${icon('star')} Featured — ${fp.event}</span>
      <h3 class="featured-name">${fp.name}</h3>
      <p class="featured-tagline">${fp.tagline}</p>
      <p class="featured-role">${icon('users')} ${fp.role}</p>
    </div>

    <p class="featured-description reveal">${fp.description}</p>

    <div class="featured-cards">
      <div class="featured-card reveal">
        <h4>${icon('zap')} The Problem</h4>
        <p>${fp.problem}</p>
      </div>
      <div class="featured-card reveal">
        <h4>${icon('check-circle')} The Solution</h4>
        <p>${fp.solution}</p>
      </div>
      <div class="featured-card reveal">
        <h4>${icon('server')} Architecture</h4>
        <p>${fp.architecture}</p>
      </div>
    </div>

    <div class="featured-features reveal">
      <h4 class="featured-section-title">Key Features</h4>
      <div class="features-grid">
        ${fp.features
          .map(
            (f) => `
          <div class="feature-item">
            <span class="feature-icon">${icon(f.icon)}</span>
            <h5>${f.title}</h5>
            <p>${f.description}</p>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="featured-tech reveal">
      <h4 class="featured-section-title">Tech Stack</h4>
      <div class="tech-pills">
        ${fp.techStack.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
      </div>
    </div>

    <div class="featured-challenges reveal">
      <h4 class="featured-section-title">Challenges</h4>
      <ul class="challenges-list">
        ${fp.challenges.map((c) => `<li>${c}</li>`).join('')}
      </ul>
    </div>

    <div class="featured-impact reveal">
      <h4>${icon('globe')} Impact</h4>
      <p>${fp.impact}</p>
    </div>

    <div class="featured-cta reveal">
      ${
        fp.liveDemo
          ? `<a href="${fp.liveDemo}" class="btn btn-primary" target="_blank" rel="noopener noreferrer" aria-label="Live Demo">${icon('external-link')} Live Demo</a>`
          : ''
      }
      ${
        fp.github
          ? `<a href="${fp.github}" class="btn btn-outline" target="_blank" rel="noopener noreferrer" aria-label="GitHub repo">${icon('github')} View Code</a>`
          : ''
      }
    </div>
  `;
}


/* ---------- 3-11  Projects ---------- */
function renderProjects() {
  const el = document.getElementById('projects');
  if (!el) return;

  const projects = PORTFOLIO_DATA.projects;
  const categories = ['all', ...new Set(projects.map((p) => p.category))];

  // Friendly labels for categories
  const categoryLabels = { all: 'All', backend: 'Backend', fullstack: 'Full Stack' };

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">Projects</h2>
      <p class="section-subtitle">Projects I worked upon</p>
    </div>

    <div class="projects-toolbar reveal">
      <div class="project-search-wrap" id="project-search">
        <span class="search-icon">${icon('search')}</span>
        <input
          type="text"
          class="project-search"
          id="project-search-input"
          placeholder="Search projects…"
          aria-label="Search projects"
        />
      </div>
      <div class="project-filters" id="project-filters">
        ${categories
          .map(
            (c) =>
              `<button class="filter-btn${c === 'all' ? ' active' : ''}" data-filter="${c}" aria-label="Filter ${categoryLabels[c] || c}">${categoryLabels[c] || c}</button>`
          )
          .join('')}
      </div>
    </div>

    <div class="projects-grid" id="projects-grid">
      ${projects.map((p) => projectCardHTML(p)).join('')}
    </div>
  `;
}

/**
 * Build a single project card's HTML.
 */
function projectCardHTML(p) {
  return `
    <div class="project-card reveal" data-category="${p.category}" data-id="${p.id}">
      <div class="project-image">
        <img
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.parentElement.classList.add('img-fallback'); this.style.display='none';"
        />
        <div class="project-overlay">
          <div class="project-overlay-buttons">
            ${
              p.liveDemo && p.liveDemo !== '#'
                ? `<a href="${p.liveDemo}" class="btn btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Live demo">${icon('external-link')} Demo</a>`
                : ''
            }
            <a href="${p.github}" class="btn btn-sm" target="_blank" rel="noopener noreferrer" aria-label="Source code">${icon('github')} Code</a>
          </div>
        </div>
      </div>
      <div class="project-body">
        <h3 class="project-name">${p.name}</h3>
        <p class="project-role">${p.role}</p>
        <p class="project-desc">${p.description}</p>
        <div class="project-tech">
          ${p.techStack.map((t) => `<span class="tech-pill small">${t}</span>`).join('')}
        </div>
        <ul class="project-features">
          ${p.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}


/* ---------- 3-12  Achievements ---------- */
function renderAchievements() {
  const el = document.getElementById('achievements');
  if (!el) return;

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">Achievements</h2>
      <p class="section-subtitle">Milestones along the way</p>
    </div>
    <div class="achievements-timeline">
      ${PORTFOLIO_DATA.achievements
        .map(
          (a, i) => `
        <div class="achievement-card reveal" style="transition-delay:${i * 100}ms" data-type="${a.type}">
          <div class="achievement-icon">${icon(a.icon)}</div>
          <div class="achievement-body">
            <span class="achievement-date">${a.date}</span>
            <h3 class="achievement-title">${a.title}</h3>
            <p class="achievement-org">${a.organization}</p>
            <p class="achievement-desc">${a.description}</p>
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}


/* ---------- 3-13  Contact ---------- */
function renderContact() {
  const el = document.getElementById('contact');
  if (!el) return;

  const { email, phone, location } = PORTFOLIO_DATA.personal;

  el.innerHTML = `
    <div class="section-header reveal">
      <h2 class="section-title">Get In Touch</h2>
      <p class="section-subtitle">Let's work together</p>
    </div>
    <div class="contact-container">
      <div class="contact-info reveal">
        <h3>Contact Information</h3>
        <p>Feel free to reach out for collaborations, opportunities, or just a friendly chat.</p>
        <div class="contact-details">
          <div class="contact-item">
            <span class="contact-item-icon">${icon('mail')}</span>
            <div>
              <span class="contact-item-label">Email</span>
              <a href="mailto:${email}">${email}</a>
            </div>
          </div>
          <div class="contact-item">
            <span class="contact-item-icon">${icon('phone')}</span>
            <div>
              <span class="contact-item-label">Phone</span>
              <span>${phone}</span>
            </div>
          </div>
          <div class="contact-item">
            <span class="contact-item-icon">${icon('map-pin')}</span>
            <div>
              <span class="contact-item-label">Location</span>
              <span>${location}</span>
            </div>
          </div>
        </div>
        <div class="contact-socials">
          ${PORTFOLIO_DATA.socialLinks
            .map(
              (s) =>
                `<a href="${s.url}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${s.name}">${icon(s.icon)}</a>`
            )
            .join('')}
        </div>
      </div>

      <form class="contact-form reveal" id="contact-form" novalidate>
        <div class="form-group">
          <label for="cf-name">Name</label>
          <input type="text" id="cf-name" name="name" placeholder="Your name" required />
          <span class="form-error" id="cf-name-error"></span>
        </div>
        <div class="form-group">
          <label for="cf-email">Email</label>
          <input type="email" id="cf-email" name="email" placeholder="your@email.com" required />
          <span class="form-error" id="cf-email-error"></span>
        </div>
        <div class="form-group">
          <label for="cf-subject">Subject</label>
          <input type="text" id="cf-subject" name="subject" placeholder="Subject" required />
          <span class="form-error" id="cf-subject-error"></span>
        </div>
        <div class="form-group">
          <label for="cf-message">Message</label>
          <textarea id="cf-message" name="message" rows="5" placeholder="Your message…" required></textarea>
          <span class="form-error" id="cf-message-error"></span>
        </div>
        <button type="submit" class="btn btn-primary btn-submit" aria-label="Send message">
          <span>Send Message</span>${icon('arrow-right')}
        </button>
      </form>
    </div>
  `;
}


/* ---------- 3-14  Footer ---------- */
function renderFooter() {
  const el = document.getElementById('footer');
  if (!el) return;

  const { name } = PORTFOLIO_DATA.personal;
  const year = new Date().getFullYear();

  el.innerHTML = `
    <div class="footer-main">
      <div class="footer-brand">
        <a href="#hero" class="footer-logo">
          <span class="brand-bracket">&lt;</span>${name.split(' ')[0]}<span class="brand-bracket">/&gt;</span>
        </a>
        <p class="footer-tagline">${PORTFOLIO_DATA.personal.tagline}</p>
      </div>
      <div class="footer-links">
        <h4>Links</h4>
        <ul>
          ${PORTFOLIO_DATA.navLinks.map((l) => `<li><a href="${l.href}">${l.name}</a></li>`).join('')}
        </ul>
      </div>
      <div class="footer-social">
        <h4>Connect</h4>
        <div class="footer-social-icons">
          ${PORTFOLIO_DATA.socialLinks
            .map(
              (s) =>
                `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}">${icon(s.icon)}</a>`
            )
            .join('')}
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${year} ${name}. All rights reserved.</p>
      <p class="footer-made">Made with ${icon('heart')} and vanilla JS</p>
    </div>
  `;
}


/* ---------- 3-15  Back To Top ---------- */
function renderBackToTop() {
  const el = document.getElementById('back-to-top');
  if (!el) return;

  el.innerHTML = icon('arrow-up');
  el.setAttribute('aria-label', 'Back to top');
}


/* ============================================================
   SECTION 4: INTERACTION HANDLERS
   ============================================================ */

/* ---------- 4-1  Typing Effect ---------- */
function initTypingEffect() {
  const textEl = document.getElementById('typing-text');
  if (!textEl) return;

  const texts = PORTFOLIO_DATA.typingTexts;
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const current = texts[textIndex];

    if (isDeleting) {
      charIndex--;
      textEl.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      textEl.textContent = current.substring(0, charIndex);
    }

    // Variable speed for natural feel
    let delay;
    if (isDeleting) {
      delay = 35 + Math.random() * 30; // 35-65 ms
    } else {
      delay = 65 + Math.random() * 40; // 65-105 ms
    }

    if (!isDeleting && charIndex === current.length) {
      delay = 2000; // pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 400; // brief pause before next word
    }

    setTimeout(tick, delay);
  }

  // Start after a small initial delay
  setTimeout(tick, 600);
}


/* ---------- 4-2  Animated Counters ---------- */
function initAnimatedCounters() {
  const numbers = document.querySelectorAll('.stat-number');
  if (!numbers.length) return;

  // Ease-out quart
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.animated) return;
        el.dataset.animated = 'true';

        const target = parseInt(el.dataset.target, 10);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const value = Math.round(easeOutQuart(progress) * target);
          el.textContent = value;

          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  numbers.forEach((n) => observer.observe(n));
}


/* ---------- 4-3  Scroll Reveal ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');

          // Stagger direct children that have .reveal-child class
          const children = entry.target.querySelectorAll('.reveal-child');
          children.forEach((child, i) => {
            child.style.transitionDelay = `${i * 80}ms`;
            child.classList.add('active');
          });

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));

  // Also animate skill bars when visible
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if (skillBars.length) {
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const level = bar.dataset.level;
            requestAnimationFrame(() => {
              bar.style.width = level + '%';
            });
            skillObserver.unobserve(bar);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillBars.forEach((bar) => skillObserver.observe(bar));
  }
}


/* ---------- 4-4  Theme Toggle ---------- */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  // Load saved preference
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    btn.innerHTML = icon('sun');
  } else {
    document.body.classList.remove('light-mode');
    btn.innerHTML = icon('moon');
  }

  btn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    btn.innerHTML = isLight ? icon('sun') : icon('moon');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}


/* ---------- 4-5  Navigation ---------- */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = navbar ? navbar.querySelector('.nav-toggle') : null;
  const navMenu = navbar ? navbar.querySelector('.nav-menu') : null;

  if (!navbar) return;

  // Smooth scroll for nav links (delegated)
  navbar.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }

    // Close mobile menu on click
    if (navMenu && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      if (navToggle) {
        navToggle.querySelector('.toggle-icon').innerHTML = icon('menu');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Mobile toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.querySelector('.toggle-icon').innerHTML = isOpen
        ? icon('x')
        : icon('menu');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Add .scrolled class on scroll
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          navbar.classList.toggle('scrolled', window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  // Active link tracking via IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const navLinks = navbar.querySelectorAll('.nav-link');

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${id}`
              );
            });
          }
        });
      },
      { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
    );

    sections.forEach((s) => sectionObserver.observe(s));
  }
}


/* ---------- 4-6  Resume Download ---------- */
function initResumeDownload() {
  const btn = document.getElementById('download-resume-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = PORTFOLIO_DATA.personal.resume;
    link.download = 'Eklavya_Gond_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}


/* ---------- 4-7  Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Validate a single field. Returns true when valid.
   */
  function validateField(input) {
    const errorEl = document.getElementById(`${input.id}-error`);
    let msg = '';

    if (!input.value.trim()) {
      msg = 'This field is required.';
    } else if (input.type === 'email' && !EMAIL_RE.test(input.value.trim())) {
      msg = 'Please enter a valid email address.';
    }

    if (errorEl) errorEl.textContent = msg;
    input.classList.toggle('invalid', !!msg);
    return !msg;
  }

  // Live validation on blur
  form.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) validateField(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll('input, textarea');
    let allValid = true;

    inputs.forEach((input) => {
      if (!validateField(input)) allValid = false;
    });

    if (!allValid) return;

    // Collect form data
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const subject = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    // Build mailto link with pre-filled data
    const mailTo = PORTFOLIO_DATA.personal.email;
    const mailSubject = encodeURIComponent(subject);
    const mailBody = encodeURIComponent(
      `Hi Eklavya,\n\n${message}\n\n— ${name}\n${email}`
    );
    const mailtoLink = `mailto:${mailTo}?subject=${mailSubject}&body=${mailBody}`;

    // Open Gmail / mail client
    window.open(mailtoLink, '_blank');

    // Show success state
    form.innerHTML = `
      <div class="form-success">
        <div class="success-checkmark">
          ${icon('check-circle')}
        </div>
        <h3>Opening your email client!</h3>
        <p>Your message has been pre-filled. Just hit Send in your email app.</p>
      </div>
    `;
    form.classList.add('submitted');
  });
}


/* ---------- 4-7  Project Filter & Search ---------- */
function initProjectFilter() {
  const searchInput = document.getElementById('project-search-input');
  const filtersContainer = document.getElementById('project-filters');
  const grid = document.getElementById('projects-grid');

  if (!grid) return;

  let activeFilter = 'all';
  let searchTerm = '';

  /**
   * Apply both filter and search, then show/hide cards.
   */
  function applyFilters() {
    const cards = grid.querySelectorAll('.project-card');
    const query = searchTerm.toLowerCase();

    cards.forEach((card) => {
      const cat = card.dataset.category;
      const matchesFilter = activeFilter === 'all' || cat === activeFilter;

      const text = card.textContent.toLowerCase();
      const matchesSearch = !query || text.includes(query);

      const visible = matchesFilter && matchesSearch;
      card.style.display = visible ? '' : 'none';
      card.classList.toggle('hidden', !visible);
    });
  }

  // Filter buttons (delegated)
  if (filtersContainer) {
    filtersContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;

      filtersContainer
        .querySelectorAll('.filter-btn')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      applyFilters();
    });
  }

  // Search (debounced 300 ms)
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchTerm = searchInput.value;
        applyFilters();
      }, 300);
    });
  }
}


/* ---------- 4-8  Scroll Progress ---------- */
function initScrollProgress() {
  const fill = document.getElementById('scroll-progress-fill');
  if (!fill) return;

  let ticking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          fill.style.width = pct + '%';
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}


/* ---------- 4-9  Back To Top ---------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  let ticking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          btn.classList.toggle('visible', window.scrollY > 500);
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ---------- 4-10  Lazy Images ---------- */
function initLazyImages() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.addEventListener(
            'load',
            () => {
              img.classList.add('loaded');
            },
            { once: true }
          );
          observer.unobserve(img);
        }
      });
    },
    { rootMargin: '200px' }
  );

  images.forEach((img) => observer.observe(img));
}


/* ---------- 4-11  Keyboard Accessibility ---------- */
function initKeyboardAccessibility() {
  // Add a skip-to-content link if one doesn't already exist
  if (!document.getElementById('skip-to-content')) {
    const skip = document.createElement('a');
    skip.id = 'skip-to-content';
    skip.href = '#hero';
    skip.className = 'skip-link';
    skip.textContent = 'Skip to content';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  // Escape key closes mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const navMenu = document.querySelector('.nav-menu.open');
      const navToggle = document.querySelector('.nav-toggle');
      if (navMenu) {
        navMenu.classList.remove('open');
        if (navToggle) {
          navToggle.querySelector('.toggle-icon').innerHTML = icon('menu');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.focus();
        }
      }
    }
  });

  // Trap focus inside mobile menu when open
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu) {
    navMenu.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      if (!navMenu.classList.contains('open')) return;

      const focusable = navMenu.querySelectorAll('a, button');
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }
}


/* ============================================================
   SECTION 5: INITIALIZATION
   Orchestrate rendering and interaction setup on DOMContentLoaded.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Render all sections ──
  renderLoader();
  renderScrollProgress();
  renderNavigation();
  renderHero();
  renderTrustBar();
  renderStats();
  renderAbout();
  renderSkills();
  renderExperience();
  renderFeaturedProject();
  renderProjects();
  renderAchievements();
  renderContact();
  renderFooter();
  renderBackToTop();

  // ── Initialize interactions ──
  initTypingEffect();
  initAnimatedCounters();
  initScrollReveal();
  initThemeToggle();
  initNavigation();
  initResumeDownload();
  initContactForm();
  initProjectFilter();
  initScrollProgress();
  initBackToTop();
  initLazyImages();
  initKeyboardAccessibility();
});
