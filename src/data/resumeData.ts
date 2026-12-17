export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  navLabel: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export interface ExperienceStream {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  inputLabel: string;
  engineStack: string[];
  outcomeLabel: string;
}

export interface EducationEntry {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  score: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export type SkillDiscipline = 'engineering' | 'cloud' | 'creative';

export interface SkillGroup {
  id: string;
  title: string;
  discipline: SkillDiscipline;
  disciplineLabel: string;
  summary: string;
  skills: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  category: 'AI & Operations' | 'Quick Commerce' | 'Hackathon' | 'Security' | 'IoT Hackathon';
  featured?: boolean;
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNodes: {
    stage: string;
    detail: string;
  }[];
  visualKey: 'portal' | 'technokart' | 'sarathi' | 'password-manager' | 'helmet-iot';
}

export interface WebProperty {
  name: string;
  url: string;
  role: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'opening', number: '01', label: 'The Hook', navLabel: 'Intro' },
  { id: 'story', number: '02', label: 'The Story', navLabel: 'Story' },
  { id: 'journey', number: '03', label: 'The Journey', navLabel: 'Journey' },
  { id: 'craft', number: '04', label: 'The Craft', navLabel: 'Craft' },
  { id: 'showcase', number: '05', label: 'The Showcase', navLabel: 'Showcase' },
  { id: 'contact', number: '06', label: 'The Finale', navLabel: 'Contact' },
];

export const PROFILE = {
  name: 'Saharsh Sharma',
  title: 'AI Engineer & Full-Stack Developer',
  subtitle: 'Cloud Automation & Scalable Web Systems',
  headline: 'Building AI products, cloud pipelines, and full-stack web systems that ship.',
  location: 'Kolkata, India',
  remoteContext: 'Remote (Austin, TX) with iStart Valley',
  phone: '+91-9051589751',
  phoneHref: 'tel:+919051589751',
  email: 'mithuhno3@gmail.com',
  emailHref: 'mailto:mithuhno3@gmail.com',
  linkedinLabel: 'linkedin.com/in/saharsh-sharma-83839b315',
  linkedinHref: 'https://www.linkedin.com/in/saharsh-sharma-83839b315',
  portraitPath: '/assets/aistudio/Modern_Corporate_Portrait_abe86b66.png',
  resumePdfPath: '/assets/aistudio/Saharsh_Sharma_ISV_-_Updated_Resume_f4abb646.pdf',
};

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '8.72',
    label: 'CGPA · B.Tech CS (AI)',
    context: 'Techno India University (2022 – 2026)',
  },
  {
    value: '7',
    label: 'Live Workstreams Shipped',
    context: 'Promoted from Intern to Full-Time at iStart Valley',
  },
  {
    value: '10-Min',
    label: 'Campus Delivery Architecture',
    context: 'Lead Developer for TechnoKart Quick Commerce',
  },
  {
    value: '3',
    label: 'Industry Credentials',
    context: 'AWS ML Foundations · AICTE AI & ML · IBM Virtual Agents',
  },
];

export const STORY_CHAPTERS = [
  {
    index: '01',
    heading: 'AI systems engineered for real operations',
    body: 'From Google Gemini API conversational agents and semantic product search to machine learning recommendation engines, every model integration is built to eliminate manual friction and serve people at scale.',
  },
  {
    index: '02',
    heading: 'Full-stack architecture paired with cloud automation',
    body: 'Whether deploying live PHP Stripe payment gateways, React and Firebase student ecosystems, or Python pipelines across Google Cloud and SMTP ecosystems, the focus stays on dependable, end-to-end production systems.',
  },
  {
    index: '03',
    heading: 'Technical execution amplified by creative direction',
    body: 'Beyond code and infrastructure, hands-on mastery in DaVinci Resolve, Premiere Pro, Photoshop, and Technical SEO / AEO allows products to launch with crisp storytelling and measurable organic reach across five social channels.',
  },
];

export const WORK_EXPERIENCE = {
  role: 'Creative Technology & Automation Engineer',
  company: 'iStart Valley',
  location: 'Remote (Austin, TX)',
  progression: 'Promoted from Intern to Full-Time',
  period: 'Nov 2025 – Present',
  streams: [
    {
      id: 'payment-gateway',
      index: '01',
      title: 'Live Payment Gateway (PHP & Stripe)',
      category: 'FinTech & Checkout',
      summary:
        'Engineered and deployed a live PHP payment gateway integrating the Stripe API with a customized checkout flow to securely process program and internship fees.',
      inputLabel: 'Program & Internship Enrollments',
      engineStack: ['PHP', 'Stripe API', 'Custom Checkout Flow'],
      outcomeLabel: 'Secure live fee processing in production',
    },
    {
      id: 'youtube-seo',
      index: '02',
      title: 'Cloud YouTube SEO Automation (GCP & Python)',
      category: 'Cloud Pipeline',
      summary:
        'Built a Python automation pipeline on Google Cloud (GCP) using YouTube Data API v3 to programmatically optimize channel-wide metadata, titles, tags, and descriptions.',
      inputLabel: 'Channel Video Library',
      engineStack: ['Google Cloud (GCP)', 'Python', 'YouTube Data API v3'],
      outcomeLabel: 'Programmatic metadata, titles, tags & descriptions',
    },
    {
      id: 'portals-chatbots',
      index: '03',
      title: 'Full-Stack Portals & AI Chatbots',
      category: 'AI & Web Apps',
      summary:
        'Developed production React.js and Firebase web applications—including a Student Portal, Task Management System, and Gemini API AI chatbots—to automate onboarding and 24/7 support.',
      inputLabel: 'Remote Cohorts & Interns',
      engineStack: ['React.js', 'Firebase', 'Google Gemini API'],
      outcomeLabel: 'Automated onboarding & 24/7 AI cohort support',
    },
    {
      id: 'smtp-automation',
      index: '04',
      title: 'Python SMTP & Email Automation',
      category: 'Email Workflows',
      summary:
        'Built automated email workflows across Google and Zoho ecosystems using Python SMTP for enrollment confirmations, payment alerts, and follow-ups, alongside Mailchimp email marketing campaigns.',
      inputLabel: 'Enrollment, Campaign & Payment Triggers',
      engineStack: ['Python SMTP', 'Google Ecosystem', 'Zoho Ecosystem', 'Mailchimp'],
      outcomeLabel: 'Automated confirmations, alerts & targeted campaigns',
    },
    {
      id: 'crm-database',
      index: '05',
      title: 'CRM & Database Management',
      category: 'Data Operations',
      summary:
        'Independently managed student pipelines, data centralization, and automated workflows using Airtable and HubSpot CRM.',
      inputLabel: 'Student & Cohort Records',
      engineStack: ['Airtable API & Interfaces', 'HubSpot CRM'],
      outcomeLabel: 'Centralized pipelines & automated CRM sync',
    },
    {
      id: 'web-seo-aeo',
      index: '06',
      title: 'Web Engineering, SEO & AEO',
      category: 'Growth & Search',
      summary:
        'Managed iStartValley.org and thedayofgratitude.org (Joomla, RS Form Pro); boosted organic visibility through Technical SEO, AEO, structured data, and nonprofit Google Ads.',
      inputLabel: 'iStartValley.org & thedayofgratitude.org',
      engineStack: ['Joomla', 'RS Form Pro', 'Technical SEO & AEO', 'Structured Data', 'Google Ads'],
      outcomeLabel: 'Boosted organic visibility & search performance',
    },
    {
      id: 'video-social',
      index: '07',
      title: 'Video Production & Social Media',
      category: 'Creative Media',
      summary:
        'Produced and edited promotional videos, reels, testimonials, event highlights, and marketing creatives for Instagram, YouTube, LinkedIn, Facebook, and TikTok using AI creative tools.',
      inputLabel: 'Events, Testimonials & Campaigns',
      engineStack: ['DaVinci Resolve', 'Adobe Premiere Pro', 'CapCut Pro', 'AI Creative Tools'],
      outcomeLabel: 'Multi-channel growth across 5 social platforms',
    },
  ] as ExperienceStream[],
};

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech',
    period: '2022 – 2026',
    degree: 'B.Tech in Computer Science (AI)',
    institution: 'Techno India University',
    location: 'Kolkata, WB',
    score: 'CGPA: 8.72',
  },
  {
    id: 'isc',
    period: '2021',
    degree: 'Higher Secondary (ISC)',
    institution: 'Little Star High School',
    location: 'Howrah, WB',
    score: '81.2%',
  },
  {
    id: 'icse',
    period: '2019',
    degree: 'Secondary (ICSE)',
    institution: 'Little Star High School',
    location: 'Howrah, WB',
    score: '78.8%',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'aws-ml',
    title: 'AWS Academy Graduate – AWS Machine Learning Foundations',
    issuer: 'AWS Academy',
    focus: 'Machine Learning Foundations & Cloud ML',
  },
  {
    id: 'aicte-aiml',
    title: 'AI & ML Virtual Internship (AICTE)',
    issuer: 'AICTE',
    focus: 'Applied Artificial Intelligence & Machine Learning',
  },
  {
    id: 'ibm-agents',
    title: 'IBM TechXchange Dev Day: Virtual Agents',
    issuer: 'IBM TechXchange',
    focus: 'Conversational AI & Virtual Agent Systems',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-llm',
    title: 'AI & LLM Engineering',
    discipline: 'engineering',
    disciplineLabel: 'Engineering & AI',
    summary: 'Production conversational agents, Gemini integrations, and ML workflows.',
    skills: [
      'AI Chatbots & Conversational Agents',
      'Google Gemini API',
      'Prompt Engineering',
      'Machine Learning',
      'Deep Learning',
      'Data Analytics',
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    discipline: 'engineering',
    disciplineLabel: 'Engineering & AI',
    summary: 'Polyglot foundation spanning systems, backend automation, and modern web.',
    skills: ['Python', 'JavaScript (ES6+)', 'PHP', 'Java', 'C++', 'C'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack & Web',
    discipline: 'engineering',
    disciplineLabel: 'Engineering & AI',
    summary: 'Responsive portals, payment gateways, REST integrations, and CMS platforms.',
    skills: [
      'React.js',
      'Vite',
      'Firebase',
      'Stripe API',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'RESTful APIs',
      'JSON',
      'Axios',
      'Fetch API',
      'Joomla',
      'RS Form Pro',
    ],
  },
  {
    id: 'embedded-iot',
    title: 'Embedded & IoT Systems',
    discipline: 'engineering',
    disciplineLabel: 'Engineering & AI',
    summary: 'Hardware prototyping, wireless microcontroller links, and real-time safety firmware.',
    skills: [
      'ESP32',
      'Arduino',
      'RF Modules',
      'Firmware Development',
      'Hardware Prototyping',
    ],
  },
  {
    id: 'cloud-automation',
    title: 'Cloud & Automation',
    discipline: 'cloud',
    disciplineLabel: 'Cloud & Data',
    summary: 'Programmatic GCP pipelines, SMTP triggers, and automated CRM workflows.',
    skills: [
      'Google Cloud Platform (GCP)',
      'AWS',
      'YouTube Data API v3',
      'Python SMTP Automation',
      'Airtable API & Interfaces',
      'HubSpot CRM',
    ],
  },
  {
    id: 'databases-devops',
    title: 'Databases & DevOps',
    discipline: 'cloud',
    disciplineLabel: 'Cloud & Data',
    summary: 'Relational, NoSQL, real-time document stores, and version control.',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'Realm', 'Git', 'GitHub'],
  },
  {
    id: 'growth-search',
    title: 'Growth & Search',
    discipline: 'cloud',
    disciplineLabel: 'Cloud & Data',
    summary: 'Search engineering and audience campaigns for organic and answer-engine discovery.',
    skills: ['Technical SEO', 'AEO', 'Structured Data', 'Google Ads', 'Mailchimp'],
  },
  {
    id: 'video-production',
    title: 'Video Editing & Production',
    discipline: 'creative',
    disciplineLabel: 'Creative & Media',
    summary: 'End-to-end storytelling for reels, promos, testimonials, and event highlights.',
    skills: [
      'DaVinci Resolve',
      'Adobe Premiere Pro',
      'CapCut Pro',
      'Reels & Promos',
      'Testimonials',
      'Event Highlights',
    ],
  },
  {
    id: 'design-ai-creatives',
    title: 'Design & AI Creatives',
    discipline: 'creative',
    disciplineLabel: 'Creative & Media',
    summary: 'Visual collateral and campaign assets accelerated with AI creative workflows.',
    skills: [
      'Adobe Photoshop',
      'Canva Pro',
      'Flyers & Banners',
      'Brochures',
      'Presentations',
      'AI-Enabled Creative Tools',
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    discipline: 'creative',
    disciplineLabel: 'Creative & Media',
    summary: 'Content creation and audience growth across five global platforms.',
    skills: ['Instagram', 'YouTube', 'LinkedIn', 'Facebook', 'TikTok'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'student-portal-ecosystem',
    title: 'Student Portal, Task Manager & AI Support Ecosystem',
    subtitle: 'Centralized operations platform for remote cohorts & program teams',
    role: 'Production',
    category: 'AI & Operations',
    featured: true,
    stack: [
      'React.js',
      'Python (SMTP & Automation)',
      'Gemini API',
      'Airtable API',
      'REST APIs',
      'Tailwind CSS',
    ],
    summary:
      'A unified production ecosystem replacing fragmented manual spreadsheets and repetitive cohort queries with real-time task orchestration, onboarding dashboards, SMTP triggers, and embedded Gemini AI support.',
    highlights: [
      'Developed a centralized Student Portal and Task Management System for remote program teams, featuring real-time task assignment, intern onboarding dashboards, and automated Python SMTP notification triggers.',
      'Embedded custom AI Chatbots to streamline student support and reduce repetitive manual operations across cohorts.',
    ],
    architectureNodes: [
      { stage: 'Frontend Hub', detail: 'React.js + Tailwind CSS dashboards for cohorts & remote teams' },
      { stage: 'Data Layer', detail: 'Airtable API & REST APIs syncing tasks and onboarding state' },
      { stage: 'Automation', detail: 'Python SMTP notification triggers for milestones & updates' },
      { stage: 'AI Support', detail: 'Embedded Google Gemini API chatbots for 24/7 cohort Q&A' },
    ],
    visualKey: 'portal',
  },
  {
    id: 'technokart',
    title: 'TechnoKart – AI-Powered Quick Commerce Platform',
    subtitle: '10-minute campus delivery platform with semantic search & AI assistant',
    role: 'Lead Developer & Team Leader',
    category: 'Quick Commerce',
    stack: ['React (Vite)', 'Tailwind CSS', 'Firebase', 'Google Cloud (GCP)', 'Google Gemini API'],
    summary:
      'Led full-stack architecture, team execution, and cloud deployment for a 10-minute campus delivery app giving students and staff rapid access to essentials with real-time order tracking.',
    highlights: [
      'Led full-stack architecture and cloud deployment of a 10-minute campus delivery platform at Techno India University with real-time order tracking and a scalable Firebase backend.',
      'Integrated Google Gemini API to power semantic product search and an intelligent in-app shopping assistant.',
    ],
    architectureNodes: [
      { stage: 'Storefront', detail: 'React (Vite) + Tailwind CSS rapid checkout & order tracker' },
      { stage: 'Live Backend', detail: 'Scalable Firebase & Google Cloud (GCP) deployment' },
      { stage: 'AI Commerce', detail: 'Google Gemini API semantic search & shopping assistant' },
    ],
    visualKey: 'technokart',
  },
  {
    id: 'sarathi',
    title: 'Sarathi – Your AI Future Self (Technothon)',
    subtitle: 'AI mentorship engine showcased at Technothon',
    role: 'Team Lead',
    category: 'Hackathon',
    stack: ['Python', 'Machine Learning', 'AI Recommendation Algorithms'],
    summary:
      'Directed team development of an AI mentorship platform delivering customized study schedules, mindset coaching, daily routines, and holistic wellness plans.',
    highlights: [
      'Directed team development of an AI mentorship platform generating personalized exam prep schedules, daily routines, and holistic wellness plans; showcased at Technothon.',
      'Built a recommendation engine tailored for customized study schedules and student mindset coaching.',
    ],
    architectureNodes: [
      { stage: 'Student Profile', detail: 'Goals, exam dates, and daily routine inputs' },
      { stage: 'ML Engine', detail: 'Python & AI recommendation algorithms' },
      { stage: 'Mentor Output', detail: 'Exam prep schedules, mindset coaching & wellness plans' },
    ],
    visualKey: 'sarathi',
  },
  {
    id: 'password-manager',
    title: 'Password Manager Application',
    subtitle: 'Privacy-first encrypted credential vault with dual-tier persistence',
    role: 'Independent Developer',
    category: 'Security',
    stack: ['React.js', 'Tailwind CSS', 'Firebase', 'SQL'],
    summary:
      'Independently engineered an end-to-end credential management platform focused on data privacy, robust encryption, and secure storage protocols.',
    highlights: [
      'Built the complete end-to-end credential platform independently with robust encryption and secure storage protocols.',
      'Developed a responsive React.js and Tailwind CSS interface backed by Firebase and SQL backend services.',
    ],
    architectureNodes: [
      { stage: 'Client Vault UI', detail: 'Responsive React.js + Tailwind CSS credential workspace' },
      { stage: 'Privacy Layer', detail: 'Robust encryption & secure storage protocols' },
      { stage: 'Backend Services', detail: 'Managed persistence across Firebase & SQL databases' },
    ],
    visualKey: 'password-manager',
  },
  {
    id: 'helmet-iot',
    title: 'Helmet-Based IoT Safety System',
    subtitle: 'Wireless smart-helmet ignition interlock prototype built on ESP32',
    role: 'Hardware & Firmware Lead',
    category: 'IoT Hackathon',
    stack: ['ESP32', 'Arduino', 'RF Modules'],
    summary:
      'Designed and built a real-time IoT rider safety prototype that wirelessly verifies helmet wear before enabling motorcycle ignition.',
    highlights: [
      'Led hardware design and firmware development for the entire smart-helmet safety prototype.',
      'Engineered a reliable wireless link between helmet and bike using ESP32, Arduino, and RF modules for real-time ignition safety.',
    ],
    architectureNodes: [
      { stage: 'Helmet Unit', detail: 'Wear-detection sensor & RF transmitter module' },
      { stage: 'Wireless Link', detail: 'Real-time ESP32 + RF telemetry bridge to vehicle' },
      { stage: 'Ignition Gate', detail: 'Arduino/ESP32 controller preventing ignition without helmet' },
    ],
    visualKey: 'helmet-iot',
  },
];

export const MANAGED_PROPERTIES: WebProperty[] = [
  {
    name: 'iStartValley.org',
    url: 'https://istartvalley.org',
    role: 'Web Engineering · Joomla · Technical SEO & AEO · Nonprofit Google Ads',
  },
  {
    name: 'thedayofgratitude.org',
    url: 'https://thedayofgratitude.org',
    role: 'Web Engineering · Joomla & RS Form Pro · Structured Data & Search Growth',
  },
];

export const MARQUEE_ITEMS = [
  'AI & LLM Engineering',
  'Full-Stack Web Systems',
  'Cloud Automation on GCP',
  'Stripe Payment Gateways',
  'Google Gemini API',
  'Python SMTP Workflows',
  'Technical SEO & AEO',
  'Video & Creative Production',
];
