import { useState } from 'react';
import { ArrowUpRight, Clock, Github, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectId } from '../i18n/translations';
import {
  estimateProjectReadingTime,
  filterProjects,
} from '../utils/portfolioLogic';
import { getProjectSeoMeta, SECTION_SEO } from '../utils/seo';
import { ProjectModal } from './ProjectModal';
import {
  CurvedHandArrow,
  TornPaperEdge,
  WavyUnderline,
} from './TactileMotifs';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_HOVER,
  SPRING_LINK_TAP,
  SPRING_LINK_TRANSITION,
} from '../utils/motionPresets';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Forensics',
  'Full-Stack',
  'AI & ML',
  'Computer Vision',
];

const CARD_ROTATIONS = [
  'md:-rotate-[1deg]',
  'md:rotate-[0.8deg]',
  'md:rotate-[0.7deg]',
  'md:-rotate-[0.9deg]',
];

interface ProjectsSectionProps {
  activeProject?: ProjectItem | null;
  onOpenProject?: (project: ProjectItem) => void;
  onCloseProject?: () => void;
  onRequestDemo?: (project: ProjectItem) => void;
}

export function ProjectsSection({
  activeProject: controlledProject,
  onOpenProject,
  onCloseProject,
  onRequestDemo,
}: ProjectsSectionProps) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [internalProject, setInternalProject] = useState<ProjectItem | null>(
    null
  );

  const activeProject =
    controlledProject !== undefined ? controlledProject : internalProject;
  const openProject = (project: ProjectItem) => {
    if (onOpenProject) {
      onOpenProject(project);
    } else {
      setInternalProject(project);
    }
  };
  const closeProject = () => {
    if (onCloseProject) {
      onCloseProject();
    } else {
      setInternalProject(null);
    }
  };

  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  return (
      <section
      id="projects"
      itemScope
      itemType="https://schema.org/CollectionPage"
      className="relative overflow-x-clip scroll-mt-24 bg-amber-paper text-[var(--theme-band-amber-text)]"
    >
      <meta itemProp="name" content={SECTION_SEO.projects.name} />
      <meta itemProp="description" content={SECTION_SEO.projects.description} />
      {/* Top torn edge transitioning from marquee band */}
      <TornPaperEdge fill="var(--theme-marquee-bg)" position="top" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Section header + handwritten note + Kiki-style rectangular filter buttons with counts */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-hand text-2xl font-bold tracking-wide text-[var(--theme-band-amber-eyebrow)]">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-5xl uppercase leading-[0.98] text-[var(--theme-band-amber-text)] sm:text-6xl lg:text-7xl">
              {t.projects.heading}
            </h2>
            <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-[var(--theme-band-amber-muted)]">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <p className="font-hand text-2xl font-bold leading-tight text-[var(--theme-band-amber-text)]">
              {t.projects.noteTop}
              <br />
              {t.projects.noteBottom}
            </p>
            <CurvedHandArrow
              color="currentColor"
              className="h-12 w-12 text-[var(--theme-band-amber-text)]"
            />
          </div>
        </div>

        {/* Kiki-style hard-shadow rectangular category filter tabs with item counts */}
        <div
          role="tablist"
          aria-label={t.projects.filterAriaLabel}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          {CATEGORIES.map((category) => {
            const count = filterProjects(PROJECTS, category).length;
            const isSelected = selectedCategory === category;
            return (
              <motion.button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                whileHover={SPRING_BUTTON_HOVER}
                whileTap={SPRING_BUTTON_TAP}
                transition={SPRING_BUTTON_TRANSITION}
                className={`brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] px-4 py-2 font-hand text-xl font-bold tracking-wide brutal-shadow-sm ${
                  isSelected
                    ? 'bg-[var(--theme-band-amber-eyebrow)] text-[var(--theme-surface-elevated)] data-active-tab'
                    : 'bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] hover:bg-[#FCA311] hover:text-black'
                }`}
              >
                <span>{t.projects.categories[category]}</span>
                <span className="tabular-nums opacity-85">{count}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Tilted pure-white brutalist cards in a balanced 2x2 grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const readingTime = estimateProjectReadingTime(project);
              const localized = t.projects.items[project.id as ProjectId];
              const badgeLabel =
                t.projects.statusBadges[
                  project.statusBadge as keyof typeof t.projects.statusBadges
                ] ?? project.statusBadge;

              const projectSeo = getProjectSeoMeta(project);

              return (
                <motion.article
                  layout
                  key={project.id}
                  itemScope
                  itemType="https://schema.org/SoftwareApplication"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="relative flex hover:z-10"
                >
                  <meta itemProp="name" content={project.title} />
                  <meta itemProp="description" content={projectSeo.description} />
                  <meta
                    itemProp="applicationCategory"
                    content={projectSeo.applicationCategory}
                  />
                  <meta itemProp="url" content={projectSeo.path} />
                  <div
                    data-testid={`project-card-${project.id}`}
                    className={`group flex w-full flex-col border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] p-6 brutal-shadow transition-[transform,scale,rotate,translate,border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1.5 hover:scale-[1.025] hover:rotate-0 hover:border-[#FCA311] hover:shadow-[9px_9px_0_var(--theme-shadow-color)] ${
                      CARD_ROTATIONS[idx % CARD_ROTATIONS.length]
                    }`}
                  >
                    {/* Visual frame */}
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`${t.projects.inspectCta}: ${project.title}`}
                      className="relative mb-5 block aspect-[16/10] w-full overflow-hidden border-2 border-[var(--theme-border)] bg-[#14213D] text-start transition-colors duration-300 group-hover:border-[#FCA311]"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute start-2.5 top-2.5 border-2 border-black bg-[#FCA311] px-2.5 py-0.5 font-display text-xs uppercase tracking-wider text-black">
                        {project.index} · {project.year}
                      </span>
                      <span
                        className={`absolute end-2.5 top-2.5 border-2 border-black px-2.5 py-0.5 font-display text-xs uppercase tracking-wider ${
                          project.statusBadge === 'IN DEVELOPMENT'
                            ? 'bg-[#14213D] text-[#FCA311]'
                            : 'bg-black text-[#FCA311]'
                        }`}
                      >
                        {badgeLabel}
                      </span>
                    </button>

                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--theme-surface-accent)]">
                        {localized?.subtitle ?? project.subtitle}
                      </p>
                      <span
                        data-testid={`project-reading-time-${project.id}`}
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--theme-surface-muted)] tabular-nums"
                      >
                        <Clock
                          className="h-3.5 w-3.5 shrink-0 text-[#FCA311] stroke-[2.5]"
                          aria-hidden="true"
                        />
                        <span>
                          {readingTime.minutes} {t.projects.minReadSuffix}
                        </span>
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-3xl uppercase leading-[1.02] text-[var(--theme-surface-text)]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                      {localized?.summary ?? project.summary}
                    </p>

                    {/* Kiki signature dashed separator */}
                    <hr className="my-5 border-t-2 border-dashed border-[var(--theme-divider)] transition-colors duration-300 group-hover:border-[#FCA311]/55" />

                    {/* Handwritten takeaway quote + clean stack line */}
                    <p className="font-hand text-[1.3rem] font-bold leading-snug text-[var(--theme-surface-accent)]">
                      &ldquo;{localized?.highlights[0] ?? project.highlights[0]}
                      &rdquo;
                    </p>

                    <p
                      dir="ltr"
                      className="mt-3 text-xs font-semibold uppercase tracking-wide text-[var(--theme-surface-subtle)]"
                    >
                      {project.stack.join(' • ')}
                    </p>

                    {/* Card footer actions — Kiki signature amber brutal button + wavy underlined handwritten link */}
                    <div className="mt-auto pt-6">
                      <motion.a
                        href={projectSeo.path}
                        onClick={(event) => {
                          event.preventDefault();
                          openProject(project);
                        }}
                        whileHover={SPRING_BUTTON_HOVER}
                        whileTap={SPRING_BUTTON_TAP}
                        transition={SPRING_BUTTON_TRANSITION}
                        className="brutal-btn flex w-full items-center justify-center gap-2 border-2 border-black bg-[#FCA311] px-4 py-3 font-display text-base uppercase tracking-wider text-black brutal-shadow-sm"
                      >
                        <Layers className="h-4 w-4 stroke-[2.4]" />
                        <span>{t.projects.inspectCta}</span>
                      </motion.a>

                      <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={SPRING_LINK_HOVER}
                            whileTap={SPRING_LINK_TAP}
                            transition={SPRING_LINK_TRANSITION}
                            className="group/link inline-flex flex-col items-center font-hand text-lg font-bold tracking-wider text-[var(--theme-surface-text)]"
                          >
                            <span className="inline-flex items-center gap-1">
                              {t.projects.openLiveCta}
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                            </span>
                            <WavyUnderline
                              color="#FCA311"
                              className="mt-0.5 w-28"
                            />
                          </motion.a>
                        )}
                        {project.githubUrl ? (
                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={SPRING_LINK_HOVER}
                            whileTap={SPRING_LINK_TAP}
                            transition={SPRING_LINK_TRANSITION}
                            className="group/link inline-flex flex-col items-center font-hand text-lg font-bold tracking-wider text-[var(--theme-surface-text)]"
                          >
                            <span className="inline-flex items-center gap-1">
                              <Github className="h-4 w-4" />
                              {t.projects.viewSourceCta}
                            </span>
                            <WavyUnderline
                              color="var(--theme-surface-accent)"
                              className="mt-0.5 w-24"
                            />
                          </motion.a>
                        ) : (
                          <span className="inline-flex flex-col items-center font-hand text-lg font-bold tracking-wider text-[var(--theme-surface-accent)]">
                            <span>{t.projects.inDevelopment}</span>
                            <WavyUnderline
                              color="var(--theme-surface-accent)"
                              className="mt-0.5 w-28"
                            />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom torn-paper transition into paper editorial band */}
      <TornPaperEdge fill="var(--theme-band-paper-bg)" position="bottom" />

      <ProjectModal
        project={activeProject}
        onClose={closeProject}
        onRequestDemo={onRequestDemo}
      />
    </section>
  );
}
