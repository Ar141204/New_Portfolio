import { useState } from 'react';
import { Check, ChevronDown, GraduationCap, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ABOUT_PILLARS,
  EDUCATION,
  EXPERIENCES,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import type { EducationId, ExperienceId } from '../i18n/translations';
import { MarkerHighlight, TapeStrip } from './TactileMotifs';
import {
  SPRING_LINK_TRANSITION,
  SPRING_ROW_HOVER,
  SPRING_ROW_TAP,
} from '../utils/motionPresets';
import { SECTION_SEO } from '../utils/seo';

export function AboutExperienceSection() {
  const { t } = useLanguage();
  const [expandedRoleId, setExpandedRoleId] = useState<string>(
    EXPERIENCES[0].id
  );

  return (
    <div className="overflow-x-clip bg-white-paper text-[var(--theme-surface-text)]">
      {/* ABOUT & ENGINEERING PHILOSOPHY */}
      <section
        id="about"
        itemScope
        itemType="https://schema.org/AboutPage"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24"
      >
        <meta itemProp="name" content={SECTION_SEO.about.name} />
        <meta itemProp="description" content={SECTION_SEO.about.description} />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-hand text-2xl font-bold tracking-wide text-[var(--theme-surface-accent)]">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-5xl uppercase leading-[0.98] text-[var(--theme-surface-text)] sm:text-6xl">
              {t.about.headingStart}{' '}
              <MarkerHighlight color="var(--theme-highlight-bg)">
                {t.about.headingHighlight}
              </MarkerHighlight>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[var(--theme-surface-muted)]">
              {t.about.bio}
            </p>
          </div>
        </div>

        {/* 4 brutalist capability cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const isNavy = idx % 2 === 1;
            const localizedPillar = t.about.pillars[idx];
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex flex-col border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 brutal-shadow-sm transition-transform duration-150 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--theme-border)] font-display text-lg ${
                      isNavy
                        ? 'bg-[#14213D] text-[#FCA311]'
                        : 'bg-[#FCA311] text-black'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <span className="font-hand text-lg font-bold text-[var(--theme-surface-subtle)]">
                    {t.about.pillarBadge}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase leading-tight text-[var(--theme-surface-text)]">
                  {localizedPillar?.title ?? pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                  {localizedPillar?.detail ?? pillar.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE & EDUCATION LEDGER */}
      <section
        id="experience"
        itemScope
        itemType="https://schema.org/WebPageElement"
        className="scroll-mt-24 mx-auto max-w-7xl border-t-2 border-dashed border-[var(--theme-divider)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <meta itemProp="name" content={SECTION_SEO.experience.name} />
        <meta
          itemProp="description"
          content={SECTION_SEO.experience.description}
        />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Kiki-style numbered circular experience steps connected by dashed line */}
          <div className="lg:col-span-7">
            <p className="font-hand text-2xl font-bold tracking-wide text-[var(--theme-surface-accent)]">
              {t.experience.eyebrow}
            </p>
            <h2 className="mt-1 font-display text-5xl uppercase leading-[0.98] text-[var(--theme-surface-text)] sm:text-6xl">
              {t.experience.heading}
            </h2>

            <div className="relative mt-10 space-y-6">
              {/* Vertical dashed ink line connecting the numbered markers */}
              <div
                aria-hidden="true"
                className="absolute bottom-8 start-[21px] top-8 hidden border-s-2 border-dashed border-[var(--theme-surface-subtle)] sm:block"
              />

              {EXPERIENCES.map((exp, idx) => {
                const isOpen = expandedRoleId === exp.id;
                const localizedRole =
                  t.experience.roles[exp.id as ExperienceId];
                return (
                  <div
                    key={exp.id}
                    className="relative flex flex-col gap-4 sm:flex-row sm:items-start"
                  >
                    {/* Circled Amber Step Marker */}
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--theme-border)] bg-[#FCA311] font-display text-lg text-black brutal-shadow-sm">
                      {idx + 1}
                    </div>

                    {/* Expandable brutalist role card */}
                    <div className="flex-1 border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] brutal-shadow-sm">
                      <motion.button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setExpandedRoleId(isOpen ? '' : exp.id)
                        }
                        whileHover={SPRING_ROW_HOVER}
                        whileTap={SPRING_ROW_TAP}
                        transition={SPRING_LINK_TRANSITION}
                        className="flex w-full items-start justify-between gap-4 p-5 text-start transition-colors hover:bg-[var(--theme-surface-elevated)]/60"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-wider text-[var(--theme-surface-accent)]">
                            <span>{localizedRole?.period ?? exp.period}</span>
                            <span aria-hidden="true">·</span>
                            <span>{localizedRole?.mode ?? exp.mode}</span>
                          </div>
                          <h3 className="mt-1 font-display text-2xl uppercase leading-tight text-[var(--theme-surface-text)]">
                            {localizedRole?.role ?? exp.role}
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-1.5 font-hand text-xl font-bold text-[var(--theme-surface-accent)]">
                            <span>{exp.company}</span>
                            <span className="inline-flex items-center gap-0.5 text-base font-semibold text-[var(--theme-surface-subtle)]">
                              <MapPin className="h-3.5 w-3.5" />
                              {exp.location}
                            </span>
                          </p>
                        </div>

                        <span
                          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[var(--theme-border)] transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-180 bg-[#FCA311] text-black'
                              : 'bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)]'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4 stroke-[2.5]" />
                        </span>
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t-2 border-dashed border-[var(--theme-divider)] px-5 pb-5 pt-4">
                              <p className="text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                                {localizedRole?.summary ?? exp.summary}
                              </p>
                              <ul className="mt-4 space-y-2">
                                {(
                                  localizedRole?.deliverables ??
                                  exp.deliverables
                                ).map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-sm text-[var(--theme-surface-muted)]"
                                  >
                                    <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[3] text-[var(--theme-surface-accent)]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Taped Education & Academic Ledger */}
          <div
            id="education"
            itemScope
            itemType="https://schema.org/WebPageElement"
            className="scroll-mt-24 lg:col-span-5 lg:pt-14"
          >
            <meta itemProp="name" content={SECTION_SEO.education.name} />
            <meta
              itemProp="description"
              content={SECTION_SEO.education.description}
            />
            <div className="relative border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface-alt)] p-6 pt-8 brutal-shadow md:rotate-[0.8deg]">
              <TapeStrip
                color="#FCA311"
                className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1 border border-black"
              />

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border-2 border-[var(--theme-border)] bg-[#14213D] text-[#FCA311]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-hand text-xl font-bold leading-none text-[var(--theme-surface-accent)]">
                    {t.experience.educationEyebrow}
                  </p>
                  <h3 className="font-display text-3xl uppercase leading-none text-[var(--theme-surface-text)]">
                    {t.experience.educationHeading}
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {EDUCATION.map((edu) => {
                  const localizedEdu =
                    t.experience.education[edu.id as EducationId];
                  return (
                    <div
                      key={edu.id}
                      className="border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-5 brutal-shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-surface-accent)]">
                          {edu.period}
                        </span>
                        <span className="border-2 border-black bg-[#FCA311] px-2.5 py-0.5 font-display text-sm uppercase text-black tabular-nums">
                          {localizedEdu?.metricLabel ?? edu.metricLabel}:{' '}
                          {localizedEdu?.metricValue ?? edu.metricValue}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-xl uppercase leading-snug text-[var(--theme-surface-text)]">
                        {localizedEdu?.degree ?? edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-[var(--theme-surface-muted)]">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 font-hand text-lg font-bold text-[var(--theme-surface-accent)]">
                        {edu.location}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
