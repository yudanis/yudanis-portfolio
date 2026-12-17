/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, skills, experience, and projects.
 */

export const profile = {
  name: 'Yudanis Taqwin Rohman',
  shortName: 'Yudanis',
  title: 'Senior Backend Engineer & AI Solutions Engineer',
  location: 'Sidoarjo, Indonesia',
  availability: '14+ years building reliable software',
  intro:
    'I build reliable backend systems, enterprise applications, and practical AI solutions — from RAG chatbots and OCR workflows to mission-critical software.',
  focus: ['RAG Systems', 'AI Automation', 'Backend Architecture'],
  email: 'yudanis.id@gmail.com',
  /** Portrait image placed in /public. Set to an empty string to hide the photo. */
  photoFile: 'yudanis.jpeg',
  /** File placed in /public. Set to an empty string to hide the résumé link. */
  resumeFile: 'Yudanis_Taqwin_Rohman_Resume.pdf',
  github: 'https://github.com/yudanis',
  linkedin: 'https://www.linkedin.com/in/yudanis-rohman',
} as const;

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navItems: NavItem[] = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const about = {
  kicker: 'About me',
  heading: 'Engineering reliable systems, with a focus on practical AI.',
  paragraphs: [
    "I'm a software engineer based in Sidoarjo, Indonesia, with more than 14 years of experience building business applications, enterprise systems, and mission-critical software. My career began in the defense and aviation industry — developing radar monitoring and tactical mission systems deployed across Indonesia — before moving into backend engineering, technical leadership, and product development across startups and medical software.",
    "Today I work across backend architecture, API development, system integration, cloud infrastructure, and AI-powered applications. I've built OCR-driven document workflows, retrieval-augmented generation (RAG) chatbots, and automation tools that reduce repetitive manual work.",
    'I care about software that is reliable, readable, and grounded in real operational needs. Whether I am designing a service, reviewing a pull request, or integrating an LLM into a workflow, my approach is the same: understand the problem deeply, keep the design simple, and ship something that holds up in production.',
    'Currently I am focusing on RAG systems, AI automation, and AI-assisted software development — using tools like Claude, OpenAI Codex, and Windsurf to move faster without compromising engineering quality.',
  ],
  facts: [
    { label: 'Based in', value: 'Sidoarjo, Indonesia' },
    { label: 'Experience', value: '14+ years in software engineering' },
    { label: 'Focus', value: 'RAG, AI automation & backend architecture' },
    { label: 'Domains', value: 'Startups, medical software, defense & aviation' },
  ],
  philosophy: [
    'Reliable by default',
    'Simple over clever',
    'Ship, measure, improve',
  ],
};

export type SkillIconKey =
  | 'server'
  | 'database'
  | 'network'
  | 'cloud'
  | 'brain'
  | 'sparkles';

export type SkillCategory = {
  title: string;
  description: string;
  icon: SkillIconKey;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    title: 'Backend',
    description: 'Services, APIs, and application logic',
    icon: 'server',
    items: ['Node.js', 'NestJS', 'TypeScript', 'Java', 'C#', 'PHP'],
  },
  {
    title: 'Database',
    description: 'Relational, document, and in-memory stores',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB'],
  },
  {
    title: 'Architecture',
    description: 'Designing systems that integrate and scale',
    icon: 'network',
    items: ['REST API', 'GraphQL', 'Microservices', 'System Integration'],
  },
  {
    title: 'Cloud & DevOps',
    description: 'Infrastructure, containers, and delivery',
    icon: 'cloud',
    items: ['AWS', 'GCP', 'Docker', 'Linux', 'CI/CD'],
  },
  {
    title: 'AI Engineering',
    description: 'Turning models into working products',
    icon: 'brain',
    items: ['RAG', 'OCR', 'AI Automation', 'LLM Integration'],
  },
  {
    title: 'AI Development Tools',
    description: 'AI-assisted engineering workflow',
    icon: 'sparkles',
    items: ['Claude', 'OpenAI Codex', 'Windsurf'],
  },
];

export type Experience = {
  company: string;
  location: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    company: 'Jitera',
    location: 'Japan',
    role: 'Full Stack Engineer',
    period: 'May 2024 – December 2026',
    summary:
      'Building AI-powered products and full-stack features across multiple software products in collaboration with cross-functional teams.',
    highlights: [
      'Implemented an AI-enabled document processing workflow for CardCapture, integrating OCR to extract information from paper questionnaires and identity cards and populate application fields.',
      'Implemented a generative AI chatbot using Retrieval-Augmented Generation (RAG), connecting custom document datasets to provide context-grounded responses.',
      'Developed Unixon, a commercial video review and approval application used before content is broadcast by Japanese television stations.',
      'Contribute to multiple software products, working across application features and collaborating with cross-functional teams.',
    ],
    tags: ['TypeScript', 'Node.js', 'NestJS', 'RAG', 'OCR'],
  },
  {
    company: 'Treedots',
    location: 'Singapore',
    role: 'Senior Backend Engineer & Squad Lead',
    period: 'April 2022 – March 2024',
    summary:
      'Owned the Merchant App product module and led a squad delivering a B2B ordering platform across three markets.',
    highlights: [
      'Maintained and delivered features for a B2B Merchant App supporting more than 10,000 orders per month across Singapore, Malaysia, and Indonesia.',
      'Owned the Merchant App module end-to-end: business logic, feature development, maintenance, and ongoing improvements across Android and iOS.',
      'Led and mentored developers, conducted code reviews, and supported engineering quality and knowledge sharing.',
      'Partnered with the Product Manager on sprint planning, task prioritization, delivery tracking, and project execution; facilitated daily stand-ups with cross-functional stakeholders.',
      'Identified opportunities to improve development processes and team efficiency.',
    ],
    tags: ['Backend', 'Squad Lead', 'PostgreSQL', 'REST API'],
  },
  {
    company: 'Infoglobal Teknologi Semesta',
    location: 'Indonesia',
    role: 'Senior Software Engineer',
    period: 'August 2012 – April 2022',
    summary:
      'Developed mission-critical defense and aviation software, including radar monitoring and tactical mission systems deployed across Indonesia.',
    highlights: [
      'Developed and maintained defense and aviation software in collaboration with software, electrical, and mechanical engineering teams.',
      'Implemented and supported the Surveillance Radar Track Monitor (TDAS), deployed across regions of Indonesia.',
      'Developed desktop applications and embedded-system software using Java, C#, and C++ on Linux and Windows.',
      'Maintained radar monitoring software and supporting infrastructure through on-site and remote operations, working directly with clients to understand operational needs.',
      'Contributed to TDAS (radar track monitoring with flight-plan integration), TMS (maritime patrol aircraft mission system integrating navigation, radar, AIS, and FLIR), and CAMD (radar monitoring and early-warning system for BASARNAS with track playback).',
    ],
    tags: ['Java', 'C#', 'C++', 'Linux', 'Embedded Systems'],
  },
];

export const education = [
  {
    degree: 'Bachelor of Applied Science (D4), Information Technology',
    institution: 'Electronic Engineering Polytechnic Institute of Surabaya',
    period: '2012',
    note: 'GPA 3.53',
  },
  {
    degree: 'Diploma, Informatics Management',
    institution: 'Brawijaya University',
    period: '2010',
    note: 'GPA 3.62 · Cum Laude',
  },
];

export type ProjectIconKey =
  | 'scan'
  | 'chat'
  | 'workflow'
  | 'bag'
  | 'wrench';

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  icon: ProjectIconKey;
  /** Public repository URL. Leave empty when the source is not public. */
  githubUrl: string;
  /** Public live demo URL. Leave empty when no public demo exists. */
  demoUrl: string;
  /** Short label shown in place of a source link when none is available. */
  sourceNote: string;
  /** Short label shown in place of a demo link when none is available. */
  demoNote: string;
  /** Set to true to let the card span the full grid width on desktop. */
  wide?: boolean;
};

export const projects: Project[] = [
  {
    name: 'CardCapture',
    tagline: 'AI-powered OCR & form autofill',
    description:
      'An OCR-enabled document processing workflow that extracts information from paper questionnaires and identity cards, then automatically populates application forms.',
    tags: ['OCR', 'AI Automation', 'NestJS', 'TypeScript'],
    icon: 'scan',
    githubUrl: '',
    demoUrl: '',
    sourceNote: 'Private project',
    demoNote: 'Demo on request',
  },
  {
    name: 'RAG Chatbot',
    tagline: 'ChatGPT-like answers, grounded in your documents',
    description:
      'A ChatGPT-like application that answers questions using uploaded documents and custom knowledge sources, connecting document datasets to context-grounded LLM responses.',
    tags: ['RAG', 'LLM Integration', 'Document AI', 'TypeScript'],
    icon: 'chat',
    githubUrl: '',
    demoUrl: '',
    sourceNote: 'Private project',
    demoNote: 'Demo on request',
  },
  {
    name: 'Routineo',
    tagline: 'AI workflow automation for customer conversations',
    description:
      'AI-powered workflow automation for handling customer conversations and reducing repetitive manual work, so teams can focus on higher-value tasks.',
    tags: ['AI Automation', 'LLM Integration', 'Workflow Automation'],
    icon: 'workflow',
    githubUrl: '',
    demoUrl: '',
    sourceNote: 'Private project',
    demoNote: 'Demo on request',
  },
  {
    name: 'Merchant App',
    tagline: 'B2B ordering platform for F&B businesses',
    description:
      'A B2B ordering platform for food and beverage businesses, supporting more than 10,000 orders per month across Singapore, Malaysia, and Indonesia. Owned the product module from business logic to Android and iOS releases.',
    tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'Android & iOS'],
    icon: 'bag',
    githubUrl: '',
    demoUrl: '',
    sourceNote: 'Internal product',
    demoNote: 'Not public',
  },
  {
    name: 'Self-Healing Software Prototype',
    tagline: 'Experimental error monitoring with AI-assisted fixes',
    description:
      'An experimental concept for monitoring application errors, gathering diagnostic context, and generating AI-assisted fixes for developers to review before applying.',
    tags: ['LLM Integration', 'AI Automation', 'Error Monitoring', 'Experimental'],
    icon: 'wrench',
    githubUrl: '',
    demoUrl: '',
    sourceNote: 'Prototype',
    demoNote: 'Experimental',
    wide: true,
  },
];

export const contact = {
  kicker: 'Contact',
  heading: "Let's build something reliable.",
  description:
    'Have a role, a project, or a tough backend problem worth solving? My inbox is always open — email is the best way to reach me.',
  cta: 'Send me an email',
};

export const siteMeta = {
  title: 'Yudanis Taqwin Rohman — Senior Backend Engineer & AI Solutions Engineer',
  description:
    'Portfolio of Yudanis Taqwin Rohman, a software engineer with 14+ years of experience in backend architecture, system integration, and practical AI solutions including RAG and OCR.',
  /** Update this to your final GitHub Pages URL before publishing. */
  url: 'https://yudanis.github.io/',
  ogImage: 'https://yudanis.github.io/og-image.png',
};
