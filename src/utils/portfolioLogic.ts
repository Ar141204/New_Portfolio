import type {
  CredentialItem,
  ProjectCategory,
  ProjectItem,
  SkillGroup,
  SkillGroupId,
} from '../data/portfolioData';

export type CredentialDeckCategory =
  | 'All'
  | 'AI & Cloud'
  | 'Code & SQL'
  | 'Security & Events';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.tags.includes(category));
}

export function filterSkillGroups(
  groups: readonly SkillGroup[],
  selectedGroup: SkillGroupId
): SkillGroup[] {
  if (selectedGroup === 'All') {
    return [...groups];
  }
  return groups.filter((group) => group.id === selectedGroup);
}

export interface SkillMarqueeItem {
  label: string;
  groupId: Exclude<SkillGroupId, 'All'>;
  groupIndex: string;
}

export function getAllSkillCompetencies(
  groups: readonly SkillGroup[]
): SkillMarqueeItem[] {
  const seen = new Set<string>();
  const items: SkillMarqueeItem[] = [];

  for (const group of groups) {
    for (const rawSkill of group.items) {
      const label = rawSkill.trim();
      const key = label.toLowerCase();
      if (!label || seen.has(key)) {
        continue;
      }
      seen.add(key);
      items.push({
        label,
        groupId: group.id,
        groupIndex: group.index,
      });
    }
  }

  return items;
}

export function buildSkillMarqueeRows(groups: readonly SkillGroup[]): {
  primaryRow: SkillMarqueeItem[];
  secondaryRow: SkillMarqueeItem[];
} {
  if (groups.length <= 1) {
    const all = getAllSkillCompetencies(groups);
    const mid = Math.ceil(all.length / 2);
    return {
      primaryRow: all.slice(0, mid),
      secondaryRow: all.slice(mid),
    };
  }

  const splitIndex = Math.ceil(groups.length / 2);
  const primaryGroups = groups.slice(0, splitIndex);
  const secondaryGroups = groups.slice(splitIndex);

  const primaryRow = getAllSkillCompetencies(primaryGroups);
  const seenPrimary = new Set(
    primaryRow.map((item) => item.label.toLowerCase())
  );
  const secondaryRow = getAllSkillCompetencies(secondaryGroups).filter(
    (item) => !seenPrimary.has(item.label.toLowerCase())
  );

  return { primaryRow, secondaryRow };
}

export function getCredentialDeckGroup(
  credential: CredentialItem
): Exclude<CredentialDeckCategory, 'All'> {
  if (
    credential.category === 'Published Patent' ||
    credential.category === 'Cloud & AI'
  ) {
    return 'AI & Cloud';
  }
  if (
    credential.category === 'Databases' ||
    credential.category === 'Programming' ||
    credential.category === 'Web'
  ) {
    return 'Code & SQL';
  }
  return 'Security & Events';
}

export function filterCredentials(
  credentials: readonly CredentialItem[],
  category: CredentialDeckCategory
): CredentialItem[] {
  if (category === 'All') {
    return [...credentials];
  }
  return credentials.filter(
    (item) => getCredentialDeckGroup(item) === category
  );
}

export function getNextCardIndex(currentIndex: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (currentIndex + 1) % total;
}

export function getPrevCardIndex(currentIndex: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (currentIndex - 1 + total) % total;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS_SINGLE_LINE = /[\r\n\t\x00-\x1F\x7F]+/g;
const CONTROL_CHARS_MULTILINE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/g;

export const CONTACT_LIMITS = {
  nameMax: 120,
  emailMax: 254,
  subjectMax: 160,
  messageMax: 4000,
} as const;

export function sanitizeContactInput(
  values: ContactFormValues
): ContactFormValues {
  const cleanSingle = (input: unknown, maxLen: number) =>
    typeof input === 'string'
      ? input
          .replace(CONTROL_CHARS_SINGLE_LINE, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, maxLen)
      : '';

  const cleanMultiline = (input: unknown, maxLen: number) =>
    typeof input === 'string'
      ? input
          .replace(/\r\n?/g, '\n')
          .replace(CONTROL_CHARS_MULTILINE, '')
          .trim()
          .slice(0, maxLen)
      : '';

  return {
    name: cleanSingle(values.name, CONTACT_LIMITS.nameMax),
    email: cleanSingle(values.email, CONTACT_LIMITS.emailMax),
    subject: cleanSingle(values.subject, CONTACT_LIMITS.subjectMax),
    message: cleanMultiline(values.message, CONTACT_LIMITS.messageMax),
  };
}

export function validateContactForm(
  values: ContactFormValues
): { isValid: boolean; errors: ContactFormErrors } {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (trimmedName.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name must be under ${CONTACT_LIMITS.nameMax} characters.`;
  }

  if (
    !EMAIL_PATTERN.test(trimmedEmail) ||
    trimmedEmail.length > CONTACT_LIMITS.emailMax
  ) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  } else if (trimmedMessage.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message must be under ${CONTACT_LIMITS.messageMax} characters.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues
): string {
  const sanitized = sanitizeContactInput(values);
  const subject = sanitized.subject || 'Portfolio Inquiry';
  const body = `Name: ${sanitized.name}\nEmail: ${sanitized.email}\n\n${sanitized.message}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface SectionPosition {
  id: string;
  top: number;
}

export function resolveActiveSection(
  sections: readonly SectionPosition[],
  scrollY: number,
  viewportHeight: number,
  docHeight: number,
  activationOffset = 180
): string {
  if (sections.length === 0) {
    return '';
  }

  // When scrolled to the very bottom of the page, activate the final section (e.g. #contact)
  if (docHeight > 0 && scrollY + viewportHeight >= docHeight - 60) {
    return `#${sections[sections.length - 1].id}`;
  }

  const probeY = scrollY + activationOffset;
  if (probeY < sections[0].top) {
    return '';
  }

  let activeId = sections[0].id;
  for (const section of sections) {
    if (section.top <= probeY) {
      activeId = section.id;
    } else {
      break;
    }
  }

  return `#${activeId}`;
}

export function computeScrollProgress(
  scrollY: number,
  viewportHeight: number,
  docHeight: number
): number {
  const maxScroll = docHeight - viewportHeight;
  if (maxScroll <= 0) {
    return 0;
  }
  const ratio = scrollY / maxScroll;
  return Math.min(1, Math.max(0, ratio));
}

export function computeCardTilt(
  relativeX: number,
  relativeY: number,
  maxTiltDegrees = 7
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, relativeX - 0.5));
  const clampedY = Math.max(-0.5, Math.min(0.5, relativeY - 0.5));
  return {
    rotateX: Number((-clampedY * 2 * maxTiltDegrees).toFixed(2)),
    rotateY: Number((clampedX * 2 * maxTiltDegrees).toFixed(2)),
  };
}

export type ContributionYearOption = 'last' | number;

export function extractGitHubUsername(
  githubUrlOrHandle: string,
  fallback = 'Ar141204'
): string {
  const cleaned = githubUrlOrHandle.trim().replace(/\/+$/, '');
  if (!cleaned) {
    return fallback;
  }

  const withoutProtocol = cleaned
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '')
    .replace(/^github\.com\//i, '')
    .replace(/^@/, '');

  const firstSegment = withoutProtocol.split('/')[0]?.trim() ?? '';
  return /^[a-zA-Z0-9-]+$/.test(firstSegment) ? firstSegment : fallback;
}

export function getAvailableContributionYears(
  currentYear: number,
  pastYearCount = 1
): ContributionYearOption[] {
  const safeCurrentYear = Number.isInteger(currentYear)
    ? currentYear
    : new Date().getFullYear();
  const safeCount = Math.max(0, Math.min(4, Math.floor(pastYearCount)));
  const years: ContributionYearOption[] = ['last'];
  for (let offset = 0; offset <= safeCount; offset += 1) {
    years.push(safeCurrentYear - offset);
  }
  return years;
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function formatContributionTooltip(activity: {
  date: string;
  count: number;
}): string {
  const safeCount = Math.max(0, Math.floor(activity.count));
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(activity.date.trim());

  let formattedDate = activity.date.trim();
  if (match) {
    const year = Number(match[1]);
    const monthIndex = Number(match[2]) - 1;
    const day = Number(match[3]);
    const monthName = SHORT_MONTHS[monthIndex];
    if (monthName && day >= 1 && day <= 31) {
      formattedDate = `${monthName} ${day}, ${year}`;
    }
  }

  if (safeCount === 0) {
    return `No contributions on ${formattedDate}`;
  }
  const noun = safeCount === 1 ? 'contribution' : 'contributions';
  return `${safeCount} ${noun} on ${formattedDate}`;
}

export function estimateProjectReadingTime(
  project: Pick<
    ProjectItem,
    'title' | 'subtitle' | 'summary' | 'architecture' | 'highlights' | 'stack' | 'pipelineSteps'
  >
): { minutes: number; label: string } {
  const textParts = [
    project.title,
    project.subtitle,
    project.summary,
    project.architecture,
    ...project.highlights,
    ...(project.pipelineSteps ?? []).flatMap((stage) => [
      stage.title,
      stage.detail,
    ]),
  ];

  const wordCount = textParts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const pipelineWeight = (project.pipelineSteps?.length ?? 0) * 0.5;
  const stackWeight = project.stack.length * 0.3;
  const minutes = Math.max(
    1,
    Math.round(wordCount / 85 + pipelineWeight + stackWeight)
  );

  return {
    minutes,
    label: `${minutes} min read`,
  };
}

export function shouldShowBackToTop(
  heroBottom: number | null,
  scrollY: number,
  viewportHeight: number,
  headerOffset = 80
): boolean {
  if (heroBottom !== null && Number.isFinite(heroBottom)) {
    return heroBottom <= headerOffset;
  }
  const fallbackThreshold = Math.max(320, Math.round(viewportHeight * 0.75));
  return scrollY >= fallbackThreshold;
}

export function computeConfettiOrigin(
  rect: { left: number; top: number; width: number; height: number } | null,
  viewport: { width: number; height: number }
): { x: number; y: number } {
  if (!rect || viewport.width <= 0 || viewport.height <= 0) {
    return { x: 0.5, y: 0.65 };
  }
  const rawX = (rect.left + rect.width / 2) / viewport.width;
  const rawY = (rect.top + rect.height * 0.45) / viewport.height;
  const clamp = (value: number) =>
    Number(Math.min(0.85, Math.max(0.15, value)).toFixed(3));
  return {
    x: clamp(rawX),
    y: clamp(rawY),
  };
}

