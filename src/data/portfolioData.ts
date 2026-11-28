import verivaultImg from '../assets/images/project_verivault_1795830930255.jpg';
import skyrayImg from '../assets/images/project_skyray_holidays_1795830931485.jpg';
import waterQualityImg from '../assets/images/project_water_quality_1795827059595.jpg';
import trafficAnalyzerImg from '../assets/images/project_traffic_analyzer_1795827058299.jpg';

export type ProjectCategory =
  | 'All'
  | 'AI & Forensics'
  | 'Full-Stack'
  | 'AI & ML'
  | 'Computer Vision';

export interface PipelineStage {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: ProjectCategory[];
  year: string;
  statusBadge: string;
  summary: string;
  architecture: string;
  pipelineSteps?: PipelineStage[];
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  mode: string;
  period: string;
  summary: string;
  deliverables: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  metricLabel: string;
  metricValue: string;
}

export type SkillGroupId =
  | 'All'
  | 'Languages & Frameworks'
  | 'Tools & Environments'
  | 'AI & Agentic Development'
  | 'Practices & Leadership';

export interface SkillGroup {
  id: Exclude<SkillGroupId, 'All'>;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface CredentialDossier {
  recordNumber: string;
  filingAuthority: string;
  framework: string;
  abstract: string;
  architectureStages: PipelineStage[];
  verifyPortalUrl: string;
  verifyPortalLabel: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  url?: string;
  dossier?: CredentialDossier;
}

export const PROFILE = {
  name: 'Abdul Rahman M',
  shortName: 'Abdul Rahman',
  navSubtitle: 'AI Engineer & Full-Stack',
  role: 'AI Engineer & Full-Stack Developer',
  focus: 'AI Infrastructure & Automation',
  location: 'Tamil Nadu, India',
  availability: 'Open to Opportunities',
  email: 'rahman14122004@gmail.com',
  githubUrl: 'https://github.com/Ar141204',
  githubHandle: 'github.com/Ar141204',
  linkedinUrl: 'https://linkedin.com/in/rahman141204',
  linkedinHandle: 'linkedin.com/in/rahman141204',
  resumeUrl: '/assets/aistudio/Abdul_Rahman_d38fe94a.pdf',
  portraitUrl: '/abdul-rahman.png',
  headline: 'BUILD SCALABLE SOFTWARE & APPLIED AI SYSTEMS.',
  lead:
    "Computer Science graduate (B.Tech CSE '26) and published patent inventor crafting production ready full stack applications, hybrid LLM pipelines, enterprise SQL data systems, and applied machine learning infrastructure with Python, FastAPI, Node.js, React, and Linux.",
};

export const HERO_METRICS = [
  {
    value: '8.5 / 10',
    label: "B.Tech CSE '26 CGPA",
    href: '#education',
  },
  {
    value: '38',
    label: 'Districts Modeled via Satellite AI',
    href: '#projects',
  },
  {
    value: '4',
    label: 'Leadership & Industry Roles',
    href: '#experience',
  },
  {
    value: '7',
    label: 'Verified Credentials & Patent',
    href: '#credentials',
  },
];

export const MARQUEE_ITEMS = [
  'AI Infrastructure',
  'Full-Stack Engineering',
  'Document Forensics',
  'Automation Workflows',
  'Hybrid LLM Verification',
  'Enterprise SQL Systems',
  'Computer Vision Pipelines',
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Full-Stack Architecture',
    detail:
      'Designing maintainable web apps, APIs, and client platforms from database to UI.',
  },
  {
    index: '02',
    title: 'Automation Workflows',
    detail:
      'Orchestrating operational pipelines with n8n, Make, and custom Python services.',
  },
  {
    index: '03',
    title: 'AI Infrastructure',
    detail:
      'Bridging research models into containerized, deployment ready services with verified reliability.',
  },
  {
    index: '04',
    title: 'Technical Leadership',
    detail:
      'Leading early stage AI engineering and mentoring student builders across hackathons and clubs.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'verivault',
    index: '01',
    title: 'VeriVault',
    subtitle: 'Financial Document Forensic Audit Platform',
    category: 'AI & Forensics',
    tags: ['All', 'AI & Forensics', 'Full-Stack', 'AI & ML'],
    year: '2026',
    statusBadge: 'IN DEVELOPMENT',
    summary:
      'Forensic document verification console engineered to detect PDF tampering, editing software metadata anomalies, and financial math discrepancies.',
    architecture:
      'Built on a Python and FastAPI forensic processing engine paired with a React audit dashboard, combining PyMuPDF structural inspection, NumPy Error Level Analysis heatmaps, and automated decimal line item reconciliation.',
    pipelineSteps: [
      {
        step: '01',
        title: 'Metadata & Structural Audit',
        detail:
          'PyMuPDF parses PDF object trees, producer trails, incremental revisions, and font substitutions to expose post export editing.',
      },
      {
        step: '02',
        title: 'NumPy Error Level Analysis',
        detail:
          'Rasterized document regions are recompressed and diffed via NumPy arrays to highlight spliced or altered pixel zones.',
      },
      {
        step: '03',
        title: 'Financial Decimal Reconciliation',
        detail:
          'Exact decimal verification cross checks invoice line items, taxes, and grand totals to surface silent arithmetic manipulation.',
      },
    ],
    highlights: [
      'Combines PyMuPDF metadata inspection, NumPy Error Level Analysis heatmaps, and decimal reconciliation.',
      'Flags suspicious PDF producer software trails, font swaps, and revision history mismatches.',
      'Performs exact financial arithmetic verification across invoice and statement totals.',
    ],
    stack: ['Python', 'FastAPI', 'PyMuPDF', 'NumPy ELA', 'React'],
    image: verivaultImg,
    imageAlt:
      'Isometric forensic financial document audit grid with amber Error Level Analysis heatmap contours',
    featured: true,
  },
  {
    id: 'skyray-holidays',
    index: '02',
    title: 'SkyRay Holidays',
    subtitle: 'Travel & Holiday Booking Web Platform',
    category: 'Full-Stack',
    tags: ['All', 'Full-Stack'],
    year: '2026',
    statusBadge: 'LIVE CLIENT DEPLOYMENT',
    summary:
      'End to end freelance production website built for a commercial travel client, featuring custom tour packages, interactive itinerary browsing, and direct booking inquiries.',
    architecture:
      'Developed with React, modern JavaScript, and Tailwind CSS for rapid mobile and desktop rendering, structured around custom destination catalogs and streamlined lead capture deployed on Vercel.',
    highlights: [
      'Responsive, conversion focused travel web experience deployed live for commercial client operations.',
      'Interactive itinerary and curated tour package browsing tailored for holiday travelers.',
      'Direct inquiry workflows built for fast client response and booking conversion.',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Vercel', 'Freelance'],
    image: skyrayImg,
    imageAlt:
      'Minimalist coastal architectural resort silhouette with amber sun arc and flight trajectory curves',
    githubUrl: 'https://github.com/Ar141204/SkyRayHolidays',
    liveUrl: 'https://skyrayholidays.com',
    featured: true,
  },
  {
    id: 'water-quality-forecast',
    index: '03',
    title: 'Water Quality Forecast System',
    subtitle: 'Satellite Environmental Intelligence',
    category: 'AI & ML',
    tags: ['All', 'AI & ML', 'Full-Stack'],
    year: '2025',
    statusBadge: 'LIVE DEPLOYMENT',
    summary:
      'Ensemble AI platform forecasting Chlorophyll-a levels and environmental water risk across all 38 Tamil Nadu districts using Google Earth Engine satellite imagery.',
    architecture:
      'Combines Prophet, ARIMA, and LSTM forecasting pipelines in Python with a Node.js and Express API layer, interactive Chart.js telemetry dashboards, and containerized Docker deployment.',
    highlights: [
      'Ingests multi-temporal satellite indices across 38 regional districts via Google Earth Engine.',
      'Blends statistical (ARIMA, Prophet) and sequence (LSTM) models for resilient seasonal forecasting.',
      'Deployed live as a production ready web service with district level risk visualizations.',
    ],
    stack: ['Python', 'Node.js', 'Express', 'Prophet', 'ARIMA', 'AI'],
    image: waterQualityImg,
    imageAlt:
      'Isometric hydrological contour and forecast visualization of Tamil Nadu river basins',
    githubUrl:
      'https://github.com/Ar141204/Water-Quality-Forecast-Analytics-System',
    liveUrl: 'https://water-quality-intelligence.onrender.com/',
    featured: true,
  },
  {
    id: 'traffic-density-analyzer',
    index: '04',
    title: 'Traffic Density Analyzer',
    subtitle: 'Real Time Computer Vision',
    category: 'Computer Vision',
    tags: ['All', 'Computer Vision', 'AI & ML'],
    year: '2025',
    statusBadge: 'LIVE DEPLOYMENT',
    summary:
      'Intelligent urban traffic monitoring system estimating live congestion and vehicle density using YOLOv8 object detection served via a Python Flask application.',
    architecture:
      'Processes live and recorded road feeds through YOLOv8 inference workers to classify vehicle counts per frame and surface real time congestion metrics in a lightweight web console.',
    highlights: [
      'Per-frame multi-class vehicle detection powered by YOLOv8 inference.',
      'Computes structured density thresholds for intersection monitoring and flow analysis.',
      'Served through a modular Flask web backend engineered for low latency inspection.',
    ],
    stack: ['Python', 'Flask', 'YOLOv8', 'Computer Vision'],
    image: trafficAnalyzerImg,
    imageAlt:
      'Aerial urban intersection rendered with amber computer vision vehicle trajectories',
    githubUrl: 'https://github.com/Ar141204/Traffic-Density-Analyzer',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vyntrix-technologies',
    role: 'Cofounder & AI Systems Architect',
    company: 'Vyntrix Technologies',
    location: 'India',
    mode: 'Cofounder',
    period: '2026 – Present',
    summary:
      'Building AI powered financial fraud detection and document forensics platforms using computer vision, metadata inspection, and modern full stack architecture.',
    deliverables: [
      'Architecting VeriVault for automated PDF tampering detection, Error Level Analysis, and financial math reconciliation.',
      'Designing Python, FastAPI, and React pipelines for high accuracy forensic verification workflows.',
      'Leading product strategy, core AI system design, and engineering execution from inception.',
    ],
  },
  {
    id: 'kuttypixel',
    role: 'AI Division Lead – Internship',
    company: 'Kutty Pixel Inc.',
    location: 'Ontario, Canada',
    mode: 'Remote',
    period: 'Sept 2025 – 2026',
    summary:
      'Leading the AI division at an early stage startup, architecting core AI infrastructure, automation workflows, and deployment ready systems.',
    deliverables: [
      'Architected modular AI service pipelines built for predictable startup deployment.',
      'Designed cross tool automation workflows connecting inference APIs and operational data via n8n and Make.',
      'Defined engineering standards and technical direction across the AI division.',
    ],
  },
  {
    id: 'blue-screen-club',
    role: 'Chief Advisor – Part-Time',
    company: 'Blue Screen Programming Club, Hindustan University',
    location: 'Chennai, India',
    mode: 'Hybrid',
    period: 'Sept 2025 – 2026',
    summary:
      'Providing technical mentorship and strategic guidance for student led programming initiatives, workshops, and competitive engineering events.',
    deliverables: [
      'Mentored student teams on full stack architecture, Git workflows, and project delivery.',
      'Shaped technical programming roadmaps and hackathon readiness initiatives.',
      'Reviewed student builds for clean engineering practices and deployment stability.',
    ],
  },
  {
    id: 'tnpl',
    role: 'IT Technical Intern',
    company: 'Tamil Nadu Newsprint and Papers Limited',
    location: 'Tamil Nadu, India',
    mode: 'Onsite',
    period: 'Dec 2024 – Jan 2025',
    summary:
      'Managed and optimized SQL databases supporting critical enterprise ERP systems, improving data reliability for core industrial operations.',
    deliverables: [
      'Tuned and maintained relational SQL schemas backing mission critical ERP workflows.',
      'Strengthened data consistency and operational reliability across internal reporting.',
      'Supported enterprise IT infrastructure upgrades alongside senior systems staff.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'hits',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Hindustan Institute of Technology and Science',
    location: 'Chennai, India',
    period: '2022 – 2026',
    metricLabel: 'CGPA',
    metricValue: '8.5 / 10 (Graduated)',
  },
  {
    id: 'raj-matric',
    degree: 'Higher Secondary Education',
    institution: 'Raj Matriculation Higher Secondary School',
    location: 'Mayiladuthurai, India',
    period: '2020 – 2022',
    metricLabel: 'Score',
    metricValue: '79.8%',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'Languages & Frameworks',
    index: '01',
    title: 'Languages & Frameworks',
    description:
      'Core languages and web frameworks used across backend services and user interfaces.',
    items: [
      'Python',
      'FastAPI',
      'JavaScript',
      'Node.js',
      'React.js',
      'SQL',
      'HTML',
      'CSS',
    ],
  },
  {
    id: 'Tools & Environments',
    index: '02',
    title: 'Tools & Environments',
    description:
      'Infrastructure, operating systems, version control, and workflow automation engines.',
    items: ['Linux (Ubuntu)', 'Docker', 'Git / GitHub', 'Supabase', 'n8n', 'Make'],
  },
  {
    id: 'AI & Agentic Development',
    index: '03',
    title: 'AI & Agentic Development',
    description:
      'Model ecosystems, notebooks, and agentic engineering tools for rapid AI iteration.',
    items: [
      'OpenCode',
      'Cursor',
      'Antigravity',
      'Claude',
      'Codex',
      'DeepSeek',
      'Kimi',
      'Qwen',
      'Hugging Face',
      'Kaggle',
      'Colab',
      'AI Studio',
    ],
  },
  {
    id: 'Practices & Leadership',
    index: '04',
    title: 'Practices & Leadership',
    description:
      'Delivery discipline, technical mentorship, and collaborative execution habits.',
    items: [
      'Agile',
      'Team Leadership',
      'Technical Mentorship',
      'Fast Learner',
      'Adaptability',
      'Management',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'indian-patent-202641046843',
    title: 'Indian Patent Application No. 202641046843',
    issuer: 'Intellectual Property India (2026)',
    category: 'Published Patent',
    description:
      'Inventor on a published Indian Patent for hybrid local LLM inference and real time web citation verification (Intelligen AI framework).',
    url: 'https://iprsearch.ipindia.gov.in/PublicSearch/',
    dossier: {
      recordNumber: '202641046843',
      filingAuthority:
        'Office of the Controller General of Patents, Designs & Trade Marks (IP India)',
      framework: 'Intelligen AI — Hybrid Local LLM & Live Web Verification',
      abstract:
        'A hybrid verification architecture that pairs privacy preserving local language model inference with real time web retrieval and claim level citation scoring to reduce hallucinations without exposing sensitive user prompts to external cloud models.',
      architectureStages: [
        {
          step: '01',
          title: 'Local LLM Draft & Claim Extraction',
          detail:
            'Generates initial reasoning locally and decomposes factual assertions into discrete verifiable claims.',
        },
        {
          step: '02',
          title: 'Live Web Retrieval & Source Grounding',
          detail:
            'Dispatches stripped, non sensitive search queries to retrieve current authoritative web evidence per claim.',
        },
        {
          step: '03',
          title: 'Citation Scoring & Verified Synthesis',
          detail:
            'Cross checks local claims against retrieved passages, attaching inline citations and flagging unsupported statements.',
        },
      ],
      verifyPortalUrl: 'https://iprsearch.ipindia.gov.in/PublicSearch/',
      verifyPortalLabel: 'OPEN IP INDIA PATENT SEARCH',
    },
  },
  {
    id: 'intellithon-2025',
    title: 'Intellithon 2025 — Runner Up',
    issuer: 'Hindustan University (24Hr Hackathon)',
    category: 'Competition',
    description:
      'Placed Runner Up in a 24 hour competitive AI and software engineering hackathon at Hindustan University, building under tight delivery pressure.',
    url: 'https://drive.google.com/file/d/1krFXpvItP9Ne56sPvfFZvdObnccbLll9/view?usp=drive_link',
  },
  {
    id: 'azure-ai',
    title: 'Microsoft Certified: Azure AI Fundamentals (AICTE)',
    issuer: 'Edunet Foundation',
    category: 'Cloud & AI',
    description:
      'Verified foundational knowledge of machine learning workloads, computer vision, natural language processing, and responsible AI architecture on Microsoft Azure.',
    url: 'https://onedrive.live.com/?qt=allmyphotos&photosData=%2Fshare%2F5D7E2E42F3EDA958%21s827360e55d4343a9a2fc3637f946bcc5%3Fithint%3Dphoto%26migratedtospo%3Dtrue&cid=5D7E2E42F3EDA958&id=5D7E2E42F3EDA958%21s827360e55d4343a9a2fc3637f946bcc5&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2kvYy81ZDdlMmU0MmYzZWRhOTU4L0VlVmdjNEpEWGFsRG92dzJOX2xHdk1VQkFhTkdhY0xfZ2VIRmxkTDk4WndrMXc&v=photos',
  },
  {
    id: 'cybersecurity-aicte',
    title: 'Cybersecurity Internship (AICTE)',
    issuer: 'Edunet Foundation (AICTE)',
    category: 'Security',
    description:
      'Completed structured AICTE cybersecurity internship training covering system hardening, threat awareness, and secure engineering practices.',
    url: 'https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy81ZDdlMmU0MmYzZWRhOTU4L0VjeG9Icl9NRHZkSW52UWVrSkJHMjN3QlV0RWFJMG82TlVFZW9uOFFiMzBXV2c&cid=5D7E2E42F3EDA958&id=5D7E2E42F3EDA958%21sbf1e68cc0ecc48f79ef41e909046db7c&parId=root&o=OneUp',
  },
  {
    id: 'sql-advanced',
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    category: 'Databases',
    description:
      'Demonstrated advanced relational query optimization, window functions, schema modeling, and analytical SQL problem solving on HackerRank.',
    url: 'https://www.hackerrank.com/certificates/iframe/1928a13a76f8',
  },
  {
    id: 'guvi-python',
    title: 'Python Certification',
    issuer: 'GUVI',
    category: 'Programming',
    description:
      'Certified proficiency in Python scripting, modular application logic, and algorithmic problem solving for backend and ML pipelines.',
    url: 'https://www.guvi.in/share-certificate/88Z8Q37ay868f16MrL',
  },
  {
    id: 'guvi-html-css',
    title: 'HTML & CSS Certification',
    issuer: 'GUVI',
    category: 'Web',
    description:
      'Verified mastery of semantic HTML structure, responsive CSS layouts, and clean accessible web fundamentals.',
    url: 'https://www.guvi.in/share-certificate/236ZKiR1686187ts7S',
  },
];
