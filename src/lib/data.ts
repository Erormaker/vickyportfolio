export interface Profile {
  name: string;
  role: string;
  roleShort: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  openTo: string;
  resumeSummary: string;
  github: string;
  linkedin: string;
  resumePath: string;
  photoPath: string;
  portfolio: string;
  degree: string;
  department: string;
  cgpa: string;
  college: string;
  gradYear: string;
  trainingInstitute: string;
  trainingPeriod: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  atomicNumber: number;
  symbol: string;
  name: string;
  family: 'Languages' | 'Backend' | 'Frontend' | 'Databases' | 'Tools' | 'Concepts';
  isBrand: boolean;
  projects: string[];
  description: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  kicker: string;
  role: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
  liveDemo?: string;
}

export interface Certification {
  index: string;
  title: string;
  issuer: string;
  period: string;
  credentialUrl?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  place: string;
  detail: string;
  isSpecial?: boolean;
}

export interface Achievement {
  index: string;
  platform: string;
  label: string;
  caption: string;
  detail: string;
  metricNumber: number;
  metricSuffix: string;
  brandColor: string;
}

export const PROFILE: Profile = {
  name: "Vignesh S",
  firstName: "VIGNESH",
  lastName: "S",
  role: "Java Full Stack Developer",
  roleShort: "Full Stack Developer",
  email: "vignesh04747@gmail.com",
  phone: "+91 93633 66278",
  phoneHref: "tel:+919363366278",
  location: "Hosur, Tamil Nadu",
  openTo: "Open to Bengaluru",
  resumeSummary: "Java Full Stack Developer who builds complete web applications end to end using Spring Boot, React.js and MySQL. Hands-on across REST API design, JWT-based authentication, relational schema design and responsive front-end development, demonstrated through four deployed projects including an interactive 3D developer portfolio. B.E. graduate (2026) with eight months of intensive full stack training, seeking a Junior Java Developer role in Bengaluru.",
  github: "https://github.com/Erormaker",
  linkedin: "https://linkedin.com/in/vignesh047",
  resumePath: "/resume.pdf",
  photoPath: "/portrait-bust.webp",
  portfolio: "https://vigneshportfolio-roan.vercel.app/",
  degree: "B.E. Electronics and Communication Engineering",
  department: "ECE / Full Stack",
  cgpa: "7.4",
  college: "Mahendra Engineering College, Tamil Nadu",
  gradYear: "2026",
  trainingInstitute: "Besant Technologies",
  trainingPeriod: "Nov 2025 – Jun 2026",
};

export const NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS: Skill[] = [
  // Languages
  { atomicNumber: 1, symbol: "Jv", name: "Java", family: "Languages", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Core OOP, Collections, Multithreading, Streams API, and Spring Boot backend development." },
  { atomicNumber: 2, symbol: "Js", name: "JavaScript", family: "Languages", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Modern ES6+, async/await, event-driven DOM manipulation, and full-stack integration." },
  { atomicNumber: 3, symbol: "Sq", name: "SQL", family: "Languages", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Relational queries, complex joins, indexing, and schema design for MySQL." },
  // Backend
  { atomicNumber: 4, symbol: "Sb", name: "Spring Boot", family: "Backend", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Enterprise REST API microservices, dependency injection, and application lifecycle." },
  { atomicNumber: 5, symbol: "Sm", name: "Spring MVC", family: "Backend", isBrand: true, projects: ["Quick Delivery"], description: "Request mapping, controller architecture, view handling, and middleware integration." },
  { atomicNumber: 6, symbol: "Jp", name: "Spring Data JPA", family: "Backend", isBrand: true, projects: ["Quick Delivery", "SmartPay"], description: "ORM entity mapping, repository abstraction, and database transactional queries." },
  { atomicNumber: 7, symbol: "Hb", name: "Hibernate", family: "Backend", isBrand: true, projects: ["Quick Delivery"], description: "Object-relational mapping, lazy loading, and persistence lifecycle." },
  { atomicNumber: 8, symbol: "Rs", name: "REST APIs", family: "Backend", isBrand: false, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Stateless HTTP protocol conventions, standardized JSON payloads, status codes." },
  { atomicNumber: 9, symbol: "Nd", name: "Node.js", family: "Backend", isBrand: true, projects: ["Real-Time Chat"], description: "Asynchronous runtime, package ecosystem, and server-side JavaScript tooling." },
  { atomicNumber: 10, symbol: "Ex", name: "Express.js", family: "Backend", isBrand: true, projects: ["Real-Time Chat"], description: "Lightweight routing, custom middleware pipelines, and API services." },
  // Frontend
  { atomicNumber: 11, symbol: "Re", name: "React.js", family: "Frontend", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Component-based architecture, hooks, state management, and virtual DOM diffing." },
  { atomicNumber: 12, symbol: "H5", name: "HTML5", family: "Frontend", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Semantic web structure, accessibility landmarks, and standards-compliant markup." },
  { atomicNumber: 13, symbol: "C3", name: "CSS3", family: "Frontend", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Flexbox, CSS Grid, smooth transitions, keyframe animations, and custom properties." },
  { atomicNumber: 14, symbol: "Rw", name: "Responsive Design", family: "Frontend", isBrand: false, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Mobile-first fluid layouts, media queries, and touch-optimised interaction." },
  // Database
  { atomicNumber: 15, symbol: "My", name: "MySQL", family: "Databases", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Relational database schema design, ACID transactions, and integrity constraints." },
  { atomicNumber: 16, symbol: "Jd", name: "JDBC", family: "Databases", isBrand: true, projects: ["Quick Delivery", "SmartPay"], description: "Low-level database connectivity, statement execution, and result set mapping in Java." },
  { atomicNumber: 17, symbol: "Sd", name: "Schema Design", family: "Databases", isBrand: false, projects: ["Quick Delivery", "SmartPay"], description: "Database normalization up to 3NF, entity relationship diagrams, and foreign keys." },
  // Tools & Deployment
  { atomicNumber: 18, symbol: "Gt", name: "Git", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Distributed version control, branching strategies, commit hygiene, and merging." },
  { atomicNumber: 19, symbol: "Gh", name: "GitHub", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Repository hosting, pull requests, collaboration, and continuous integration." },
  { atomicNumber: 20, symbol: "Mv", name: "Maven", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Java dependency management, lifecycle builds, and automated artifact packaging." },
  { atomicNumber: 21, symbol: "Pm", name: "Postman", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "API contract testing, endpoint documentation, mock servers, and environment vars." },
  { atomicNumber: 22, symbol: "Vc", name: "Vercel", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Edge deployments, instantaneous preview builds, and frontend CDN hosting." },
  { atomicNumber: 23, symbol: "Ij", name: "IntelliJ IDEA", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Primary IDE for Java and Spring Boot development, refactoring, and debugging." },
  { atomicNumber: 24, symbol: "Vs", name: "VS Code", family: "Tools", isBrand: true, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat", "3D Portfolio"], description: "Primary editor for React.js, TypeScript, Next.js, and CSS development." },
  // Concepts
  { atomicNumber: 25, symbol: "Oo", name: "OOP", family: "Concepts", isBrand: false, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Object-oriented design: Encapsulation, Inheritance, Polymorphism, and Abstraction." },
  { atomicNumber: 26, symbol: "Mc", name: "MVC Architecture", family: "Concepts", isBrand: false, projects: ["Quick Delivery", "SmartPay"], description: "Separation of concerns between Model entities, View presentation, and Controller logic." },
  { atomicNumber: 27, symbol: "Jw", name: "JWT Auth", family: "Concepts", isBrand: false, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Stateless JSON Web Token authentication with cryptographically signed claims." },
  { atomicNumber: 28, symbol: "Cr", name: "CRUD Operations", family: "Concepts", isBrand: false, projects: ["Quick Delivery", "SmartPay", "Real-Time Chat"], description: "Create, Read, Update, Delete persistence workflows across relational stores." },
  { atomicNumber: 29, symbol: "Ws", name: "Socket.IO", family: "Concepts", isBrand: true, projects: ["Real-Time Chat"], description: "Bidirectional WebSocket communication for instantaneous zero-refresh event feeds." },
];

export const PROJECTS: Project[] = [
  {
    id: "quick-delivery",
    index: "01",
    title: "Quick Delivery",
    kicker: "Online Food Delivery Platform",
    role: "Full Stack Engineer",
    description: "Built a full-stack food ordering platform serving three distinct user roles — customer, restaurant owner and admin — with role-based access control secured through JWT authentication. Designed the REST API layer and a normalised MySQL schema covering users, restaurants, menu items and orders, with Spring Data JPA handling persistence.",
    features: [
      "Role-based access control (Customer, Owner, Admin) with JWT security",
      "Normalized MySQL schema with Spring Data JPA persistence",
      "Live order status tracking from placement to delivery",
      "Interactive menu browsing, cart checkout, and restaurant dashboards"
    ],
    tech: ["Java", "Spring Boot", "Spring Data JPA", "React.js", "MySQL", "REST API"],
    github: "https://github.com/Erormaker",
    liveDemo: "https://quick-delevery.vercel.app/",
  },
  {
    id: "smartpay",
    index: "02",
    title: "SmartPay",
    kicker: "Digital Payment & Wallet Platform",
    role: "Full Stack Engineer",
    description: "Developed a wallet-based payment application supporting instant peer-to-peer transfers, QR-code payments and a searchable transaction history. Built a fraud detection layer that flags suspicious transactions using amount-threshold and velocity checks before a transfer is committed.",
    features: [
      "Instant peer-to-peer transfers and QR-code digital payments",
      "Built-in fraud detection with amount-threshold and velocity checks",
      "ACID transactional integrity on balance updates preventing double-spend",
      "Searchable ledger and real-time transaction receipt history"
    ],
    tech: ["Java", "Spring Boot", "React.js", "MySQL", "REST API"],
    github: "https://github.com/Erormaker",
    liveDemo: "https://quick-app-khaki.vercel.app/login",
  },
  {
    id: "real-time-chat",
    index: "03",
    title: "Real-Time Chat Application",
    kicker: "WebSocket Instant Messaging",
    role: "Full Stack Engineer",
    description: "Implemented bidirectional real-time messaging over Socket.IO, delivering messages instantly without page refresh. Added secure user authentication together with live online / offline presence indicators.",
    features: [
      "Bidirectional instant messaging powered by Socket.IO",
      "Live online / offline user presence indicators",
      "Secure user authentication and message persistence",
      "Responsive conversation channels and typing feedback"
    ],
    tech: ["React.js", "Spring Boot", "Socket.IO", "MySQL"],
    github: "https://github.com/Erormaker",
    liveDemo: "https://chat-app-gamma-fawn-89.vercel.app/",
  },
  {
    id: "developer-portfolio",
    index: "04",
    title: "Developer Portfolio",
    kicker: "Interactive 3D Web Experience",
    role: "Creative Front-End Engineer",
    description: "Designed and deployed a personal portfolio built around an interactive 3D experience rather than a static page, presenting all projects, skills and contact details in a single-page application. Tuned rendering and asset loading for smooth performance on desktop and mobile.",
    features: [
      "Interactive 3D graphic experience replacing traditional static portfolios",
      "Single-page application layout linking projects, skills and contacts",
      "Optimized rendering and asset caching across mobile and desktop",
      "Continuous CI/CD pipeline deployed live on Vercel from GitHub"
    ],
    tech: ["React.js", "3D Web Graphics", "Responsive Design", "Vercel"],
    github: "https://github.com/Erormaker",
    liveDemo: "https://vigneshportfolio-roan.vercel.app/",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    index: "01",
    title: "Java Full Stack Developer",
    issuer: "Besant Technologies",
    period: "Nov 2025 – Jun 2026",
    credentialUrl: "https://github.com/Erormaker",
  },
  {
    index: "02",
    title: "Java Developer & Backend Developer",
    issuer: "Spring Boot · REST APIs · JPA · JDBC",
    period: "Backend Architecture",
    credentialUrl: "https://github.com/Erormaker",
  },
  {
    index: "03",
    title: "Frontend React Developer",
    issuer: "React.js · HTML5 · CSS3 · Responsive UI",
    period: "Frontend Engineering",
    credentialUrl: "https://github.com/Erormaker",
  },
  {
    index: "04",
    title: "Backend Java Testing",
    issuer: "Postman · API Contract & Integration Testing",
    period: "Quality Assurance",
    credentialUrl: "https://github.com/Erormaker",
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2020 — 2022",
    title: "Higher Secondary Schooling (Maths-Biology)",
    place: "Tamil Nadu State Board",
    detail: "Completed higher secondary education in Maths & Biology with a good percentage, building strong analytical and logical foundations.",
  },
  {
    year: "2022 — 2026",
    title: "B.E. Electronics and Communication Engineering",
    place: "Mahendra Engineering College, Tamil Nadu",
    detail: "Graduating with CGPA 7.4. Developed strong foundations in algorithms, logical problem solving, digital systems, and computer engineering.",
  },
  {
    year: "2025 — 2026",
    title: "Java Full Stack Development Training",
    place: "Besant Technologies",
    detail: "Completed an eight-month intensive programme covering Java, Spring Boot, React.js, HTML, CSS, JavaScript and SQL. Built multiple production-grade web applications following industry-standard project structure and Git version control.",
  },
  {
    year: "Now",
    title: "Next — Your team?",
    place: "Bengaluru, India",
    detail: "Seeking Junior Java Developer Role. Ready to deliver high-quality, resilient full-stack web applications and Spring Boot microservices.",
    isSpecial: true,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    index: "01 / 06",
    platform: "Vercel",
    label: "Deployed Platforms",
    caption: "Production Applications",
    detail: "Seven developed full-stack apps built with Spring Boot, React.js, MySQL, and Socket.IO.",
    metricNumber: 7,
    metricSuffix: "+",
    brandColor: "#000000",
  },
  {
    index: "02 / 06",
    platform: "Besant",
    label: "Intensive Engineering",
    caption: "Full Stack Training",
    detail: "Eight months of rigorous hands-on enterprise Java, Spring Boot, React, and SQL training.",
    metricNumber: 8,
    metricSuffix: " mo",
    brandColor: "#e65100",
  },
  {
    index: "03 / 06",
    platform: "Degree",
    label: "Academic Score",
    caption: "Mahendra Eng. College",
    detail: "Graduating Bachelor of Engineering in Electronics & Communication with 7.4 CGPA.",
    metricNumber: 74,
    metricSuffix: "/10",
    brandColor: "#1565c0",
  },
  {
    index: "04 / 06",
    platform: "Socket.IO",
    label: "Real-Time Delivery",
    caption: "Instant Event Sync",
    detail: "Bidirectional sub-second event streaming with live presence indicators and zero page refreshes.",
    metricNumber: 100,
    metricSuffix: "%",
    brandColor: "#010101",
  },
  {
    index: "05 / 06",
    platform: "Java",
    label: "Backend Architecture",
    caption: "MVC · JPA · JDBC",
    detail: "REST API design, Spring Data JPA persistence, JDBC integration, and API contract testing.",
    metricNumber: 100,
    metricSuffix: "%",
    brandColor: "#e76f00",
  },
  {
    index: "06 / 06",
    platform: "React.js",
    label: "Cloud & Connectivity",
    caption: "Docker & Deployment",
    detail: "Seamless frontend–backend API connectivity, containerization, and cloud deployment.",
    metricNumber: 24,
    metricSuffix: "/7",
    brandColor: "#0088cc",
  },
];
