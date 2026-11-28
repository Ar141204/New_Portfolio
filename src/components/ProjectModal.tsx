import { useEffect } from 'react';
import { ArrowUpRight, Check, Github, Mail, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectId } from '../i18n/translations';
import { estimateProjectReadingTime } from '../utils/portfolioLogic';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_ICON_HOVER,
  SPRING_ICON_TAP,
} from '../utils/motionPresets';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestDemo?: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestDemo,
}: ProjectModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const localized = project
    ? t.projects.items[project.id as ProjectId]
    : undefined;
  const readingTime = project ? estimateProjectReadingTime(project) : null;
  const statusBadgeLabel = project
    ? (t.projects.statusBadges[
        project.statusBadge as keyof typeof t.projects.statusBadges
      ] ?? project.statusBadge)
    : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-[3px] border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] brutal-shadow-lg"
          >
            {/* Top image banner */}
            <div className="relative aspect-[16/8.5] w-full overflow-hidden border-b-[3px] border-[var(--theme-border)] bg-[#14213D]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
              <motion.button
                type="button"
                onClick={onClose}
                aria-label={t.projects.modal.closeDossier}
                whileHover={SPRING_ICON_HOVER}
                whileTap={SPRING_ICON_TAP}
                transition={SPRING_BUTTON_TRANSITION}
                className="brutal-btn absolute end-4 top-4 inline-flex h-10 w-10 items-center justify-center border-2 border-black bg-[#FCA311] text-black brutal-shadow-sm"
              >
                <X className="h-5 w-5 stroke-[2.5]" />
              </motion.button>
              <span className="absolute bottom-3 start-4 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3 py-1 font-display text-xs uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm">
                {t.projects.modal.caseStudy} {project.index} · {project.year} ·{' '}
                {readingTime?.minutes} {t.projects.minReadSuffix.toUpperCase()}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-hand text-2xl font-bold text-[var(--theme-surface-accent)]">
                {localized?.subtitle ?? project.subtitle}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-4xl uppercase leading-none text-[var(--theme-surface-text)] sm:text-5xl"
              >
                {project.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[var(--theme-surface-muted)]">
                {localized?.summary ?? project.summary}
              </p>

              <div className="mt-6 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-alt)] p-5">
                <h4 className="font-display text-lg uppercase tracking-wider text-[var(--theme-surface-accent)]">
                  {t.projects.modal.systemArchitecture}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                  {localized?.architecture ?? project.architecture}
                </p>

                {project.pipelineSteps && project.pipelineSteps.length > 0 && (
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.pipelineSteps.map((stage, idx) => {
                      const localizedStage = localized?.pipelineSteps?.[idx];
                      return (
                        <div
                          key={stage.step}
                          className="border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-3.5 brutal-shadow-sm"
                        >
                          <span className="inline-block border border-black bg-[#FCA311] px-2 py-0.5 font-display text-xs uppercase tracking-wider text-black">
                            {t.projects.modal.stage} {stage.step}
                          </span>
                          <h5 className="mt-2 font-display text-base uppercase leading-tight text-[var(--theme-surface-text)]">
                            {localizedStage?.title ?? stage.title}
                          </h5>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--theme-surface-muted)]">
                            {localizedStage?.detail ?? stage.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-6">
                <h4 className="font-display text-lg uppercase tracking-wider text-[var(--theme-surface-text)]">
                  {t.projects.modal.keyOutcomes}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {(localized?.highlights ?? project.highlights).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--theme-surface-muted)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[3] text-[var(--theme-surface-accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t-2 border-dashed border-[var(--theme-divider)] pt-5">
                <h4 className="font-display text-sm uppercase tracking-wider text-[var(--theme-surface-subtle)]">
                  {t.projects.modal.techStack}
                </h4>
                <p
                  dir="ltr"
                  className="mt-2 text-sm font-semibold text-[var(--theme-surface-accent)]"
                >
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn inline-flex items-center gap-2 border-2 border-black bg-[#FCA311] px-5 py-3 font-display text-base uppercase tracking-wider text-black brutal-shadow-sm"
                  >
                    <span>{t.projects.modal.openLiveDemo}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                )}
                {project.githubUrl ? (
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn inline-flex items-center gap-2 border-2 border-black bg-[#14213D] px-5 py-3 font-display text-base uppercase tracking-wider text-white brutal-shadow-sm"
                  >
                    <Github className="h-4 w-4" />
                    <span>{t.projects.modal.sourceOnGithub}</span>
                  </motion.a>
                ) : (
                  <>
                    <span className="inline-flex items-center border-2 border-black bg-[#14213D] px-4 py-3 font-display text-sm uppercase tracking-wider text-[#FCA311]">
                      {statusBadgeLabel}
                    </span>
                    {onRequestDemo && (
                      <motion.button
                        type="button"
                        onClick={() => {
                          onClose();
                          onRequestDemo(project);
                        }}
                        whileHover={SPRING_BUTTON_HOVER}
                        whileTap={SPRING_BUTTON_TAP}
                        transition={SPRING_BUTTON_TRANSITION}
                        className="brutal-btn inline-flex items-center gap-2 border-2 border-black bg-[#FCA311] px-5 py-3 font-display text-base uppercase tracking-wider text-black brutal-shadow-sm"
                      >
                        <Mail className="h-4 w-4" />
                        <span>{t.projects.modal.requestPrivateDemo}</span>
                      </motion.button>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
