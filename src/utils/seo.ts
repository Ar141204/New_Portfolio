import type { ProjectItem } from '../data/portfolioData';

const AUTHOR_SEO = {
  name: 'Abdul Rahman M',
  role: 'AI Engineer & Full-Stack Developer',
  email: 'rahman14122004@gmail.com',
  portraitUrl: '/abdul-rahman.png',
  githubUrl: 'https://github.com/Ar141204',
  linkedinUrl: 'https://linkedin.com/in/rahman141204',
} as const;

export type PortfolioSectionId =
  | 'top'
  | 'projects'
  | 'about'
  | 'experience'
  | 'education'
  | 'skills'
  | 'credentials'
  | 'contact';

export interface SectionSeoMeta {
  id: PortfolioSectionId;
  hash: string;
  schemaType:
    | 'WebPageElement'
    | 'CollectionPage'
    | 'AboutPage'
    | 'ContactPage';
  name: string;
  title: string;
  description: string;
}

export interface ProjectSeoMeta {
  path: string;
  title: string;
  description: string;
  applicationCategory: string;
}

export const DEFAULT_CANONICAL_TITLE = 'Abdul Rahman M | Portfolio';
export const DEFAULT_META_DESCRIPTION =
  'Interactive software engineering and AI infrastructure portfolio of Abdul Rahman M, showcasing full-stack systems, machine learning projects, experience, and credentials.';

export const SECTION_SEO: Record<PortfolioSectionId, SectionSeoMeta> = {
  top: {
    id: 'top',
    hash: '#top',
    schemaType: 'WebPageElement',
    name: 'Portfolio Overview & Hero',
    title: DEFAULT_CANONICAL_TITLE,
    description:
      "Explore Abdul Rahman M's portfolio featuring production AI infrastructure, full-stack web apps, published LLM patent work, and engineering roles.",
  },
  projects: {
    id: 'projects',
    hash: '#projects',
    schemaType: 'CollectionPage',
    name: 'Featured Engineering Builds',
    title: 'Featured Engineering Builds | Abdul Rahman M',
    description:
      'Inspect production AI forensics, full-stack travel, satellite water forecasting, and YOLOv8 computer vision builds by Abdul Rahman M with case studies.',
  },
  about: {
    id: 'about',
    hash: '#about',
    schemaType: 'AboutPage',
    name: 'Engineering Philosophy & Capabilities',
    title: 'Engineering Philosophy & Stack | Abdul Rahman M',
    description:
      "Discover Abdul Rahman M's engineering approach across full-stack architecture, n8n and Make automation pipelines, applied AI services, and mentorship.",
  },
  experience: {
    id: 'experience',
    hash: '#experience',
    schemaType: 'WebPageElement',
    name: 'Work Experience & Leadership Timeline',
    title: 'Experience & Career Timeline | Abdul Rahman M',
    description:
      'Review engineering experience across Vyntrix Technologies, Kutty Pixel Inc., Blue Screen Programming Club, and enterprise SQL systems at TNPL.',
  },
  education: {
    id: 'education',
    hash: '#education',
    schemaType: 'WebPageElement',
    name: 'Academic Education Ledger',
    title: 'Education & Academic Record | Abdul Rahman M',
    description:
      'Academic background including B.Tech in Computer Science and Engineering (8.5 CGPA) at Hindustan Institute of Technology and Science in Chennai.',
  },
  skills: {
    id: 'skills',
    hash: '#skills',
    schemaType: 'WebPageElement',
    name: 'Technical Toolkit & Competencies',
    title: 'Technical Toolkit & Stack | Abdul Rahman M',
    description:
      'Explore 32 technical competencies across Python, FastAPI, React, Node.js, SQL, Docker, Linux, n8n, Make, and modern agentic AI engineering tools.',
  },
  credentials: {
    id: 'credentials',
    hash: '#credentials',
    schemaType: 'WebPageElement',
    name: 'Published Patent & Verified Credentials',
    title: 'Published Patent & Credentials | Abdul Rahman M',
    description:
      'Inspect Indian Patent App. No. 202641046843 for hybrid LLM verification alongside Microsoft Azure AI, cybersecurity, SQL, and Python credentials.',
  },
  contact: {
    id: 'contact',
    hash: '#contact',
    schemaType: 'ContactPage',
    name: 'Direct Contact & Collaborations',
    title: 'Contact Abdul Rahman M | AI & Full-Stack Roles',
    description:
      'Connect with Abdul Rahman M for AI engineering, full-stack software roles, or custom automation builds via direct form, email, GitHub, and resume.',
  },
};

export const PROJECT_SEO: Record<string, ProjectSeoMeta> = {
  verivault: {
    path: '/projects/verivault',
    title: 'VeriVault – Forensic Audit AI | Abdul Rahman M',
    description:
      'VeriVault is a Python, FastAPI, and React financial document forensics platform using PyMuPDF inspection and NumPy ELA heatmaps to catch tampering.',
    applicationCategory: 'BusinessApplication',
  },
  'skyray-holidays': {
    path: '/projects/skyray-holidays',
    title: 'SkyRay Holidays – Web Platform | Abdul Rahman M',
    description:
      'SkyRay Holidays is a live commercial React and Tailwind CSS travel booking platform with curated tour catalogs and direct itinerary inquiry workflows.',
    applicationCategory: 'TravelApplication',
  },
  'water-quality-forecast': {
    path: '/projects/water-quality-forecast',
    title: 'Water Quality Forecast AI | Abdul Rahman M',
    description:
      'Ensemble AI system combining Google Earth Engine satellite imagery, Prophet, ARIMA, LSTM, and Node.js to forecast water risk across 38 districts.',
    applicationCategory: 'UtilitiesApplication',
  },
  'traffic-density-analyzer': {
    path: '/projects/traffic-density-analyzer',
    title: 'Traffic Density Analyzer CV | Abdul Rahman M',
    description:
      'Real-time urban traffic monitoring application using YOLOv8 computer vision and a Python Flask backend to compute live vehicle density metrics.',
    applicationCategory: 'DeveloperApplication',
  },
};

export function getProjectSeoMeta(project: ProjectItem): ProjectSeoMeta {
  const custom = PROJECT_SEO[project.id];
  if (custom) {
    return custom;
  }

  const trimmedSummary = project.summary.trim().slice(0, 155);
  return {
    path: `/projects/${project.id}`,
    title: `${project.title} | ${AUTHOR_SEO.name}`.slice(0, 60),
    description:
      trimmedSummary.length >= 120
        ? trimmedSummary
        : `${project.title}: ${trimmedSummary}`.slice(0, 160),
    applicationCategory: 'DeveloperApplication',
  };
}

export function resolveAbsoluteAssetUrl(assetPath: string, origin: string): string {
  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }
  const cleanOrigin = origin.replace(/\/+$/, '');
  const cleanAsset = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${cleanOrigin}${cleanAsset}`;
}

export function parseProjectSlugFromLocation(
  pathname: string,
  search: string,
  projects: readonly ProjectItem[]
): ProjectItem | null {
  const normalizedPath = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalizedPath.startsWith('/projects/')) {
    const slug = decodeURIComponent(normalizedPath.slice('/projects/'.length));
    const byPath = projects.find((item) => item.id.toLowerCase() === slug);
    if (byPath) return byPath;
  }

  if (search) {
    const params = new URLSearchParams(search);
    const querySlug = params.get('project')?.trim().toLowerCase();
    if (querySlug) {
      const byQuery = projects.find(
        (item) => item.id.toLowerCase() === querySlug
      );
      if (byQuery) return byQuery;
    }
  }

  return null;
}

export function buildProjectSoftwareSchema(
  project: ProjectItem,
  origin: string
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const seo = getProjectSeoMeta(project);
  const projectUrl = `${cleanOrigin}${seo.path}`;
  const imageUrl = resolveAbsoluteAssetUrl(project.image, cleanOrigin);
  const sameAs = [project.liveUrl, project.githubUrl].filter(
    (url): url is string => Boolean(url)
  );

  return {
    '@type': 'SoftwareApplication',
    '@id': `${projectUrl}#software`,
    name: project.title,
    alternateName: project.subtitle,
    headline: `${project.title} — ${project.subtitle}`,
    description: seo.description,
    url: projectUrl,
    mainEntityOfPage: projectUrl,
    image: imageUrl,
    applicationCategory: seo.applicationCategory,
    operatingSystem: 'Web, Cross-Platform',
    datePublished: project.year,
    keywords: [project.category, ...project.stack].join(', '),
    softwareRequirements: project.stack.join(', '),
    featureList: project.highlights,
    author: {
      '@type': 'Person',
      '@id': `${cleanOrigin}/#person`,
      name: AUTHOR_SEO.name,
      url: cleanOrigin,
    },
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

export function buildProjectJsonLd(
  project: ProjectItem,
  origin: string
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const seo = getProjectSeoMeta(project);
  const projectUrl = `${cleanOrigin}${seo.path}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildProjectSoftwareSchema(project, cleanOrigin),
      {
        '@type': 'WebPage',
        '@id': `${projectUrl}#webpage`,
        url: projectUrl,
        name: seo.title,
        description: seo.description,
        isPartOf: {
          '@id': `${cleanOrigin}/#website`,
        },
        mainEntity: {
          '@id': `${projectUrl}#software`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Portfolio',
            item: cleanOrigin,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Featured Projects',
            item: `${cleanOrigin}/#projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}

export function buildPortfolioJsonLd(
  projects: readonly ProjectItem[],
  origin: string
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const sectionNodes = (
    Object.values(SECTION_SEO) as SectionSeoMeta[]
  ).map((section) => ({
    '@type': section.schemaType,
    '@id': `${cleanOrigin}/${section.hash}`,
    name: section.name,
    description: section.description,
    url: `${cleanOrigin}/${section.hash}`,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${cleanOrigin}/#person`,
        name: AUTHOR_SEO.name,
        jobTitle: AUTHOR_SEO.role,
        description:
          "Computer Science graduate (B.Tech CSE '26) and published patent inventor building production full-stack software, document forensics platforms, and applied AI infrastructure.",
        email: `mailto:${AUTHOR_SEO.email}`,
        url: cleanOrigin,
        image: resolveAbsoluteAssetUrl(AUTHOR_SEO.portraitUrl, cleanOrigin),
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Hindustan Institute of Technology and Science',
        },
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'Tamil Nadu',
          addressCountry: 'IN',
        },
        sameAs: [AUTHOR_SEO.githubUrl, AUTHOR_SEO.linkedinUrl],
        knowsAbout: [
          'Python',
          'FastAPI',
          'React',
          'Node.js',
          'Docker',
          'SQL',
          'AI Infrastructure',
          'Document Forensics',
          'Computer Vision',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${cleanOrigin}/#website`,
        name: DEFAULT_CANONICAL_TITLE,
        url: cleanOrigin,
        description: DEFAULT_META_DESCRIPTION,
        publisher: {
          '@id': `${cleanOrigin}/#person`,
        },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${cleanOrigin}/#profilepage`,
        url: cleanOrigin,
        name: DEFAULT_CANONICAL_TITLE,
        description: DEFAULT_META_DESCRIPTION,
        mainEntity: {
          '@id': `${cleanOrigin}/#person`,
        },
        hasPart: sectionNodes,
      },
      {
        '@type': 'ItemList',
        '@id': `${cleanOrigin}/#projects-list`,
        name: 'Featured Software & AI Engineering Projects',
        description: SECTION_SEO.projects.description,
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${cleanOrigin}${getProjectSeoMeta(project).path}`,
          item: buildProjectSoftwareSchema(project, cleanOrigin),
        })),
      },
    ],
  };
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}
