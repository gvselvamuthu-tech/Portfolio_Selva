/**
 * Central portfolio data - populated from Selvamuthu V's dev-verse portfolio.
 * Data source: D:\project my\DEV_VERSE\dev-verse\src\config.js (unchanged).
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Selvamuthu V',
  displayName: 'Selvamuthu V',
  firstName: 'SELVAMUTHU',
  seriesTag: 'THE SERIES',
  originalLabel: 'A SELVAMUTHU ORIGINAL',
  role: 'Aspiring Full Stack Developer',
  tagline: ['Full-Stack Developer', 'B.Tech IT', 'Builder'],
  intro:
    'B.Tech Information Technology student at Excel Engineering College (CGPA 8.1). I build practical web apps, AI-powered tools, and IoT systems with Java, Python, and modern web technologies - always learning, always shipping.',
  location: 'Near Kanchipuram, Tamil Nadu, India',
  email: 'gvselvamuthu@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/gvselvamuthu-it',
    github: 'https://github.com/gvselvamuthu-tech',
  },
  resumePdf: '/resume/Selvamuthu_V_Resume.pdf',
  portrait: {
    src: '/assets/profile.png',
    srcSet: '/assets/profile.png 720w',
    alt: 'Portrait of Selvamuthu V',
  },
  interests: ['Full Stack Development', 'AI / ML', 'IoT & Smart Systems'],
};

export const education = [
  {
    school: 'Excel Engineering College',
    place: 'Komarapalayam, Tamil Nadu',
    degree: 'Bachelor of Technology (B.Tech) - Information Technology',
    period: '2025 - 2029',
    score: 'First Year CGPA 8.1',
  },
];

export const experience = [
  {
    company: 'Tech Vedhu',
    role: 'Python Full Stack Development Intern',
    place: 'Remote / India',
    period: '06 Aug 2026 - 07 Sep 2026',
    points: [
      'Completed internship training in Python Full Stack Development (Certificate: TV-20261126-2301).',
      'Built hands-on web application features and practiced end-to-end development workflows.',
      'Applied Python, web fundamentals, and problem-solving across real project tasks.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  demo?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
  image?: string;
};

export const projects: Project[] = [
  {
    id: 'lifedrops',
    title: 'LifeDrops',
    year: '2026',
    genre: 'Web App / HealthTech',
    logline: 'A blood donation coordination platform connecting donors, receivers and volunteers with smart matching and admin review.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Geolocation API', 'Vercel'],
    build: [
      'Built a responsive blood donation coordination platform that connects donors, receivers and volunteers with blood-group search, 90-day cooldown checks, and health screening.',
      'Implemented donor registration, medical certificate upload/review workflow, in-app notifications for matching donors, and an admin dashboard for verification and record management.',
    ],
    features: [
      'Donor registration with 90-day cooldown tracking',
      'Health screening & certificate verify/reject workflow',
      'Blood requests with urgency levels and donor notifications',
      'Find donors by blood group & area with approximate distance',
      'Admin dashboard with donor detail panel',
      'Responsive UI with XSS-safe rendering',
    ],
    metrics: [
      { value: '3', label: 'roles: donor, receiver, volunteer' },
      { value: '90d', label: 'donation cooldown tracking' },
      { value: '2 MB', label: 'certificate upload support' },
      { value: 'Live', label: 'deployed on Vercel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/Life_Drops',
    demo: 'https://life-drops-one.vercel.app/',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'flow',
    image: '/images/projects/lifedrops.png',
  },
  {
    id: 'sv-home-baking',
    title: 'SV Home Baking',
    year: '2026',
    genre: 'Client Website / Home Bakery',
    logline: 'A live, mobile-first website for a Chennai home bakery — browse real bakes, build an order request and send it straight to WhatsApp.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'WhatsApp Click-to-Chat', 'Vercel'],
    build: [
      'Built and deployed a mobile-first website for SV Home Baking, a home bakery in Chennai, with a searchable catalogue of 13 real bakes across 4 categories, an 8-photo gallery and a central config/data layer the owner can edit.',
      'Implemented a validated order-request dialog that builds a URL-encoded wa.me message for WhatsApp (no backend, no cart, no stored customer data), star-rating feedback via WhatsApp, strict CSP security headers and self-hosted fonts.',
    ],
    features: [
      'Searchable cake catalogue with category filters and "Price on request" labels',
      'Order form with required, phone, future-date and delivery-address validation',
      'URL-encoded WhatsApp message built for the customer to review and send',
      '1–5 star feedback sent via WhatsApp (no fake or auto-published reviews)',
      'Mobile-first layout verified at 360, 390, 768 and 1440 px',
      'Sticky bottom navigation plus quick WhatsApp and call actions',
      'Strict CSP, security headers and zero inline style attributes',
      'Self-hosted fonts, local WebP photos and no third-party trackers',
    ],
    metrics: [
      { value: '13', label: 'menu items across 4 categories' },
      { value: '51', label: 'automated tests passing' },
      { value: '100', label: 'Lighthouse accessibility, best practices & SEO' },
      { value: 'Live', label: 'deployed on Vercel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/sv-home-baking-website',
    demo: 'https://sv-home-baking-website.vercel.app/',
    palette: { from: '#2a0d17', via: '#b8325c', to: '#12090c', accent: '#ff9bb5' },
    motif: 'shield',
    image: '/images/projects/sv-home-baking.png',
  },
  {
    id: 'learnlytics-ai',
    title: 'Learnlytics AI',
    year: '2026',
    genre: 'AI / EdTech / Full-Stack',
    logline: 'A student performance analytics platform with explainable early-warning screening and actionable support recommendations.',
    stack: ['Next.js 16', 'React', 'TypeScript', 'FastAPI', 'SQLite', 'Tailwind CSS'],
    build: [
      'Built a full-stack education analytics platform combining a Next.js dashboard with a FastAPI backend and optional Streamlit staff portal.',
      'Implemented explainable rule-based early-warning screening, transparent evidence, recommendations, CSV import/export, and an optional OpenAI-powered multilingual AI tutor.',
    ],
    features: [
      'Live KPI dashboard with search & risk/department filters',
      'Explainable rule-based early-warning screening',
      'Student CRUD, analytics & recommendations APIs',
      'Role-based staff/student portal with follow-up workflow',
      'CSV import/export with validation & dedupe',
      'Optional multilingual AI Tutor (English, Tamil, Tanglish)',
    ],
    metrics: [
      { value: '3', label: 'data sources unified' },
      { value: '100%', label: 'explainable rule-based screening' },
      { value: '2', label: 'frontends (Next.js + Streamlit)' },
      { value: 'Live', label: 'deployed on Vercel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/learnlytics',
    demo: 'https://learnlytics-eta.vercel.app/',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
    image: '/images/projects/learnlytics.png',
  },
  {
    id: 'syntra-quantum-traffic',
    title: 'SYNTRA',
    year: '2026',
    genre: 'Quantum Computing / Hackathon',
    logline: 'An intelligent traffic signal optimizer using QUBO + QAOA (Qiskit) compared against classical optimization in a live control room.',
    stack: ['Python', 'Streamlit', 'Qiskit', 'QAOA', 'NetworkX', 'Folium'],
    build: [
      'Built a Streamlit traffic control room that optimizes signal phases with a QUBO formulation, solved via classical exhaustive optimizer and QAOA quantum simulation on Qiskit Aer.',
      'Integrated live junction animation, emergency SOS green corridor routing, Tamil Nadu map, and accident/SOS simulation for the Quantexa 24H Hackathon.',
    ],
    features: [
      'Classical optimizer vs QAOA (Qiskit AerSimulator)',
      'Graceful classical fallback when Qiskit runtime unavailable',
      'Live 4-way junction animation with queue meters',
      'Emergency SOS workflow with priority green corridor',
      'Interactive Tamil Nadu map with Folium',
      'OpenCV-based accident video motion test',
    ],
    metrics: [
      { value: '2', label: 'solvers: classical + quantum QAOA' },
      { value: '24H', label: 'Quantexa hackathon build' },
      { value: '1', label: 'command deployment' },
      { value: 'Live', label: 'deployed on Streamlit' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/quantum-x2',
    demo: 'https://syntra-traffic.streamlit.app',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
    image: '/images/projects/syntra.png',
  },
  {
    id: 'agroguard',
    title: 'AgroGuard',
    year: '2026',
    genre: 'IoT / Smart Agriculture',
    logline: 'A smart farm protection system on ESP32 that detects intrusions, monitors soil/rain, and alerts farmers in real time.',
    stack: ['ESP32', 'C++', 'Node.js', 'Express', 'MongoDB Atlas', 'Chart.js'],
    build: [
      'Built a smart agricultural protection and environmental monitoring system on ESP32 with multiple sensors, local buzzer/lamp alarm, and a cloud dashboard.',
      'Implemented intrusion logs, rain/soil monitoring, weather report, alerts, JWT-secured dashboard, and device heartbeat/offline detection.',
    ],
    features: [
      'Live dashboard with intrusion/soil/rain trends',
      'Animal entry logs with filters & status management',
      'Soil moisture & rain monitoring with alerts',
      'ESP32 heartbeat & automatic offline alerts',
      'Local alarm works even without Wi-Fi',
      'JWT auth + API-key protected device endpoints',
    ],
    metrics: [
      { value: '7+', label: 'sensors & modules integrated' },
      { value: '24x7', label: 'field monitoring' },
      { value: 'Real-time', label: 'alerts & dashboard' },
      { value: 'Live', label: 'demo on Vercel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/AGROGUARD',
    demo: 'https://agroguard-zeta.vercel.app/',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
    image: '/images/projects/agroguard.png',
  },  {
    id: 'mart-grocery-store',
    title: 'FreshCart',
    year: '2026',
    genre: 'Web Application',
    logline: 'FreshCart is a responsive online grocery shopping web application with product categories, cart management and local data storage.',
    stack: ['HTML', 'CSS', 'JavaScript', 'LocalStorage', 'Vercel'],
    build: [
      'Built a responsive online grocery shopping web application that allows users to browse grocery products, manage their shopping cart, and place orders through a simple and user-friendly interface.',
      'Implemented product categories, add/remove items, quantity updates, order summary and checkout interface with LocalStorage persistence.',
    ],
    features: [
      'Browse grocery products',
      'Product categories and product listings',
      'Add and remove products from cart',
      'Update product quantities',
      'Shopping cart management',
      'Order summary and checkout interface',
      'Responsive user interface',
      'LocalStorage-based cart and data persistence',
    ],
    metrics: [
      { value: '8', label: 'core shopping features' },
      { value: 'LocalStorage', label: 'cart persistence' },
      { value: 'Live', label: 'deployed on Vercel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/FreshCart-Mart-Grocery-Store-System',
    demo: 'https://freshcart-tau-swart.vercel.app/',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'tenants',
    image: '/images/projects/mart-grocery-store.png',
  },
  {
    id: 'smart-medicine-ocr',
    title: 'Smart Medicine Identification',
    year: '2026',
    genre: 'AI / ML / OCR',
    logline: 'A web-based medicine identification application that extracts information from medicine package images using OCR technology.',
    stack: ['Python', 'OpenCV', 'Tesseract OCR', 'MySQL'],
    build: [
      'Built a web-based medicine identification application designed to extract information from medicine package images using OCR technology.',
      'Integrated image upload and scanning, OCR-based text extraction, barcode recognition, medicine information identification and multilingual support.',
    ],
    features: [
      'Medicine image upload and scanning',
      'OCR-based text extraction',
      'Barcode recognition',
      'Multilingual support',
      'Medicine information identification',
    ],
    metrics: [
      { value: '2', label: 'recognition methods (OCR + barcode)' },
      { value: 'Multi', label: 'language support' },
      { value: 'MySQL', label: 'data storage' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/smart-medicine-identification',
    demo: 'https://smart-medicine-identification.vercel.app/',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
    image: '/images/projects/smart-medicine-ocr.png',
  },
  {
    id: 'excel-event-hub',
    title: 'Excel Event Hub',
    year: '2026',
    genre: 'Web Application',
    logline: 'A college event management website designed to simplify event discovery and student registration.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    build: [
      'Built a college event management website designed to simplify event discovery and student registration.',
      'Implemented technical and non-technical event listings, event registration, QR-based entry, payment workflow and admin event management.',
    ],
    features: [
      'Technical and non-technical event listings',
      'Event registration',
      'QR-based entry',
      'Payment workflow',
      'Admin event management',
    ],
    metrics: [
      { value: '2', label: 'event tracks (technical + non-technical)' },
      { value: 'QR', label: 'based entry system' },
      { value: 'Admin', label: 'event management panel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/excel-event-hub',
    demo: 'https://excel-event-hub.vercel.app/',
    palette: { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' },
    motif: 'flow',
    image: '/images/projects/excel-event-hub.png',
  },
  {
    id: '26hrs-hackathon-website',
    title: '26 HRS Hackathon – NEXUS',
    year: '2026',
    genre: 'Web Application / Hackathon',
    logline: 'A hackathon website for Excel Engineering College (Autonomous) – Department of IT & Binary Brains Club, supporting team registration and event workflows.',
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    build: [
      'Built a hackathon website for Excel Engineering College (Autonomous) – Department of IT & Binary Brains Club to support team registration and event-related workflows.',
      'Implemented team registration, team member management, payment workflow and admin management on a Node.js / Express / MongoDB stack.',
    ],
    features: [
      'Team registration',
      'Team member management',
      'Payment workflow',
      'Admin management',
    ],
    metrics: [
      { value: '26 HRS', label: 'hackathon duration' },
      { value: '4', label: 'workflow modules' },
      { value: 'Live', label: 'deployed on Vercel' },
    ],
    github: 'https://github.com/gvselvamuthu-tech/26hrs-hackathon',
    demo: 'https://26hrs-hackathon.vercel.app/',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
    image: '/images/projects/26hrs-hackathon-website.png',
  },
];


export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'hacxlerate-2026',
    title: 'Participant',
    org: 'HacXLerate 2026 - byteXL',
    detail: 'National-level hackathon (Round 1). Team Hack Masters built Learnlytics AI - a student performance analytics and explainable early-warning support system.',
    laurel: 'National Hackathon',
    link: '/certificates-pdf/hacxlerate-2026-round-1.pdf',
  },
  {
    id: 'xird-2026',
    title: 'Participant',
    org: 'XIRD Innovation Challenges 2026',
    detail: 'Second National-Level Hackathon at Xavier Institute for Research and Development. Presented an AI Development idea (Cert: XIRD-2603-H0042-1).',
    laurel: 'National Hackathon',
    link: '/certificates-pdf/xird-innovation-challenges-2026.pdf',
  },
  {
    id: 'quantexa-24h',
    title: 'Participant',
    org: 'Quantexa 24 Hours Hackathon',
    detail: 'Built SYNTRA - Intelligent Traffic Signal Optimization using Classical and Quantum Computing at SNS Innovation Hub, Coimbatore.',
    laurel: '24H Hackathon',
    link: '/certificates-pdf/quantexa-24h-hackathon.pdf',
  },
  {
    id: 'web-dev-2nd-prize',
    title: '2nd Prize',
    org: 'Technical Web Developing - Excel Engineering College',
    detail: 'Secured 2nd Prize in the Web Designing event "Technical Web Developing" (Department of IT, 08 Aug 2026).',
    laurel: '2nd Prize',
    link: '/certificates-pdf/second-prize-technical-web-developing.pdf',
  },
  {
    id: 'internship-python',
    title: 'Internship Completed',
    org: 'Tech Vedhu - Python Full Stack',
    detail: 'Python Full Stack Development internship (06 Aug 2026 - 07 Sep 2026). Certificate: TV-20261126-2301.',
    laurel: 'Internship',
    link: '/certificates-pdf/internship-python-full-stack.pdf',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'Tata Group / Forage', name: 'Cybersecurity Analyst Job Simulation', link: '/certificates-pdf/cybersecurity-analyst-job-simulation.pdf' },
  { issuer: 'Mastercard / Forage', name: 'Cybersecurity Job Simulation', link: '/certificates-pdf/cybersecurity-job-simulation.pdf' },
  { issuer: 'Tata Group / Forage', name: 'GenAI Powered Data Analytics Job Simulation', link: '/certificates-pdf/genai-powered-data-analytics-job-simulation.pdf' },
  { issuer: 'Inovate Solution', name: 'Cloud Computing in Practice: From Architecture to Deployment', link: '/certificates-pdf/workshop-cloud-computing.pdf' },
  { issuer: 'Rathinam Group', name: 'Dive into AI - Workshop (RGF 2026)', link: '/certificates-pdf/workshop-dive-into-ai.pdf' },
  { issuer: 'Karpagam Institute of Technology', name: 'ASHTRA 2K26 - Paper Presentation', link: '/certificates-pdf/ashtra-2k26-paper-presentation.pdf' },
  { issuer: 'ISTE Tamilnadu', name: 'Srinivasa Ramanujan Mathematical Competitions - Level 1 (Chapter)', link: '/certificates-pdf/ramanujan-level-1-chapter.pdf' },
  { issuer: 'ISTE Tamilnadu', name: 'Srinivasa Ramanujan Mathematical Competitions - Level 2 (State)', link: '/certificates-pdf/ramanujan-level-2-state.pdf' },
  { issuer: 'Excel Engineering College', name: 'Teamfinity 2026 - Certificate of Participation', link: '/certificates-pdf/teamfinity-2026-participation.pdf' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Web',
    subtitle: 'The building blocks',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Basic' },
      { name: 'Python', mono: 'Py', note: 'Basic' },
      { name: 'HTML', mono: 'Ht', note: 'Basic' },
      { name: 'CSS', mono: 'Cs', note: 'Basic' },
      { name: 'JavaScript', mono: 'Js', note: 'Basic' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Data that sticks',
    skills: [
      { name: 'MongoDB', mono: 'Mg', note: 'Basic' },
      { name: 'MySQL', mono: 'My', note: 'Basic' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Ship and iterate',
    skills: [
      { name: 'Visual Studio Code', mono: 'Vs' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Vercel', mono: 'Vc' },
      { name: 'Antigravity', mono: 'Ag' },
      { name: 'OpenCode', mono: 'Oc' },
      { name: 'Ollama', mono: 'Ol' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Tech',
    subtitle: 'Used across projects',
    skills: [
      { name: 'Next.js', mono: 'Nx' },
      { name: 'React', mono: 'Re' },
      { name: 'Vite', mono: 'Vi' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Streamlit', mono: 'St' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'Full Stack Development', mono: 'Fs' },
      { name: 'AI / ML', mono: 'Ai' },
      { name: 'IoT Systems', mono: 'Io' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Java: ['B.Tech IT core', 'Project development'],
  Python: ['SYNTRA (QAOA/Qiskit)', 'Learnlytics AI (FastAPI)', 'Python Full Stack Internship'],
  HTML: ['LifeDrops', 'FreshCart', 'Excel Event Hub', 'SV Home Baking'],
  CSS: ['LifeDrops', 'AgroGuard dashboard', 'SV Home Baking', 'Responsive UIs'],
  JavaScript: ['LifeDrops', 'AgroGuard dashboard', '26 HRS Hackathon', 'SV Home Baking'],
  MongoDB: ['AgroGuard (MongoDB Atlas)', '26 HRS Hackathon'],
  MySQL: ['Smart Medicine Identification System'],
  GitHub: ['All projects hosted on GitHub'],
  Vercel: ['SV Home Baking', 'LifeDrops, Learnlytics, AgroGuard deployed on Vercel'],
  'Next.js': ['Learnlytics AI'],
  React: ['SV Home Baking website', 'Learnlytics AI dashboard'],
  Vite: ['SV Home Baking website'],
  'Tailwind CSS': ['SV Home Baking website', 'Learnlytics AI'],
  FastAPI: ['Learnlytics AI backend'],
  'Node.js': ['AgroGuard API', '26 HRS Hackathon'],
  'Express.js': ['AgroGuard backend'],
  Streamlit: ['SYNTRA traffic control room'],
  'Full Stack Development': ['Career goal - aspiring Full Stack Developer'],
  'AI / ML': ['Learnlytics AI', 'Smart Medicine OCR'],
  'IoT Systems': ['AgroGuard (ESP32)'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2025 - Present',
    synopsis: 'B.Tech Information Technology at Excel Engineering College - building the foundation.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'Bachelor of Technology in Information Technology at Excel Engineering College, Komarapalayam. First Year CGPA: 8.1.',
        tags: ['B.Tech IT', 'CGPA 8.1', 'Excel Engineering College'],
        runtime: '2025 - 2029',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Learning the Craft',
        description: 'Picked up Java, Python, HTML, CSS, JavaScript and started building real projects to learn by doing.',
        tags: ['Java', 'Python', 'Web Basics'],
        runtime: 'First year',
        palette: ocean,
      },
    ],
  },
  {
    number: 2,
    title: 'Building Real Products',
    period: '2026',
    synopsis: 'From ideas to deployed products - web apps, AI platforms, IoT systems and hackathon builds.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'LifeDrops',
        description: 'A blood donation coordination platform connecting donors, receivers and volunteers - with smart matching and admin review.',
        tags: ['HTML', 'CSS', 'JS', 'Vercel'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'Learnlytics AI',
        description: 'A full-stack student performance analytics platform with explainable early-warning screening and an AI tutor.',
        tags: ['Next.js', 'FastAPI', 'SQLite'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'SYNTRA',
        description: 'Quantum-meets-classical traffic signal optimization - built in 24 hours for the Quantexa hackathon.',
        tags: ['Qiskit', 'QAOA', 'Streamlit'],
        runtime: '24 hours',
        palette: violet,
      },
      {
        code: 'S02 E04',
        title: 'AgroGuard',
        description: 'An ESP32-powered smart farm protection system with real-time intrusion detection, soil/rain monitoring and alerts.',
        tags: ['ESP32', 'IoT', 'MongoDB'],
        runtime: '2026',
        palette: jade,
      },
      {
        code: 'S02 E05',
        title: 'SV Home Baking',
        description: 'A live, mobile-first website for a Chennai home bakery - real Instagram bakes, a searchable catalogue and validated WhatsApp order requests with no backend or stored customer data.',
        tags: ['React', 'Vite', 'Tailwind CSS', 'Vercel'],
        runtime: '2026',
        palette: { from: '#2a0d17', via: '#b8325c', to: '#12090c', accent: '#ff9bb5' },
      },
    ],
  },
  {
    number: 3,
    title: 'Proof of Work',
    period: '2026',
    synopsis: 'Hackathons, internships, certifications and prizes - the receipts.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Hackathons',
        description: 'HacXLerate 2026 (byteXL), XIRD Innovation Challenges 2026, and Quantexa 24 Hours Hackathon - building under pressure.',
        tags: ['3 Hackathons', 'National Level'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'The Internship',
        description: 'Python Full Stack Development internship at Tech Vedhu - hands-on end-to-end development training.',
        tags: ['Python', 'Full Stack', 'Tech Vedhu'],
        runtime: 'Aug - Sep 2026',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'The Podium',
        description: '2nd Prize in Technical Web Developing at Excel Engineering College - Department of IT.',
        tags: ['2nd Prize', 'Web Development'],
        runtime: '08 Aug 2026',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The next arc - deeper full-stack, more AI, bigger builds.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Next Chapter',
        description: 'Aiming to become a Full Stack Developer, gain real industry experience, and keep building products that matter.',
        tags: ['Full Stack', 'Industry Experience', 'Keep Building'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'The flagship', title: 'LifeDrops', detail: 'Blood donation coordination platform', palette: crimson },
  { label: 'AI Original', title: 'Learnlytics AI', detail: 'Student analytics & early-warning system', palette: ocean },
  { label: 'Quantum build', title: 'SYNTRA', detail: 'Traffic optimization with QAOA', palette: violet },
  { label: 'IoT build', title: 'AgroGuard', detail: 'Smart farm protection on ESP32', palette: jade },
  { label: 'Hackathon', title: 'Quantexa 24H', detail: 'Built SYNTRA in 24 hours', palette: amber },
  { label: 'Award', title: '2nd Prize', detail: 'Technical Web Developing', palette: crimson },
  { label: 'Internship', title: 'Tech Vedhu', detail: 'Python Full Stack Development', palette: ocean },
  { label: 'Academic', title: 'CGPA 8.1', detail: 'B.Tech IT - First Year', palette: jade },
  { label: 'National stage', title: 'HacXLerate 2026', detail: 'byteXL national hackathon', palette: violet },
  { label: 'Current focus', title: 'Full Stack Dev', detail: 'Always learning, always building', palette: amber },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech IT',
    lines: ['Excel Engineering College, Komarapalayam', '2025 - 2029'],
    chips: ['CGPA 8.1'],
  },
  {
    kicker: 'Skills',
    title: 'Build. Learn. Ship.',
    lines: ['Java, Python, HTML, CSS, JavaScript', 'Next.js, React, FastAPI, Node.js, MongoDB'],
    chips: ['Java', 'Python', 'React', 'Node.js', 'MongoDB', 'FastAPI'],
  },
  {
    kicker: 'Projects',
    title: 'Nine Originals',
    lines: ['SV Home Baking - live client website with WhatsApp ordering', 'LifeDrops - blood donation coordination platform', 'Learnlytics AI - student analytics & early warning', 'SYNTRA - quantum traffic signal optimization', 'AgroGuard - smart farm protection (IoT)'],
  },
  {
    kicker: 'Hackathons',
    title: 'Built under pressure',
    lines: ['HacXLerate 2026 - byteXL (National)', 'XIRD Innovation Challenges 2026 (National)', 'Quantexa 24 Hours Hackathon - SNS Innovation Hub'],
  },
  {
    kicker: 'Recognition',
    title: 'Proof of work',
    lines: ['2nd Prize - Technical Web Developing', 'Python Full Stack Internship - Tech Vedhu', '9 Certifications across AI, Cloud, Cybersecurity & more'],
  },
  {
    kicker: 'Current mission',
    title: 'Now building',
    lines: ['Full Stack Development - AI / ML - IoT Systems', 'Always learning. Always ready to build.'],
  },
];

export type ProfileId = 'selva' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'selva',
    name: 'Selva',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot - Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons - ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals - 2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments - ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume - View & download', palette: violet },
};
