import {
  Award,
  Braces,
  Database,
  GitBranch,
  GraduationCap,
  LaptopMinimal,
  Network,
  ShieldCheck,
  Trophy,
} from 'lucide-react'

export type ProjectCategory = 'AI / ML' | 'Backend' | 'Real-time'

export type Project = {
  name: string
  category: ProjectCategory
  summary: string
  description: string
  technologies: string[]
  features: string[]
  github: string
  liveDemo?: string
  visual: 'skywatch' | 'fieldroom' | 'ecoair' | 'fraud' | 'payment'
  note?: string
}

export const skillGroups = [
  {
    name: 'Languages',
    icon: <Braces size={17} />,
    skills: ['C++', 'Python', 'JavaScript', 'Go', 'PHP'],
  },
  {
    name: 'Backend',
    icon: <Network size={17} />,
    skills: ['FastAPI', 'Node.js', 'Express', 'REST APIs'],
  },
  {
    name: 'Frontend',
    icon: <LaptopMinimal size={17} />,
    skills: ['React'],
  },
  {
    name: 'Databases',
    icon: <Database size={17} />,
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'SQLite', 'Vector databases'],
  },
  {
    name: 'AI / ML',
    icon: <ShieldCheck size={17} />,
    skills: ['Python', 'XGBoost', 'Scikit-learn', 'LangChain', 'RAG', 'Gemini API', 'Embeddings'],
  },
  {
    name: 'Tools',
    icon: <GitBranch size={17} />,
    skills: ['Git', 'GitHub', 'Docker', 'Playwright'],
  },
  {
    name: 'Core CS',
    icon: <GraduationCap size={17} />,
    skills: ['Data structures & algorithms', 'OOP', 'DBMS', 'Operating systems', 'Computer networks', 'System design'],
  },
]

export const projects: Project[] = [
  {
    name: 'Fieldroom — Live Incident Response Platform',
    category: 'Real-time',
    summary: 'A shared incident workspace for emergency responders to coordinate, communicate and track events.',
    description: 'A real-time incident-response platform supporting incident creation, responder collaboration and event tracking through shared rooms.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Socket.IO', 'SQLite', 'Playwright'],
    features: [
      'Creates incidents and gives responders a shared collaboration room.',
      'Synchronizes messages and incident activity with Socket.IO.',
      'Shows simulated drone telemetry and interactive map visualization.',
      'Tracks incident events and responder annotations.',
      'Includes Playwright browser tests and fault-injection scenarios.',
    ],
    github: 'https://github.com/kasishsahu/live-incidenct-response-platform',
    liveDemo: 'https://live-incidenct-response-platform.onrender.com',
    visual: 'fieldroom',
    note: 'Drone movement and telemetry are simulated; the platform does not provide autonomous drone control or real video streaming.',
  },
  {
    name: 'Eco-Air — AI-Powered Air Quality Prediction',
    category: 'AI / ML',
    summary: 'An air-quality prediction app combining an XGBoost model, FastAPI services and contextual recommendations.',
    description: 'An interactive air-quality monitoring application that uses historical environmental data to predict air quality and generate contextual recommendations.',
    technologies: ['Python', 'XGBoost', 'FastAPI', 'React', 'Gemini API'],
    features: [
      'Trains an XGBoost regression model on historical environmental data.',
      'Serves model predictions through FastAPI in a React application.',
      'Uses Gemini API to generate contextual recommendations from predicted air quality.',
    ],
    github: 'https://github.com/kasishsahu/ECO--AIR',
    visual: 'ecoair',
  },
  {
    name: 'Payment Gateway System',
    category: 'Backend',
    summary: 'A payment-processing backend designed around transaction workflows, authentication and idempotency.',
    description: 'A backend-focused payment gateway simulation built with FastAPI and PostgreSQL, with Redis for transaction-related operations.',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'React'],
    features: [
      'Manages transaction processing and transaction status.',
      'Implements authentication and authorization.',
      'Uses idempotency handling for reliable transaction requests.',
      'Persists transaction data in PostgreSQL and integrates Redis.',
    ],
    github: 'https://github.com/kasishsahu/payment-gateway-system',
    visual: 'payment',
  },
  {
    name: 'SkyWatch — Drone Security Analyst Agent',
    category: 'AI / ML',
    summary: 'An AI-assisted drone security analysis system for video, telemetry, search and incident reporting.',
    description: 'An AI-powered drone security analysis system integrating surveillance video frames and telemetry data to retrieve relevant observations and generate incident summaries.',
    technologies: ['Python', 'FastAPI', 'React', 'ChromaDB', 'SQLite', 'OpenCV', 'Gemini API'],
    features: [
      'Processes surveillance footage into frames and correlates observations with telemetry.',
      'Supports semantic, object-based and time-based search with ChromaDB.',
      'Generates security alerts and Gemini-powered incident summaries with fallback handling.',
      'Includes an interactive drone telemetry dashboard.',
    ],
    github: 'https://github.com/kasishsahu/drone-security-analyst-agent',
    liveDemo: 'https://drone-security-analyst-agent-phi.vercel.app/',
    visual: 'skywatch',
  },
  {
    name: 'Fraud Detection & Risk Analysis',
    category: 'AI / ML',
    summary: 'A supervised-learning workflow for identifying fraudulent transactions in a severely imbalanced dataset.',
    description: 'A machine-learning system that classifies financial transactions as fraudulent or legitimate while addressing severe class imbalance.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Matplotlib', 'Seaborn'],
    features: [
      'Preprocesses data and uses a stratified train-test split.',
      'Applies SMOTE only to the training data.',
      'Compares Logistic Regression, Decision Tree, Random Forest and XGBoost.',
      'Evaluates precision, recall, F1-score and ROC-AUC.',
      'Uses a custom decision threshold with emphasis on minimizing false negatives.',
    ],
    github: 'https://github.com/rd4554/FraudDetection',
    visual: 'fraud',
  },
]

export const experience = [
  {
    organization: 'S.N. Bose Summer Internship',
    kind: 'INTERNSHIP · NIT SILCHAR',
    role: 'Machine Learning Intern',
    period: 'MAY 2026 — JUL 2026',
    description: 'Developed a supervised learning system to classify financial transactions as fraudulent or legitimate.',
    highlights: ['Data preprocessing & EDA', 'SMOTE for class imbalance', 'Model evaluation'],
  },
  {
    organization: 'Electronics and Communication Society',
    kind: 'LEADERSHIP',
    role: 'Senior Executive',
    period: 'NIT SILCHAR',
    description: 'Coordinated team activities, supported event planning and contributed to execution and task management.',
  },
  {
    organization: 'Gyansagar',
    kind: 'VOLUNTEERING',
    role: 'Volunteer',
    period: 'NIT SILCHAR',
    description: 'Trained 50+ learners in Excel, PowerPoint and Word through practical learning sessions.',
    highlights: ['50+ learners supported'],
  },
  {
    organization: 'Junior Media and Graphics Design Team',
    kind: 'CAMPUS COMMUNITY',
    role: 'Design team member',
    period: 'NIT SILCHAR',
    description: 'Created 20+ promotional designs and visual materials for college events and activities.',
    highlights: ['20+ promotional designs'],
  },
]

export const achievements = [
  {
    title: '400+ LeetCode problems',
    description: 'Consistent data structures and algorithmic problem-solving practice.',
    icon: <Braces size={19} />,
  },
  {
    title: 'Cricket Tournament winner',
    description: 'Winner — Spectrum Fit 2026, NIT Silchar.',
    icon: <Trophy size={19} />,
  },
  {
    title: 'Projects across disciplines',
    description: 'AI/ML, backend engineering and real-time application development.',
    icon: <Award size={19} />,
  },
]

export const education = {
  institution: 'National Institute of Technology Silchar',
  degree: 'B.Tech — Electronics and Communication Engineering',
  period: '2023 — 2027',
  location: 'Silchar, Assam, India',
  cgpa: '7.01',
  prior: [
    { level: 'CLASS XII', school: 'R.D. Senior Secondary School', score: '87.2%', note: 'Assam, India' },
    { level: 'CLASS X', school: 'R.D. English Academy', score: '91.16%', note: 'Assam, India' },
  ],
}
