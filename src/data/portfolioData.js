export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "why-hire", label: "Why Hire Me" },
  { id: "experience", label: "Experience" },
  { id: "case-studies", label: "Meta Ads" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact", isCta: true },
];

export const HERO_DATA = {
  badges: [
    { text: "Full Stack Developer", tone: "primary" },
    { text: "Meta Ads Specialist", tone: "accent" },
  ],
  firstName: "Nagendra",
  lastName: "Uggirala",
  role: "Full Stack Developer | Digital Marketing (Meta Ads) | React & FastAPI",
  description:
    "I build fast, responsive web applications and run performance-driven Meta Ads lead generation campaigns for SaaS products — bridging product engineering with measurable growth.",
  primaryCta: { label: "View Meta Ads Case Studies", href: "#case-studies" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const ABOUT_DATA = {
  label: "Overview",
  titleLead: "Professional",
  titleAccent: "Summary",
  summary:
    "Full Stack Developer and Digital Marketing Specialist experienced in building scalable React.js and FastAPI web applications alongside planning, launching, and optimizing Meta (Facebook & Instagram) lead generation campaigns for SaaS products.",
  cards: [
    {
      title: "Engineering Ownership",
      items: [
        "Modular React.js & React Native component architecture with clean state management (Redux, Context API)",
        "Backend API integration and development using FastAPI, REST APIs, PostgreSQL, and JWT authentication",
        "Performance-focused, accessible UI delivery with AI-assisted workflows and OpenAI integrations",
      ],
    },
    {
      title: "Growth & Meta Ads Execution",
      items: [
        "End-to-end Meta Ads Manager setup for SaaS lead generation across Facebook and Instagram placements",
        "Structured A/B testing across video, image, and carousel creatives paired with audience segmentation",
        "Conversion tracking and landing-page iteration connecting ad clicks directly to full-stack lead funnels",
      ],
    },
  ],
};

export const SKILL_GROUPS = [
  {
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    alt: "Frontend development icon",
    tags: [
      "JavaScript (ES6+)",
      "React.js",
      "React Native (Expo)",
      "HTML5",
      "CSS3",
      "TailwindCSS",
      "Bootstrap",
      "Material UI",
      "Vite",
      "Responsive Design",
    ],
  },
  {
    category: "Backend & APIs",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    alt: "Backend development icon",
    tags: ["FastAPI", "Python", "REST APIs", "JWT Authentication", "Node.js"],
  },
  {
    category: "Digital Marketing & Meta Ads",
    icon: "https://img.icons8.com/color/48/commercial.png",
    alt: "Digital marketing and Meta Ads icon",
    tags: [
      "Meta Ads Manager",
      "Lead Generation Campaigns",
      "Audience Targeting",
      "A/B Creative Testing",
      "CPM / CTR / CPL Optimization",
      "Landing Page CRO",
    ],
  },
  {
    category: "AI & Integration",
    icon: "https://img.icons8.com/color/48/artificial-intelligence.png",
    alt: "AI integration icon",
    tags: [
      "OpenAI API",
      "Prompt Engineering",
      "AI Workflow Automation",
      "Cursor",
      "Antigravity",
    ],
  },
  {
    category: "Database & Cloud",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    alt: "Database and cloud icon",
    tags: ["PostgreSQL", "MongoDB", "AWS", "EC2", "VPC", "Azure", "Vercel"],
  },
  {
    category: "State, DevOps & Workflow",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    alt: "DevOps and workflow icon",
    tags: [
      "Redux Toolkit",
      "Context API",
      "Git",
      "GitHub",
      "CI/CD",
      "Agile / Scrum",
      "Figma",
    ],
  },
];

export const WHY_HIRE_ITEMS = [
  {
    icon: "code",
    text: "Full stack execution — from React UI components and landing pages to FastAPI endpoints and database integration",
  },
  {
    icon: "chart",
    text: "Hands-on Meta Ads lead generation experience across SaaS products, pairing creative testing with funnel optimization",
  },
  {
    icon: "check",
    text: "Clean, maintainable code with attention to Core Web Vitals, accessibility, and responsive design",
  },
  {
    icon: "bolt",
    text: "Fast learner who bridges product engineering and marketing data to ship features that actually convert",
  },
  {
    icon: "star",
    text: "Ownership mindset from campaign setup and API wiring through reliable production delivery",
  },
];

export const EXPERIENCE_LIST = [
  {
    id: "zsoft",
    company: "ZSOFT TECHNOLOGY SERVICES PRIVATE LIMITED",
    roles: "Full Stack Developer and Digital Marketing Specialist",
    duration: "2.3 months",
    type: "Full-time",
    location: "India",
    bullets: [
      "Built and maintained full-stack web features, REST APIs, and reusable React UI components across [ADD REAL NUMBER] product modules.",
      "Improved frontend-to-backend integration reliability and resolved UI/API defects to keep user and lead-capture flows responsive across devices.",
      "Planned, configured, and managed Meta (Facebook & Instagram) ad campaigns for SaaS lead generation, including audience targeting, placements, and budget pacing.",
      "Monitored daily ad performance (CPM, CTR, CPC, CPL) and executed A/B tests across video, image, and carousel creatives, improving lead efficiency by [ADD REAL NUMBER]%.",
      "Aligned ad landing experiences with tracking and lead-form validations, helping generate [ADD REAL NUMBER] qualified leads during the campaign window.",
    ],
    tags: [
      "React.js",
      "REST APIs",
      "Full Stack",
      "Meta Ads Manager",
      "Lead Generation",
      "Creative Testing",
    ],
  },
  {
    id: "veritech",
    company: "VeriTech Software IT Services",
    roles: "Frontend Developer - Internship",
    duration: "Jan 2023 – Mar 2023",
    type: "Intern",
    location: "Pune, Maharashtra",
    bullets: [
      "Developed responsive React.js UI components using HTML5, CSS3, and Bootstrap; ensured cross-browser compatibility.",
      "Integrated REST APIs for dynamic data rendering and collaborated with the backend team on API contract design.",
    ],
    tags: ["React.js", "HTML5", "CSS3", "Bootstrap", "REST APIs"],
  },
];

export const PROJECTS_LIST = [
  {
    name: "Hospital Management System (HMS)",
    bullets: [
      "Designed 9 role-specific dashboards and an Admin Dashboard with secure JWT authentication and CRUD operations.",
      "Integrated OpenAI API for AI-powered symptom analysis and automated patient report summarization.",
      "Built cross-platform mobile app with React Native (Expo) providing real-time patient and staff data access.",
    ],
    tags: ["react", "fullstack", "ai"],
    stack: ["React.js", "React Native", "TailwindCSS", "FastAPI", "PostgreSQL", "OpenAI"],
    stars: 0,
    forks: 0,
    icon: "🏥",
    github: "https://github.com/NagendraUggirala/HMS-APP-",
  },
  {
    name: "AI Recruitment & HR Platform (SaaS)",
    bullets: [
      "Built 15+ responsive UI components for job listings, candidate profiles, and HR dashboards across 3 core modules.",
      "Integrated AI-powered candidate screening API, streamlining manual HR review workflows.",
      "Implemented role-based access control (Admin, HR) with JWT for secure multi-tier platform access.",
    ],
    tags: ["react", "ai", "fullstack"],
    stack: ["React.js", "TailwindCSS", "Context API", "JWT", "OpenAI"],
    stars: 0,
    forks: 0,
    icon: "🤖",
    github: "https://github.com/NagendraUggirala/AI-HR-Frontend-",
  },
  {
    name: "MTCE Education Management Platform",
    bullets: [
      "Developed a full-stack education management platform featuring an Admin Dashboard for managing courses, students, and faculty records.",
      "Built reusable responsive UI components and optimized REST API integrations, improving platform load performance and maintainability.",
    ],
    tags: ["fullstack", "react"],
    stack: ["React.js", "PostgreSQL", "FastAPI", "JWT", "REST APIs"],
    stars: 0,
    forks: 0,
    icon: "🎓",
    github: "https://github.com/NagendraUggirala",
  },
  {
    name: "Static Website - Techlynx Innovations Pvt Ltd",
    bullets: [
      "Developed a fully responsive company website with mobile-first design and CSS animations, improving visual engagement.",
      "Deployed production site under Techlynx Web Development division, demonstrating frontend expertise and cross-device compatibility.",
    ],
    tags: ["fullstack"],
    stack: ["PHP", "HTML5", "CSS3"],
    stars: 0,
    forks: 0,
    icon: "🌐",
    github: "https://github.com/NagendraUggirala",
  },
];

export const EDUCATION_LIST = [
  {
    icon: "🎓",
    degree: "Bachelor of Technology (B.Tech)",
    school: "GIET Engineering College",
    details: "Electrical and Electronics Engineering · CGPA: 7.6 | 2020 – 2023",
  },
  {
    icon: "🏫",
    degree: "Diploma in EEE",
    school: "GIET Polytechnic College, Rajahmundry",
    details: "Percentage: 78% | 2017 – 2020",
  },
];

export const CERTIFICATIONS_LIST = [
  { icon: "🎖️", title: "NxtWave CCBP 4.0 - React.js" },
  { icon: "🎖️", title: "NxtWave CCBP 4.0 - Node.js" },
  { icon: "🎖️", title: "NxtWave CCBP 4.0 - Python Programming" },
  { icon: "🎖️", title: "NxtWave CCBP 4.0 - Git Developer" },
  { icon: "🎖️", title: "NxtWave CCBP 4.0 - HTML & CSS" },
  { icon: "🏆", title: "100 Days of Code Challenge (LinkedIn)" },
];

export const CONTACT_LINKS = [
  {
    icon: "📧",
    label: "nagendrauggirala@gmail.com",
    href: "mailto:nagendrauggirala@gmail.com",
  },
  {
    icon: "💼",
    label: "linkedin.com/in/nagendra-uggirala",
    href: "https://www.linkedin.com/in/nagendra-uggirala-736321277/",
    external: true,
  },
  {
    icon: "🐙",
    label: "github.com/NagendraUggirala",
    href: "https://github.com/NagendraUggirala",
    external: true,
  },
  {
    icon: "📞",
    label: "+91 7013125955",
    href: "tel:+917013125955",
  },
  {
    icon: "📍",
    label: "Miyapur, Hyderabad, Telangana, India",
    href: "#contact",
  },
];
