import test from 'node:test';
import assert from 'node:assert/strict';
import type { ProjectItem } from '../data/portfolioData';
import {
  buildPortfolioJsonLd,
  buildProjectJsonLd,
  getProjectSeoMeta,
  parseProjectSlugFromLocation,
  safeJsonLdStringify,
  SECTION_SEO,
} from './seo';

const PROJECTS: ProjectItem[] = [
  {
    id: 'verivault',
    index: '01',
    title: 'VeriVault',
    subtitle: 'Financial Document Forensic Audit Platform',
    category: 'AI & Forensics',
    tags: ['All', 'AI & Forensics', 'Full-Stack', 'AI & ML'],
    year: '2026',
    statusBadge: 'IN DEVELOPMENT',
    summary: 'Forensic document verification console.',
    architecture: 'Python, FastAPI, React',
    highlights: ['Metadata inspection & NumPy ELA heatmaps'],
    stack: ['Python', 'FastAPI', 'React'],
    image: '/assets/verivault.jpg',
    imageAlt: 'VeriVault',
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
    summary: 'Commercial travel website.',
    architecture: 'React & Tailwind CSS',
    highlights: ['Live commercial client deployment'],
    stack: ['React', 'Tailwind CSS'],
    image: '/assets/skyray.jpg',
    imageAlt: 'SkyRay Holidays',
    githubUrl: 'https://github.com/Ar141204/SkyRayHolidays',
    liveUrl: 'https://skyrayholidays.com',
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
    summary: 'Ensemble AI forecasting across 38 districts.',
    architecture: 'Python, Node.js, Prophet, ARIMA, LSTM',
    highlights: ['Satellite environmental forecasting across 38 districts'],
    stack: ['Python', 'Node.js', 'Prophet'],
    image: '/assets/water.jpg',
    imageAlt: 'Water Quality',
    githubUrl: 'https://github.com/Ar141204/Water-Quality-Forecast-Analytics-System',
    liveUrl: 'https://water-quality-intelligence.onrender.com/',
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
    summary: 'Live congestion estimation using YOLOv8.',
    architecture: 'YOLOv8 + Flask',
    highlights: ['Real-time vehicle density computation'],
    stack: ['Python', 'Flask', 'YOLOv8'],
    image: '/assets/traffic.jpg',
    imageAlt: 'Traffic Density Analyzer',
    githubUrl: 'https://github.com/Ar141204/Traffic-Density-Analyzer',
  },
];

test('SECTION_SEO covers every portfolio section with optimal SEO title and description lengths', () => {
  const expectedIds = [
    'top',
    'projects',
    'about',
    'experience',
    'education',
    'skills',
    'credentials',
    'contact',
  ] as const;

  for (const id of expectedIds) {
    const meta = SECTION_SEO[id];
    assert.ok(meta, `Missing SECTION_SEO entry for ${id}`);
    assert.equal(meta.id, id);
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      `Section "${id}" description length ${meta.description.length} should be between 120 and 160 chars`
    );
    assert.ok(
      meta.title.length >= 24 && meta.title.length <= 60,
      `Section "${id}" title length ${meta.title.length} should be <= 60 chars`
    );
  }
});

test('every individual project has valid SEO meta lengths and canonical /projects/:id path', () => {
  for (const project of PROJECTS) {
    const seo = getProjectSeoMeta(project);
    assert.equal(seo.path, `/projects/${project.id}`);
    assert.ok(
      seo.title.length >= 30 && seo.title.length <= 60,
      `Project "${project.id}" title length ${seo.title.length} should be 30-60 chars`
    );
    assert.ok(
      seo.description.length >= 120 && seo.description.length <= 160,
      `Project "${project.id}" description length ${seo.description.length} should be 120-160 chars`
    );
  }
});

test('parseProjectSlugFromLocation resolves /projects/<id> paths and ?project=<id> queries', () => {
  assert.equal(
    parseProjectSlugFromLocation('/projects/verivault', '', PROJECTS)?.id,
    'verivault'
  );
  assert.equal(
    parseProjectSlugFromLocation('/projects/SkyRay-Holidays/', '', PROJECTS)?.id,
    'skyray-holidays'
  );
  assert.equal(
    parseProjectSlugFromLocation('/', '?project=water-quality-forecast', PROJECTS)?.id,
    'water-quality-forecast'
  );
  assert.equal(
    parseProjectSlugFromLocation('/projects/unknown-id', '', PROJECTS),
    null
  );
  assert.equal(parseProjectSlugFromLocation('/', '', PROJECTS), null);
});

test('buildProjectJsonLd produces valid Schema.org SoftwareApplication, WebPage, and BreadcrumbList graph', () => {
  const project = PROJECTS[0];
  const jsonLd = buildProjectJsonLd(project, 'https://rahmanmy.vercel.app');
  assert.equal(jsonLd['@context'], 'https://schema.org');
  const graph = jsonLd['@graph'] as Array<Record<string, unknown>>;
  assert.equal(graph.length, 3);

  const software = graph[0];
  assert.equal(software['@type'], 'SoftwareApplication');
  assert.equal(software.name, project.title);
  assert.equal(
    software.url,
    `https://rahmanmy.vercel.app/projects/${project.id}`
  );
  assert.ok(Array.isArray(software.featureList));

  const webPage = graph[1];
  assert.equal(webPage['@type'], 'WebPage');
  assert.equal(webPage.name, getProjectSeoMeta(project).title);

  const breadcrumbs = graph[2];
  assert.equal(breadcrumbs['@type'], 'BreadcrumbList');
  assert.equal(
    (breadcrumbs.itemListElement as Array<unknown>).length,
    3
  );
});

test('buildPortfolioJsonLd embeds all section WebPageElement entries and all project items', () => {
  const jsonLd = buildPortfolioJsonLd(PROJECTS, 'https://rahmanmy.vercel.app');
  const graph = jsonLd['@graph'] as Array<Record<string, unknown>>;
  const profilePage = graph.find((node) => node['@type'] === 'ProfilePage');
  const itemList = graph.find((node) => node['@type'] === 'ItemList');

  assert.ok(profilePage);
  assert.equal((profilePage.hasPart as Array<unknown>).length, 8);
  assert.ok(itemList);
  assert.equal(itemList.numberOfItems, PROJECTS.length);
  assert.equal((itemList.itemListElement as Array<unknown>).length, PROJECTS.length);
});

test('safeJsonLdStringify escapes HTML script delimiters cleanly', () => {
  const serialized = safeJsonLdStringify({
    note: '</script><script>alert(1)&</script>',
  });
  assert.equal(serialized.includes('</script>'), false);
  assert.equal(serialized.includes('<'), false);
  assert.equal(serialized.includes('>'), false);
  assert.equal(serialized.includes('&'), false);
  assert.deepEqual(JSON.parse(serialized), {
    note: '</script><script>alert(1)&</script>',
  });
});
