export const SECTIONS = [
  { id: 'home', num: '01', name: 'Home', label: '01 — HOME' },
  { id: 'skills', num: '02', name: 'Skills', label: '02 — SKILLS' },
  { id: 'work', num: '03', name: 'Work', label: '03 — WORK' },
  { id: 'contact', num: '04', name: 'Contact', label: '04 — CONTACT' },
]

export const SKILL_GROUPS = [
  {
    title: 'Programming',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Node.js', 'Express.js'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code'],
  },
  {
    title: 'AI / Generative AI',
    skills: ['LLM Fundamentals', 'LangChain', 'LangGraph', 'Generative AI', 'Prompting'],
  },
]

export const PROJECTS = [
  {
    name: 'Auralis',
    kicker: 'GENERATIVE AI / FULL STACK',
    blurb:
      'AI-powered sales intelligence platform that analyzes customer conversations to surface objections, buyer personas, and sentiment — then generates adaptive, context-aware responses with a LangGraph multi-agent pipeline and RAG.',
    tech: [
      'React',
      'TypeScript',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'Gemini',
      'RAG',
      'FAISS',
      'PostgreSQL',
      'Redis',
      'Docker',
      'WebSockets',
    ],
    live: 'https://auralis-client-five.vercel.app/',
    github: 'https://github.com/simba12-gif/auralisAI',
    image: '/projects/auralis.webp',
  },
  {
    name: 'LeadForge',
    kicker: 'LEAD SCORING / AUTOMATION',
    blurb: 'A Python pipeline that enriched and scored 291 enterprise AI leads using nine signals, then drafted personalized email and LinkedIn messages. LeadForge placed third at ThinkRoot × Vortex ’26.',
    tech: ['Python', 'Clay', 'GPT-4o', 'n8n'],
    live: 'https://leadforge-three-tau.vercel.app/',
    github: 'https://github.com/simba12-gif/LeadForge',
    image: '/projects/leadforge.webp',
  },
  {
    name: 'Skin Disease Classification',
    kicker: 'COMPUTER VISION / DEEP LEARNING',
    blurb: 'An experimental image classifier for 22 skin disease categories. It combines EfficientNet-B0 features with filters at three scales and channel attention to capture patterns of different sizes.',
    tech: ['Python', 'PyTorch', 'EfficientNet-B0'],
    github: 'https://github.com/simba12-gif/skin-disease-classification',
    image: '/projects/skin-classifier.svg',
  },
]

// Curated display order for Behind the Code.
export const REPOSITORIES = {
  auralisAI: 'AI sales coach',
  MindFlow: 'Student wellness dashboard',
  dblens: 'DBLens · SQL visualization',
  TrustFix: 'Local services marketplace',
  'skin-disease-classification': 'Skin Disease Classification',
  LeadForge: 'Lead scoring and outreach',
  MedVerify: 'Document verification',
}

// Verified fallbacks for first load and offline use.
export const NUMBERS = [
  {
    provider: 'leetcode',
    verified: '2026-12-19',
    value: '402',
    label: 'LeetCode problems solved',
    note: '169 easy · 197 medium · 36 hard',
  },
  {
    provider: 'github',
    verified: '2026-12-19',
    value: '15',
    label: 'GitHub repositories',
    note: 'Public repositories',
  },
  {
    value: String(PROJECTS.length).padStart(2, '0'),
    label: 'Featured projects',
    note: 'Full stack & applied AI',
  },
  {
    value: String(SKILL_GROUPS.flatMap((g) => g.skills).length),
    label: 'Technologies in the toolkit',
    note: 'from React to LangGraph',
  },
]

export const CONTACTS = [
  {
    label: 'Email',
    value: 'kakiharshita@gmail.com',
    href: 'mailto:kakiharshita@gmail.com',
    icon: 'mail',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/kaki-harshita',
    href: 'https://linkedin.com/in/kaki-harshita',
    icon: 'linkedin',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/simba12-gif',
    href: 'https://github.com/simba12-gif',
    icon: 'github',
    external: true,
  },
  {
    label: 'LeetCode',
    value: 'leetcode.com/u/harshita404',
    href: 'https://leetcode.com/u/harshita404',
    icon: 'leetcode',
    external: true,
  },
]
