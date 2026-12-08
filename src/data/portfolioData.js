export const personalInfo = {
  name: 'Missaoui Mourad',
  title: 'Computer Engineering Student · Full-Stack Developer',
  phone: '+216 96 084 471',
  email: 'Missaoui.Mourad@esprit.tn',
  location: 'Ariana, Tunisia',
  summary:
    '3rd-year Computer Engineering student at ESPRIT (2026/2027). I design full-stack web applications from API to UI, with a growing focus on applied AI and the semantic web. Four internships and several team projects.',
  profile: [
    'Student in Computer Engineering — ESPRIT',
    '3rd year Engineering Cycle (2026/2027)',
    'Scientific Baccalaureate (2022)',
    'Ariana, Tunisia · Age 23',
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'Fluent' },
    { name: 'English', level: 'Fluent' },
  ],
  certification: {
    name: 'AWS Academy Graduate — Cloud Foundations',
    detail: '20 h · Nov. 2026',
  },
}

export const experiences = [
  {
    role: 'Full-Stack Internship',
    company: 'Ooredoo Tunisia',
    period: 'June – Aug 2026',
    points: [
      'Designed an omnichannel e-commerce platform (web, mobile & REST API) for online and in-store purchases',
      'Backend Node.js / Express / MongoDB: JWT auth, products, cart, orders and payments',
      'Next.js / React web interfaces and Expo / React Native mobile app',
      'Stripe payment integration and QR Code scanning for in-store shopping',
    ],
    technologies: [
      'TypeScript',
      'Next.js',
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Expo',
      'React Native',
      'Stripe',
    ],
  },
  {
    role: 'Full-Stack Internship',
    company: 'Ooredoo Tunisia',
    period: 'June – Aug 2025',
    points: [
      'Transaction management and verification platform',
      'REST API with Node.js / Express and React.js frontend, MySQL database',
      'Secure LDAP authentication',
      'Client & Admin spaces for management, supervision and history',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MySQL', 'LDAP', 'Git'],
  },
  {
    role: 'Full-Stack Internship',
    company: 'SITEM Paris',
    period: 'July – Aug 2024',
    points: [
      'Delivery web application with React.js and Node.js',
      'Firebase Authentication & Firestore with real-time data',
      'Responsive UI/UX',
    ],
    technologies: ['React', 'Node.js', 'Firebase'],
  },
  {
    role: 'C++ Internship',
    company: 'ABBK PhysicsWorks',
    period: 'July – Aug 2023',
    points: [
      'Introductory software development internship in C++',
      'Object-oriented programming and desktop application basics',
    ],
    technologies: ['C++'],
  },
]

export const personalProjects = [
  {
    name: 'Idevia — From an idea to a structured project',
    points: [
      'Three steps on the same workspace: data, interface, presentation',
      'Structured Gemini generation: mind map, actors, user stories, UML, database and backlog',
      'Interactive SVG mind map (zoom, pan, collapse) and interface preview via v0',
      'Gamma deck: brief, in-page player, PPTX, PDF, Markdown and archive export',
      'Google sign-in (Firebase), project history and API keys stored in the profile',
    ],
    technologies: ['React', 'Vite', 'FastAPI', 'Gemini', 'Firebase'],
    links: [
      { label: 'Try it here', href: '#idevia-test', external: false },
      { label: 'Live', href: 'https://idevia.missaoui-mourad.workers.dev/' },
      { label: 'GitHub', href: 'https://github.com/mouradmissa/IDEVIA' },
    ],
  },
]

export const projects = [
  {
    name: 'Shop-Edoo — Omnichannel E-commerce (Ooredoo)',
    points: [
      'Web + API + mobile: Next.js, Express, MongoDB, Expo',
      'Full sales cycle: catalog, cart, checkout, payments, order tracking',
      'QR scan in-store, Stripe checkout, digital receipts',
      'Multi-role dashboards: admin, manager, cashier, delivery',
      'JWT security, bcrypt, RBAC and input validation',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Express',
      'MongoDB',
      'Expo',
      'Stripe',
      'Tailwind CSS',
    ],
    links: [
      { label: 'Try it here', href: '#shopedoo-test', external: false },
      { label: 'Live', href: 'https://shopedoo-web.onrender.com/' },
    ],
    embed: {
      id: 'shopedoo-test',
      url: 'https://shopedoo-web.onrender.com/',
      title: 'Try Shop-Edoo',
      text: 'The shop is embedded here. Browse the catalog, the cart and checkout. For a full screen, open the site in a new tab.',
      open: 'Open in a new tab',
      loading: 'Loading Shop-Edoo…',
      frameTitle: 'Shop-Edoo test interface',
    },
  },
  {
    name: 'SmartSite — Construction Management System',
    points: [
      'Real-time construction monitoring',
      'AI risk detection',
      'Dashboard analytics',
      'Docker + CI/CD Jenkins',
    ],
    technologies: ['React', 'Node.js', 'Docker', 'Jenkins', 'MongoDB', 'Kubernetes'],
  },
  {
    name: 'ML Decision System',
    points: [
      'ML models: KNN, Decision Tree, Random Forest',
      'Prediction system (risk, priority, progress)',
      'Flask web app with real-time interface',
    ],
    technologies: ['Python', 'Flask', 'Scikit-learn', 'Pandas'],
  },
  {
    name: 'Other Projects',
    points: [
      'Java desktop application (FabLab management)',
      'Symfony AI web system (face recognition, chatbot)',
      'Tunisia tourism dynamic website (PHP, JS)',
    ],
    technologies: ['Java', 'Symfony', 'PHP', 'JavaScript'],
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'SQL'],
  },
  {
    title: 'Web & frameworks',
    skills: [
      'React.js',
      'Next.js',
      'Angular',
      'Node.js',
      'NestJS',
      'Express.js',
      'Django',
      'FastAPI',
      'Laravel',
      'Symfony',
      'Flask',
      'Firebase',
      'Tailwind CSS',
      'HTML/CSS',
    ],
  },
  {
    title: 'AI & Data',
    skills: ['Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 'Gemini'],
  },
  {
    title: 'Semantic Web',
    skills: ['OWL', 'SPARQL', 'Protégé', 'rdflib'],
  },
  {
    title: 'DevOps & Cloud',
    skills: ['Docker', 'Jenkins', 'Kubernetes', 'Git/GitHub', 'Linux', 'AWS'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MongoDB', 'Oracle', 'Firestore'],
  },
]
