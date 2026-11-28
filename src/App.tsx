import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { PROJECTS, type ProjectItem } from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutExperienceSection } from './components/AboutExperienceSection';
import { SkillsCredentialsSection } from './components/SkillsCredentialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { PrintResume } from './components/PrintResume';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SoundProvider } from './context/SoundContext';
import { resolveActiveSection } from './utils/portfolioLogic';
import {
  buildPortfolioJsonLd,
  buildProjectJsonLd,
  DEFAULT_CANONICAL_TITLE,
  DEFAULT_META_DESCRIPTION,
  getProjectSeoMeta,
  parseProjectSlugFromLocation,
  resolveAbsoluteAssetUrl,
  safeJsonLdStringify,
  SECTION_SEO,
  type PortfolioSectionId,
} from './utils/seo';

const TRACKED_SECTION_IDS: PortfolioSectionId[] = [
  'projects',
  'about',
  'experience',
  'skills',
  'credentials',
  'contact',
];

function upsertHeadMeta(
  attr: 'property' | 'name',
  key: string,
  value: string
): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = value;
}

function upsertJsonLdScript(id: string, data: Record<string, unknown> | null): void {
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (!data) {
    existing?.remove();
    return;
  }

  const scriptEl = existing ?? document.createElement('script');
  scriptEl.id = id;
  scriptEl.type = 'application/ld+json';
  scriptEl.textContent = safeJsonLdStringify(data);
  if (!existing) {
    document.head.appendChild(scriptEl);
  }
}

function PortfolioShell() {
  const { t } = useLanguage();
  const [prefilledTopic, setPrefilledTopic] = useState<string>('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() => {
    if (typeof window === 'undefined') return null;
    return parseProjectSlugFromLocation(
      window.location.pathname,
      window.location.search,
      PROJECTS
    );
  });
  const [activeSectionId, setActiveSectionId] =
    useState<PortfolioSectionId>('top');

  // Sync browser back/forward navigation with individual project routes
  useEffect(() => {
    const handlePopState = () => {
      const matched = parseProjectSlugFromLocation(
        window.location.pathname,
        window.location.search,
        PROJECTS
      );
      setActiveProject(matched);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to projects section when landing directly on /projects/<id> or hash anchor
  useEffect(() => {
    if (activeProject) {
      const isProjectRoute = window.location.pathname
        .toLowerCase()
        .startsWith('/projects/');
      if (isProjectRoute) {
        const projectsEl = document.getElementById('projects');
        projectsEl?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
      return;
    }

    const rawHash = window.location.hash.replace(/^#/, '');
    if (rawHash) {
      const targetEl = document.getElementById(rawHash);
      targetEl?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    // Only run once on initial deep link mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Track visible portfolio section on scroll for section-specific meta tags
  useEffect(() => {
    const computeVisibleSection = () => {
      const positions = TRACKED_SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : 0,
        };
      }).filter((item) => item.top > 0);

      const resolvedHash = resolveActiveSection(
        positions,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      const nextId = (resolvedHash.replace(/^#/, '') ||
        'top') as PortfolioSectionId;
      setActiveSectionId((prev) => (prev === nextId ? prev : nextId));
    };

    computeVisibleSection();
    window.addEventListener('scroll', computeVisibleSection, { passive: true });
    window.addEventListener('resize', computeVisibleSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeVisibleSection);
      window.removeEventListener('resize', computeVisibleSection);
    };
  }, []);

  // Synchronize <title>, <meta name="description">, OpenGraph, Twitter, canonical, and JSON-LD
  useEffect(() => {
    const origin = window.location.origin;
    upsertJsonLdScript('portfolio-jsonld', buildPortfolioJsonLd(PROJECTS, origin));

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }

    if (activeProject) {
      const projectSeo = getProjectSeoMeta(activeProject);
      const projectUrl = `${origin}${projectSeo.path}`;
      const projectImage = resolveAbsoluteAssetUrl(activeProject.image, origin);

      document.title = projectSeo.title;
      canonicalLink.href = projectUrl;

      upsertHeadMeta('name', 'description', projectSeo.description);
      upsertHeadMeta('property', 'og:type', 'article');
      upsertHeadMeta('property', 'og:title', projectSeo.title);
      upsertHeadMeta('property', 'og:description', projectSeo.description);
      upsertHeadMeta('property', 'og:url', projectUrl);
      upsertHeadMeta('property', 'og:image', projectImage);
      upsertHeadMeta('name', 'twitter:title', projectSeo.title);
      upsertHeadMeta('name', 'twitter:description', projectSeo.description);
      upsertHeadMeta('name', 'twitter:image', projectImage);

      upsertJsonLdScript(
        'project-jsonld',
        buildProjectJsonLd(activeProject, origin)
      );
      return;
    }

    upsertJsonLdScript('project-jsonld', null);

    const sectionMeta = SECTION_SEO[activeSectionId];
    const pageTitle =
      activeSectionId === 'top' ? DEFAULT_CANONICAL_TITLE : sectionMeta.title;
    const pageDescription =
      activeSectionId === 'top'
        ? DEFAULT_META_DESCRIPTION
        : sectionMeta.description;
    const sectionUrl =
      activeSectionId === 'top'
        ? `${origin}/`
        : `${origin}/${sectionMeta.hash}`;
    const ogImageUrl = `${origin}/og-card.jpg`;

    document.title = pageTitle;
    canonicalLink.href = `${origin}${window.location.pathname === '/' ? '/' : window.location.pathname}`;

    upsertHeadMeta('name', 'description', pageDescription);
    upsertHeadMeta('property', 'og:type', 'website');
    upsertHeadMeta('property', 'og:title', pageTitle);
    upsertHeadMeta('property', 'og:description', pageDescription);
    upsertHeadMeta('property', 'og:url', sectionUrl);
    upsertHeadMeta('property', 'og:image', ogImageUrl);
    upsertHeadMeta('name', 'twitter:title', pageTitle);
    upsertHeadMeta('name', 'twitter:description', pageDescription);
    upsertHeadMeta('name', 'twitter:image', ogImageUrl);
  }, [activeProject, activeSectionId]);

  const handleOpenProject = useCallback((project: ProjectItem) => {
    setActiveProject(project);
    const targetPath = getProjectSeoMeta(project).path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ projectId: project.id }, '', targetPath);
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    if (
      window.location.pathname.toLowerCase().startsWith('/projects/') ||
      new URLSearchParams(window.location.search).has('project')
    ) {
      window.history.pushState(null, '', '/#projects');
    }
  }, []);

  const handleRequestDemo = (project: ProjectItem) => {
    setPrefilledTopic(`${project.title} — ${t.contact.demoRequestSuffix}`);
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const messageInput = document.getElementById('contact-message');
      if (messageInput instanceof HTMLTextAreaElement) {
        messageInput.focus({ preventScroll: true });
      }
    }, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen-portfolio min-h-screen overflow-x-clip bg-white text-black print:hidden">
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar />
        <main>
          <HeroSection />
          <ProjectsSection
            activeProject={activeProject}
            onOpenProject={handleOpenProject}
            onCloseProject={handleCloseProject}
            onRequestDemo={handleRequestDemo}
          />
          <AboutExperienceSection />
          <SkillsCredentialsSection />
          <ContactSection prefilledTopic={prefilledTopic} />
        </main>
        <Footer />
        <BackToTopButton />
      </div>
      <PrintResume />
    </MotionConfig>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <SoundProvider>
        <PortfolioShell />
      </SoundProvider>
    </LanguageProvider>
  );
}

export default App;
