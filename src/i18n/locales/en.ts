import type { PortfolioTranslations } from '../types';

export const en: PortfolioTranslations = {
  nav: {
    subtitle: 'AI Engineer & Full-Stack',
    links: {
      projects: 'PROJECTS',
      about: 'ABOUT',
      experience: 'EXPERIENCE',
      skills: 'SKILLS',
      credentials: 'CREDENTIALS',
    },
    ctaPrefix: "LET'S",
    ctaVerbs: ['TALK', 'BUILD', 'SHIP'],
    ctaSuffix: 'TOGETHER',
    mobileCta: "LET'S TALK TOGETHER",
    languageButtonLabel: 'Switch language',
    languageMenuLabel: 'Select portfolio language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    degreeTag: "B.Tech CSE '26",
    patentTag: 'Published Patent Inventor',
    location: 'Tamil Nadu, India',
    availability: 'Open to Opportunities',
    headlineStart: 'BUILD SCALABLE',
    headlineAccent: 'SOFTWARE',
    headlineEnd: '& APPLIED AI SYSTEMS.',
    intro:
      'Computer Science graduate and AI Systems Architect engineering production ready full stack architectures, hybrid LLM pipelines, and automation workflows that hold up under real load.',
    checklist: [
      'Full stack web apps & AI platforms with Python, FastAPI, React & Node.js',
      'Published Indian Patent (App. No. 202641046843) for hybrid LLM verification',
      'Live client platforms, n8n/Make workflow automations & enterprise SQL systems',
    ],
    exploreCta: 'EXPLORE FEATURED BUILDS',
    resumeCta: 'RESUME PDF',
    role: 'AI Engineer & Full-Stack Developer',
    metrics: [
      "B.Tech CSE '26 CGPA",
      'Districts Modeled via Satellite AI',
      'Leadership & Industry Roles',
      'Verified Credentials & Patent',
    ],
    marqueeItems: [
      'AI Infrastructure',
      'Full-Stack Engineering',
      'Document Forensics',
      'Automation Workflows',
      'Hybrid LLM Verification',
      'Enterprise SQL Systems',
      'Computer Vision Pipelines',
    ],
  },
  projects: {
    eyebrow: '01 / Selected Engineering Work',
    heading: 'FEATURED BUILDS.',
    subtitle:
      'Production ready AI platforms, document forensics tools, and live full stack web applications shipped end to end.',
    noteTop: 'Click any card to',
    noteBottom: 'inspect the stack',
    filterAriaLabel: 'Filter projects by discipline',
    categories: {
      All: 'ALL',
      'AI & Forensics': 'AI & FORENSICS',
      'Full-Stack': 'FULL-STACK',
      'AI & ML': 'AI & ML',
      'Computer Vision': 'COMPUTER VISION',
    },
    minReadSuffix: 'min read',
    inspectCta: 'INSPECT CASE STUDY',
    openLiveCta: 'OPEN LIVE APP',
    viewSourceCta: 'VIEW SOURCE',
    inDevelopment: 'IN DEVELOPMENT',
    statusBadges: {
      'IN DEVELOPMENT': 'IN DEVELOPMENT',
      'LIVE CLIENT DEPLOYMENT': 'LIVE CLIENT DEPLOYMENT',
      'LIVE DEPLOYMENT': 'LIVE DEPLOYMENT',
    },
    modal: {
      caseStudy: 'CASE STUDY',
      systemArchitecture: 'SYSTEM ARCHITECTURE',
      stage: 'STAGE',
      keyOutcomes: 'KEY ENGINEERING OUTCOMES',
      techStack: 'TECHNOLOGY STACK',
      openLiveDemo: 'OPEN LIVE DEMO',
      sourceOnGithub: 'SOURCE ON GITHUB',
      requestPrivateDemo: 'REQUEST PRIVATE DEMO',
      closeDossier: 'Close project dossier',
    },
    items: {
      verivault: {
        subtitle: 'Financial Document Forensic Audit Platform',
        summary:
          'Forensic document verification console engineered to detect PDF tampering, editing software metadata anomalies, and financial math discrepancies.',
        architecture:
          'Built on a Python and FastAPI forensic processing engine paired with a React audit dashboard, combining PyMuPDF structural inspection, NumPy Error Level Analysis heatmaps, and automated decimal line item reconciliation.',
        highlights: [
          'Combines PyMuPDF metadata inspection, NumPy Error Level Analysis heatmaps, and decimal reconciliation.',
          'Flags suspicious PDF producer software trails, font swaps, and revision history mismatches.',
          'Performs exact financial arithmetic verification across invoice and statement totals.',
        ],
        pipelineSteps: [
          {
            title: 'Metadata & Structural Audit',
            detail:
              'PyMuPDF parses PDF object trees, producer trails, incremental revisions, and font substitutions to expose post export editing.',
          },
          {
            title: 'NumPy Error Level Analysis',
            detail:
              'Rasterized document regions are recompressed and diffed via NumPy arrays to highlight spliced or altered pixel zones.',
          },
          {
            title: 'Financial Decimal Reconciliation',
            detail:
              'Exact decimal verification cross checks invoice line items, taxes, and grand totals to surface silent arithmetic manipulation.',
          },
        ],
      },
      'skyray-holidays': {
        subtitle: 'Travel & Holiday Booking Web Platform',
        summary:
          'End to end freelance production website built for a commercial travel client, featuring custom tour packages, interactive itinerary browsing, and direct booking inquiries.',
        architecture:
          'Developed with React, modern JavaScript, and Tailwind CSS for rapid mobile and desktop rendering, structured around custom destination catalogs and streamlined lead capture deployed on Vercel.',
        highlights: [
          'Responsive, conversion focused travel web experience deployed live for commercial client operations.',
          'Interactive itinerary and curated tour package browsing tailored for holiday travelers.',
          'Direct inquiry workflows built for fast client response and booking conversion.',
        ],
      },
      'water-quality-forecast': {
        subtitle: 'Satellite Environmental Intelligence',
        summary:
          'Ensemble AI platform forecasting Chlorophyll-a levels and environmental water risk across all 38 Tamil Nadu districts using Google Earth Engine satellite imagery.',
        architecture:
          'Combines Prophet, ARIMA, and LSTM forecasting pipelines in Python with a Node.js and Express API layer, interactive Chart.js telemetry dashboards, and containerized Docker deployment.',
        highlights: [
          'Ingests multi-temporal satellite indices across 38 regional districts via Google Earth Engine.',
          'Blends statistical (ARIMA, Prophet) and sequence (LSTM) models for resilient seasonal forecasting.',
          'Deployed live as a production ready web service with district level risk visualizations.',
        ],
      },
      'traffic-density-analyzer': {
        subtitle: 'Real Time Computer Vision',
        summary:
          'Intelligent urban traffic monitoring system estimating live congestion and vehicle density using YOLOv8 object detection served via a Python Flask application.',
        architecture:
          'Processes live and recorded road feeds through YOLOv8 inference workers to classify vehicle counts per frame and surface real time congestion metrics in a lightweight web console.',
        highlights: [
          'Per-frame multi-class vehicle detection powered by YOLOv8 inference.',
          'Computes structured density thresholds for intersection monitoring and flow analysis.',
          'Served through a modular Flask web backend engineered for low latency inspection.',
        ],
      },
    },
  },
  about: {
    eyebrow: '02 / Engineering Ethos',
    headingStart: 'HOW I ENGINEER',
    headingHighlight: 'REAL SYSTEMS.',
    bio: 'From cofounding Vyntrix Technologies and leading an early stage AI division at Kutty Pixel Inc., to delivering freelance production websites like SkyRay Holidays and optimizing enterprise SQL databases at TNPL, I focus on software that stays clear, fast, and maintainable under real load.',
    pillarBadge: 'Pillar',
    pillars: [
      {
        title: 'Full-Stack Architecture',
        detail:
          'Designing maintainable web apps, APIs, and client platforms from database to UI.',
      },
      {
        title: 'Automation Workflows',
        detail:
          'Orchestrating operational pipelines with n8n, Make, and custom Python services.',
      },
      {
        title: 'AI Infrastructure',
        detail:
          'Bridging research models into containerized, deployment ready services with verified reliability.',
      },
      {
        title: 'Technical Leadership',
        detail:
          'Leading early stage AI engineering and mentoring student builders across hackathons and clubs.',
      },
    ],
  },
  experience: {
    eyebrow: '03 / Career & Leadership',
    heading: 'EXPERIENCE TRACK.',
    educationEyebrow: 'Academic Foundation',
    educationHeading: 'EDUCATION',
    roles: {
      'vyntrix-technologies': {
        role: 'Cofounder & AI Systems Architect',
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
      kuttypixel: {
        role: 'AI Division Lead – Internship',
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
      'blue-screen-club': {
        role: 'Chief Advisor – Part-Time',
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
      tnpl: {
        role: 'IT Technical Intern',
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
    },
    education: {
      hits: {
        degree: 'B.Tech – Computer Science and Engineering',
        metricLabel: 'CGPA',
        metricValue: '8.5 / 10 (Graduated)',
      },
      'raj-matric': {
        degree: 'Higher Secondary Education',
        metricLabel: 'Score',
        metricValue: '79.8%',
      },
    },
  },
  skills: {
    eyebrow: '04 / Capabilities & Stack',
    heading: 'THE TECHNICAL TOOLKIT.',
    subtitle:
      'Practical technologies I rely on across backend services, Linux environments, workflow automation, and AI development.',
    marqueeCountLabel: 'Technical Competencies',
    marqueeHint: 'Hover to pause or click any skill to filter',
    marqueePausedHint: 'Paused — click any skill to filter below',
    pause: 'Pause',
    resume: 'Resume',
    filterAriaLabel: 'Filter skills by category',
    tabs: {
      All: 'ALL',
      'Languages & Frameworks': 'LANGUAGES',
      'Tools & Environments': 'TOOLS & OPS',
      'AI & Agentic Development': 'AI & AGENTICS',
      'Practices & Leadership': 'LEADERSHIP',
    },
    sheetLabel: 'Sheet',
    toolsUnit: 'TOOLS',
    groups: {
      'Languages & Frameworks': {
        title: 'Languages & Frameworks',
        description:
          'Core languages and web frameworks used across backend services and user interfaces.',
      },
      'Tools & Environments': {
        title: 'Tools & Environments',
        description:
          'Infrastructure, operating systems, version control, and workflow automation engines.',
      },
      'AI & Agentic Development': {
        title: 'AI & Agentic Development',
        description:
          'Model ecosystems, notebooks, and agentic engineering tools for rapid AI iteration.',
      },
      'Practices & Leadership': {
        title: 'Practices & Leadership',
        description:
          'Delivery discipline, technical mentorship, and collaborative execution habits.',
      },
    },
  },
  github: {
    eyebrow: 'Live Commit Rhythm',
    heading: 'GITHUB CONTRIBUTION ACTIVITY.',
    subtitle:
      'Live commit cadence synced from GitHub — hover any square to inspect daily contribution counts or switch timeframes.',
    last12m: 'LAST 12M',
    contributionsLast12m: '{{count}} contributions in the last 12 months',
    contributionsYear: '{{count}} contributions in {{year}}',
    less: 'Less',
    more: 'More',
    errorMessage:
      'Live GitHub contribution data is temporarily unavailable — inspect recent commits directly on GitHub.',
  },
  credentials: {
    eyebrow: '05 / Verified Proof',
    heading: 'VERIFIED CREDENTIALS.',
    noteTop: 'Flick through',
    noteBottom: 'all 7 of these.',
    filterAriaLabel: 'Filter credentials deck',
    categories: {
      All: 'ALL',
      'AI & Cloud': 'AI & CLOUD',
      'Code & SQL': 'CODE & SQL',
      'Security & Events': 'SECURITY & EVENTS',
    },
    backTop: 'BACK A',
    backBottom: 'CARD',
    nextTop: 'NEXT',
    nextBottom: 'CREDENTIAL',
    prevShort: 'PREV',
    nextShort: 'NEXT',
    pauseDeck: 'PAUSE THE DECK',
    resumeDeck: 'RESUME THE DECK',
    patentArchitecture: 'PATENT ARCHITECTURE',
    ipIndiaSearch: 'IP INDIA SEARCH',
    verifyCredential: 'VERIFY CREDENTIAL',
    dossier: {
      filingAuthority: 'Filing Authority',
      copyAppNo: 'COPY APP NO.',
      copied: 'COPIED',
      technicalAbstract: 'TECHNICAL ABSTRACT',
      hybridArchitecture: 'HYBRID VERIFICATION ARCHITECTURE',
      step: 'STEP',
      verifyHintPrefix: 'Copy application number',
      verifyHintSuffix:
        'and enter it in the official IP India public search portal.',
      verifyPortalLabel: 'OPEN IP INDIA PATENT SEARCH',
      closeDossier: 'Close patent dossier',
    },
    items: {
      'indian-patent-202641046843': {
        category: 'Published Patent',
        title: 'Indian Patent Application No. 202641046843',
        description:
          'Inventor on a published Indian Patent for hybrid local LLM inference and real time web citation verification (Intelligen AI framework).',
      },
      'intellithon-2025': {
        category: 'Competition',
        title: 'Intellithon 2025 — Runner Up',
        description:
          'Placed Runner Up in a 24 hour competitive AI and software engineering hackathon at Hindustan University, building under tight delivery pressure.',
      },
      'azure-ai': {
        category: 'Cloud & AI',
        title: 'Microsoft Certified: Azure AI Fundamentals (AICTE)',
        description:
          'Verified foundational knowledge of machine learning workloads, computer vision, natural language processing, and responsible AI architecture on Microsoft Azure.',
      },
      'cybersecurity-aicte': {
        category: 'Security',
        title: 'Cybersecurity Internship (AICTE)',
        description:
          'Completed structured AICTE cybersecurity internship training covering system hardening, threat awareness, and secure engineering practices.',
      },
      'sql-advanced': {
        category: 'Databases',
        title: 'SQL (Advanced)',
        description:
          'Demonstrated advanced relational query optimization, window functions, schema modeling, and analytical SQL problem solving on HackerRank.',
      },
      'guvi-python': {
        category: 'Programming',
        title: 'Python Certification',
        description:
          'Certified proficiency in Python scripting, modular application logic, and algorithmic problem solving for backend and ML pipelines.',
      },
      'guvi-html-css': {
        category: 'Web',
        title: 'HTML & CSS Certification',
        description:
          'Verified mastery of semantic HTML structure, responsive CSS layouts, and clean accessible web fundamentals.',
      },
    },
  },
  contact: {
    eyebrow: '06 / Direct Line',
    heading: "LET'S TALK ABOUT WHAT YOU'RE BUILDING NEXT.",
    subtitle:
      "Hiring for an AI Engineer, Applied AI, or Full Stack role? Or looking to build a custom web or AI platform? Send a note below and I'll reply promptly.",
    nameLabel: 'Your Name',
    emailLabel: 'Email',
    topicLabel: 'Topic (Optional)',
    topicPlaceholder:
      'Full-Stack Role, AI Infrastructure, or Project Collaboration',
    messageLabel: 'Message',
    messagePlaceholder:
      'Tell me about the team, problem, or role you have in mind...',
    sendButton: 'SEND MESSAGE',
    sendingButton: 'SENDING MESSAGE...',
    deliveredTitle: 'MESSAGE DELIVERED.',
    deliveredThanks: 'Thanks,',
    deliveredViaEmail: 'and forwarded straight to my inbox',
    deliveredViaInbox: 'in my direct inquiry queue',
    deliveredOutro: "I'll follow up promptly.",
    sendAnother: 'SEND ANOTHER MESSAGE',
    openMailCopy: 'Also open copy in mail app ↗',
    chatTop: "LET'S HAVE A",
    chatBottom: 'quick chat',
    chatDesc:
      'Prefer direct contact? Copy my email or check out my GitHub, LinkedIn, and resume directly.',
    copy: 'COPY',
    copied: 'COPIED',
    downloadResume: 'Download Resume PDF',
    demoRequestSuffix: 'Private Demo & Architecture Walkthrough',
  },
  footer: {
    focus: 'AI Infrastructure & Automation',
    email: 'EMAIL',
    github: 'GITHUB',
    linkedin: 'LINKEDIN',
    copyrightSuffix: 'Built with precision.',
    top: 'TOP',
    backToTopAria: 'Back to top',
  },
};
