import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  buildSkillMarqueeRows,
  computeCardTilt,
  computeConfettiOrigin,
  computeScrollProgress,
  estimateProjectReadingTime,
  extractGitHubUsername,
  filterCredentials,
  filterProjects,
  filterSkillGroups,
  formatContributionTooltip,
  getAllSkillCompetencies,
  getAvailableContributionYears,
  getNextCardIndex,
  getPrevCardIndex,
  resolveActiveSection,
  sanitizeContactInput,
  shouldShowBackToTop,
  validateContactForm,
} from './portfolioLogic';
import type {
  CredentialItem,
  ProjectItem,
  SkillGroup,
} from '../data/portfolioData';

const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'verivault',
    index: '01',
    title: 'VeriVault',
    subtitle: 'Financial Document Forensic Audit Platform',
    category: 'AI & Forensics',
    tags: ['All', 'AI & Forensics', 'Full-Stack', 'AI & ML'],
    year: '2026',
    statusBadge: 'IN DEVELOPMENT',
    summary: 'Forensic document verification console',
    architecture: 'FastAPI + PyMuPDF + NumPy ELA',
    highlights: ['Metadata inspection & ELA heatmaps'],
    stack: ['Python', 'FastAPI'],
    image: '/verivault.jpg',
    imageAlt: 'VeriVault',
    featured: true,
  },
  {
    id: 'skyray',
    index: '02',
    title: 'SkyRay Holidays',
    subtitle: 'Travel & Holiday Booking Web Platform',
    category: 'Full-Stack',
    tags: ['All', 'Full-Stack'],
    year: '2026',
    statusBadge: 'LIVE CLIENT DEPLOYMENT',
    summary: 'Commercial travel website',
    architecture: 'React + Tailwind CSS on Vercel',
    highlights: ['Live commercial deployment'],
    stack: ['React', 'JavaScript'],
    image: '/skyray.jpg',
    imageAlt: 'SkyRay Holidays',
    githubUrl: 'https://github.com/Ar141204/SkyRayHolidays',
    liveUrl: 'https://skyrayholidays.com',
  },
  {
    id: 'traffic',
    index: '04',
    title: 'Traffic Density Analyzer',
    subtitle: 'Real Time Computer Vision',
    category: 'Computer Vision',
    tags: ['All', 'Computer Vision', 'AI & ML'],
    year: '2025',
    statusBadge: 'LIVE DEPLOYMENT',
    summary: 'Traffic vision',
    architecture: 'YOLOv8 + Flask',
    highlights: ['Real time detection'],
    stack: ['Python', 'YOLOv8'],
    image: '/traffic.jpg',
    imageAlt: 'Traffic',
    githubUrl: 'https://github.com/example/p2',
  },
];

const SAMPLE_SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'Languages & Frameworks',
    index: '01',
    title: 'Languages & Frameworks',
    description: 'Core languages',
    items: ['Python', 'FastAPI', 'JavaScript'],
  },
  {
    id: 'Tools & Environments',
    index: '02',
    title: 'Tools & Environments',
    description: 'Core tools',
    items: ['Linux (Ubuntu)', 'n8n'],
  },
];

const SAMPLE_CREDENTIALS: CredentialItem[] = [
  {
    id: 'patent',
    title: 'Indian Patent Application No. 202641046843',
    issuer: 'Intellectual Property India (2026)',
    category: 'Published Patent',
    description: 'Hybrid local LLM inference and live web citation verification.',
  },
  {
    id: 'c1',
    title: 'Intellithon 2025',
    issuer: 'Hindustan University',
    category: 'Competition',
    description: '24 hour hackathon runner up.',
    url: 'https://example.com/c1',
  },
  {
    id: 'c2',
    title: 'Azure AI Fundamentals',
    issuer: 'Edunet',
    category: 'Cloud & AI',
    description: 'Microsoft Azure AI certification.',
    url: 'https://example.com/c2',
  },
  {
    id: 'c3',
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    category: 'Databases',
    description: 'Advanced SQL certification.',
    url: 'https://example.com/c3',
  },
];

test('filterProjects returns all projects when All is selected and filters by tag otherwise', () => {
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'All').length, 3);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'AI & Forensics').length, 1);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'AI & Forensics')[0].id, 'verivault');
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Computer Vision').length, 1);
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Computer Vision')[0].id, 'traffic');
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Full-Stack').length, 2);
});

test('filterSkillGroups isolates a single skill discipline or returns all', () => {
  assert.equal(filterSkillGroups(SAMPLE_SKILL_GROUPS, 'All').length, 2);
  const filtered = filterSkillGroups(SAMPLE_SKILL_GROUPS, 'Tools & Environments');
  assert.equal(filtered.length, 1);
  assert.deepEqual(filtered[0].items, ['Linux (Ubuntu)', 'n8n']);
});

test('filterCredentials includes Published Patent under AI & Cloud and wraps card indices', () => {
  assert.equal(filterCredentials(SAMPLE_CREDENTIALS, 'All').length, 4);
  assert.equal(filterCredentials(SAMPLE_CREDENTIALS, 'AI & Cloud').length, 2);
  assert.equal(filterCredentials(SAMPLE_CREDENTIALS, 'AI & Cloud')[0].id, 'patent');
  assert.equal(filterCredentials(SAMPLE_CREDENTIALS, 'Code & SQL')[0].id, 'c3');
  assert.equal(
    filterCredentials(SAMPLE_CREDENTIALS, 'Security & Events')[0].id,
    'c1'
  );

  assert.equal(getNextCardIndex(0, 7), 1);
  assert.equal(getNextCardIndex(6, 7), 0);
  assert.equal(getPrevCardIndex(0, 7), 6);
  assert.equal(getPrevCardIndex(3, 7), 2);
  assert.equal(getNextCardIndex(0, 0), 0);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    subject: '',
    message: 'Short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Abdul Rahman',
    email: 'rahman14122004@gmail.com',
    subject: 'Collaboration',
    message: 'Interested in collaborating on AI infrastructure.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes subject and body with default fallback subject', () => {
  const href = buildMailtoHref('rahman14122004@gmail.com', {
    name: 'Priya',
    email: 'priya@example.com',
    subject: '',
    message: 'Let us discuss an AI engineer role.',
  });
  assert.ok(href.startsWith('mailto:rahman14122004@gmail.com?'));
  assert.ok(href.includes('subject=Portfolio%20Inquiry'));
  assert.ok(href.includes(encodeURIComponent('Name: Priya')));
});

test('computeCardTilt clamps coordinates and produces symmetric tilt angles', () => {
  assert.deepEqual(computeCardTilt(0.5, 0.5, 8), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeCardTilt(1, 0, 8), { rotateX: 8, rotateY: 8 });
  assert.deepEqual(computeCardTilt(-2, 5, 6), { rotateX: -6, rotateY: -6 });
});

test('sanitizeContactInput strips header injection control chars and enforces length limits', () => {
  const cleaned = sanitizeContactInput({
    name: '  Abdul\r\nRahman\tM  ',
    email: 'test@example.com\r\nBcc:evil@example.com',
    subject: 'Hello\nWorld',
    message: 'Line 1\r\nLine 2\u0000Clean',
  });
  assert.equal(cleaned.name, 'Abdul Rahman M');
  assert.equal(cleaned.email, 'test@example.com Bcc:evil@example.com');
  assert.equal(cleaned.subject, 'Hello World');
  assert.equal(cleaned.message, 'Line 1\nLine 2Clean');
});

test('resolveActiveSection handles top of page, mid sections, and bottom contact section', () => {
  const sections = [
    { id: 'projects', top: 800 },
    { id: 'about', top: 1800 },
    { id: 'experience', top: 2600 },
    { id: 'skills', top: 3600 },
    { id: 'credentials', top: 4500 },
    { id: 'contact', top: 5300 },
  ];

  // At top hero area before first section
  assert.equal(resolveActiveSection(sections, 0, 900, 6200), '');
  // Scrolled into projects
  assert.equal(resolveActiveSection(sections, 750, 900, 6200), '#projects');
  // Scrolled into skills
  assert.equal(resolveActiveSection(sections, 3550, 900, 6200), '#skills');
  // Scrolled to bottom of document -> contact takes focus
  assert.equal(resolveActiveSection(sections, 5300, 900, 6200), '#contact');
  assert.equal(resolveActiveSection(sections, 5260, 900, 6200), '#contact');
});

test('computeScrollProgress returns clamped 0..1 progress across scroll bounds', () => {
  assert.equal(computeScrollProgress(0, 900, 3900), 0);
  assert.equal(computeScrollProgress(1500, 900, 3900), 0.5);
  assert.equal(computeScrollProgress(3000, 900, 3900), 1);
  assert.equal(computeScrollProgress(4200, 900, 3900), 1);
  assert.equal(computeScrollProgress(-50, 900, 3900), 0);
  assert.equal(computeScrollProgress(100, 900, 800), 0);
});

test('getAllSkillCompetencies and buildSkillMarqueeRows cover all competencies without duplicates', () => {
  const groupsWithDup: SkillGroup[] = [
    ...SAMPLE_SKILL_GROUPS,
    {
      id: 'AI & Agentic Development',
      index: '03',
      title: 'AI & Agentic Development',
      description: 'AI tools',
      items: ['Python', 'Claude', 'DeepSeek'],
    },
    {
      id: 'Practices & Leadership',
      index: '04',
      title: 'Practices & Leadership',
      description: 'Practices',
      items: ['Agile', 'Technical Mentorship'],
    },
  ];

  const all = getAllSkillCompetencies(groupsWithDup);
  assert.deepEqual(
    all.map((item) => item.label),
    [
      'Python',
      'FastAPI',
      'JavaScript',
      'Linux (Ubuntu)',
      'n8n',
      'Claude',
      'DeepSeek',
      'Agile',
      'Technical Mentorship',
    ]
  );

  const { primaryRow, secondaryRow } = buildSkillMarqueeRows(groupsWithDup);
  assert.deepEqual(
    primaryRow.map((item) => item.label),
    ['Python', 'FastAPI', 'JavaScript', 'Linux (Ubuntu)', 'n8n']
  );
  assert.deepEqual(
    secondaryRow.map((item) => item.label),
    ['Claude', 'DeepSeek', 'Agile', 'Technical Mentorship']
  );
  assert.equal(primaryRow.length + secondaryRow.length, all.length);
});

test('GitHub calendar helpers parse username, build year options, and format tooltips', () => {
  assert.equal(extractGitHubUsername('https://github.com/Ar141204'), 'Ar141204');
  assert.equal(extractGitHubUsername('https://github.com/Ar141204/'), 'Ar141204');
  assert.equal(extractGitHubUsername('github.com/Ar141204'), 'Ar141204');
  assert.equal(extractGitHubUsername('@Ar141204'), 'Ar141204');
  assert.equal(extractGitHubUsername('   ', 'fallbackUser'), 'fallbackUser');

  assert.deepEqual(getAvailableContributionYears(2026, 1), ['last', 2026, 2025]);
  assert.deepEqual(getAvailableContributionYears(2026, 2), [
    'last',
    2026,
    2025,
    2024,
  ]);

  assert.equal(
    formatContributionTooltip({ date: '2026-05-04', count: 0 }),
    'No contributions on May 4, 2026'
  );
  assert.equal(
    formatContributionTooltip({ date: '2026-05-04', count: 1 }),
    '1 contribution on May 4, 2026'
  );
  assert.equal(
    formatContributionTooltip({ date: '2026-11-27', count: 14 }),
    '14 contributions on Nov 27, 2026'
  );
});

test('estimateProjectReadingTime computes deterministic complexity-aware reading times', () => {
  const minimal = estimateProjectReadingTime({
    title: 'Tool',
    subtitle: 'CLI',
    summary: 'Small utility.',
    architecture: 'Single script.',
    highlights: ['Fast.'],
    stack: ['Node.js'],
  });
  assert.equal(minimal.minutes, 1);
  assert.equal(minimal.label, '1 min read');

  const complex = estimateProjectReadingTime({
    title: 'VeriVault',
    subtitle: 'Financial Document Forensic Audit Platform',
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
  });
  assert.ok(complex.minutes >= 5);
  assert.equal(complex.label, `${complex.minutes} min read`);
  assert.ok(complex.minutes > minimal.minutes);
});

test('shouldShowBackToTop activates only after scrolling past the hero section or fallback threshold', () => {
  // Hero is still visible on screen
  assert.equal(shouldShowBackToTop(640, 0, 900), false);
  assert.equal(shouldShowBackToTop(120, 700, 900), false);
  // Hero bottom reaches or clears the fixed header offset (80px)
  assert.equal(shouldShowBackToTop(80, 740, 900), true);
  assert.equal(shouldShowBackToTop(-240, 1060, 900), true);
  // Fallback when hero element is absent
  assert.equal(shouldShowBackToTop(null, 200, 900), false);
  assert.equal(shouldShowBackToTop(null, 675, 900), true);
});

test('computeConfettiOrigin normalizes target rect and clamps within safe viewport bounds', () => {
  assert.deepEqual(
    computeConfettiOrigin(null, { width: 1440, height: 900 }),
    { x: 0.5, y: 0.65 }
  );
  assert.deepEqual(
    computeConfettiOrigin(
      { left: 100, top: 200, width: 620, height: 400 },
      { width: 1440, height: 900 }
    ),
    { x: 0.285, y: 0.422 }
  );
  // Clamps out-of-bounds coordinates safely inside [0.15, 0.85]
  assert.deepEqual(
    computeConfettiOrigin(
      { left: -400, top: 1200, width: 100, height: 100 },
      { width: 1440, height: 900 }
    ),
    { x: 0.15, y: 0.85 }
  );
});

