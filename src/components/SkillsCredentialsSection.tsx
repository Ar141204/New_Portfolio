import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileSearch,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CREDENTIALS,
  SKILL_GROUPS,
  type CredentialItem,
  type SkillGroupId,
} from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import type { CredentialId } from '../i18n/translations';
import {
  filterCredentials,
  filterSkillGroups,
  getNextCardIndex,
  getPrevCardIndex,
  type CredentialDeckCategory,
  type SkillMarqueeItem,
} from '../utils/portfolioLogic';
import {
  CurvedHandArrow,
  MarkerHighlight,
  ScribbleUnderline,
  TapeStrip,
  TornPaperEdge,
} from './TactileMotifs';
import { GitHubActivityCard } from './GitHubActivityCard';
import { SkillsMarquee } from './SkillsMarquee';
import { useSound } from '../context/SoundContext';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_ICON_HOVER,
  SPRING_ICON_TAP,
  SPRING_LINK_HOVER,
  SPRING_LINK_TAP,
  SPRING_LINK_TRANSITION,
} from '../utils/motionPresets';
import { SECTION_SEO } from '../utils/seo';

const SKILL_TAB_IDS: SkillGroupId[] = [
  'All',
  'Languages & Frameworks',
  'Tools & Environments',
  'AI & Agentic Development',
  'Practices & Leadership',
];

const DECK_CATEGORIES: CredentialDeckCategory[] = [
  'All',
  'AI & Cloud',
  'Code & SQL',
  'Security & Events',
];

export function SkillsCredentialsSection() {
  const { t, isRtl } = useLanguage();
  const { playSuccess } = useSound();
  const [selectedSkillGroup, setSelectedSkillGroup] =
    useState<SkillGroupId>('All');
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);
  const [deckCategory, setDeckCategory] =
    useState<CredentialDeckCategory>('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [activeDossier, setActiveDossier] = useState<CredentialItem | null>(
    null
  );
  const [copiedPatentNo, setCopiedPatentNo] = useState(false);

  const handleMarqueeSkillSelect = useCallback((item: SkillMarqueeItem) => {
    setSelectedSkillGroup(item.groupId);
    setHighlightedSkill(item.label);
  }, []);

  const handleCopyRecordNumber = async (recordNumber: string) => {
    try {
      await navigator.clipboard.writeText(recordNumber);
      setCopiedPatentNo(true);
      playSuccess();
      window.setTimeout(() => setCopiedPatentNo(false), 2200);
    } catch {
      setCopiedPatentNo(false);
    }
  };

  useEffect(() => {
    if (!activeDossier) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveDossier(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDossier]);

  const visibleSkillGroups = filterSkillGroups(
    SKILL_GROUPS,
    selectedSkillGroup
  );
  const filteredDeck = filterCredentials(CREDENTIALS, deckCategory);
  const safeIndex =
    filteredDeck.length > 0 ? cardIndex % filteredDeck.length : 0;
  const currentCredential = filteredDeck[safeIndex];
  const localizedCredential = currentCredential
    ? t.credentials.items[currentCredential.id as CredentialId]
    : undefined;
  const localizedDossier = activeDossier
    ? t.credentials.items[activeDossier.id as CredentialId]
    : undefined;

  const handleSelectDeckCategory = (category: CredentialDeckCategory) => {
    setDeckCategory(category);
    setCardIndex(0);
    setDirection(1);
  };

  const handleNextCard = useCallback(() => {
    setDirection(1);
    setCardIndex((prev) => getNextCardIndex(prev, filteredDeck.length));
  }, [filteredDeck.length]);

  const handlePrevCard = useCallback(() => {
    setDirection(-1);
    setCardIndex((prev) => getPrevCardIndex(prev, filteredDeck.length));
  }, [filteredDeck.length]);

  useEffect(() => {
    if (isPaused || activeDossier !== null || filteredDeck.length <= 1) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setCardIndex((prev) => getNextCardIndex(prev, filteredDeck.length));
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, activeDossier, filteredDeck.length]);

  return (
    <>
      {/* PART A: TECHNICAL TOOLKIT ON TEXTURED PRUSSIAN NAVY / OBSIDIAN BAND */}
      <section
        id="skills"
        itemScope
        itemType="https://schema.org/WebPageElement"
        className="relative overflow-x-clip scroll-mt-24 bg-navy-paper text-white"
      >
        <meta itemProp="name" content={SECTION_SEO.skills.name} />
        <meta itemProp="description" content={SECTION_SEO.skills.description} />
        <TornPaperEdge fill="var(--theme-band-paper-bg)" position="top" />

        <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-hand text-2xl font-bold tracking-wide text-[#FCA311]">
                {t.skills.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-5xl uppercase leading-[0.98] text-white sm:text-6xl">
                {t.skills.heading}
              </h2>
              <div className="mt-2">
                <ScribbleUnderline color="#FCA311" className="w-48 sm:w-64" />
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#E5E5E5] sm:text-base">
              {t.skills.subtitle}
            </p>
          </div>
        </div>

        {/* Fast-moving full-bleed technical competencies marquee */}
        <SkillsMarquee
          groups={SKILL_GROUPS}
          highlightedSkill={highlightedSkill}
          onSelectSkill={handleMarqueeSkillSelect}
        />

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24">
          {/* Kiki-style rectangular filter tabs */}
          <div
            role="tablist"
            aria-label={t.skills.filterAriaLabel}
            className="flex flex-wrap items-center gap-3"
          >
            {SKILL_TAB_IDS.map((tabId) => {
              const isSelected = selectedSkillGroup === tabId;
              const count =
                tabId === 'All'
                  ? SKILL_GROUPS.length
                  : SKILL_GROUPS.find((g) => g.id === tabId)?.items.length ?? 0;
              return (
                <motion.button
                  key={tabId}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedSkillGroup(tabId);
                    setHighlightedSkill(null);
                  }}
                  whileHover={SPRING_BUTTON_HOVER}
                  whileTap={SPRING_BUTTON_TAP}
                  transition={SPRING_BUTTON_TRANSITION}
                  className={`brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] px-4 py-2 font-hand text-xl font-bold tracking-wide brutal-shadow-sm ${
                    isSelected
                      ? 'bg-[#FCA311] text-black'
                      : 'bg-[var(--theme-surface)] text-[var(--theme-surface-text)] hover:bg-[var(--theme-surface-elevated)]'
                  }`}
                >
                  <span>{t.skills.tabs[tabId]}</span>
                  <span className="tabular-nums opacity-80">{count}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Paper-clipped brutalist skill sheets */}
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {visibleSkillGroups.map((group, idx) => {
              const localizedGroup = t.skills.groups[group.id];
              return (
                <motion.div
                  layout
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.28, delay: idx * 0.05 }}
                  className="relative border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 pt-7 text-[var(--theme-surface-text)] brutal-shadow"
                >
                  <TapeStrip
                    color="#FCA311"
                    className="absolute -top-2.5 end-6 rotate-2 border border-black"
                  />

                  <div className="flex items-baseline justify-between gap-4 border-b-2 border-dashed border-[var(--theme-divider)] pb-4">
                    <div>
                      <span className="font-hand text-lg font-bold text-[var(--theme-surface-accent)]">
                        {t.skills.sheetLabel} {group.index}
                      </span>
                      <h3 className="font-display text-3xl uppercase leading-none text-[var(--theme-surface-text)]">
                        {localizedGroup?.title ?? group.title}
                      </h3>
                    </div>
                    <span className="shrink-0 font-display text-lg text-[var(--theme-surface-accent)] tabular-nums">
                      {group.items.length} {t.skills.toolsUnit}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                    {localizedGroup?.description ?? group.description}
                  </p>

                  <ul
                    dir="ltr"
                    className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3"
                  >
                    {group.items.map((skill) => {
                      const isHighlighted = highlightedSkill === skill;
                      return (
                        <li
                          key={skill}
                          data-highlighted={isHighlighted ? 'true' : 'false'}
                          className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                            isHighlighted
                              ? '-mx-1.5 bg-[#FCA311] px-1.5 py-0.5 text-black'
                              : 'text-[var(--theme-surface-text)]'
                          }`}
                        >
                          <Check
                            className={`h-4 w-4 shrink-0 stroke-[3] ${
                              isHighlighted ? 'text-black' : 'text-[#FCA311]'
                            }`}
                          />
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Live GitHub Contribution Activity Heatmap */}
          <GitHubActivityCard />
        </div>

        {/* Torn edge transitioning directly into the Credentials Deck band */}
        <TornPaperEdge fill="var(--theme-band-amber-bg)" position="bottom" />
      </section>

      {/* PART B: INTERACTIVE FLICKABLE CREDENTIALS DECK */}
      <section
        id="credentials"
        itemScope
        itemType="https://schema.org/WebPageElement"
        className="relative overflow-x-clip scroll-mt-24 bg-amber-paper text-[var(--theme-band-amber-text)]"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') handleNextCard();
          if (e.key === 'ArrowLeft') handlePrevCard();
        }}
      >
        <meta itemProp="name" content={SECTION_SEO.credentials.name} />
        <meta
          itemProp="description"
          content={SECTION_SEO.credentials.description}
        />
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {/* Header with playful hand-drawn callout */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-hand text-2xl font-bold tracking-wide text-[var(--theme-band-amber-eyebrow)]">
                {t.credentials.eyebrow}
              </p>
              <h2 className="mt-1 font-display text-5xl uppercase leading-[0.98] text-[var(--theme-band-amber-text)] sm:text-6xl lg:text-7xl">
                {t.credentials.heading}
              </h2>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <p className="font-hand text-2xl font-bold leading-tight text-[var(--theme-band-amber-text)]">
                {t.credentials.noteTop}
                <br />
                {t.credentials.noteBottom}
              </p>
              <CurvedHandArrow
                color="currentColor"
                className="h-12 w-12 text-[var(--theme-band-amber-text)]"
              />
            </div>
          </div>

          {/* Kiki-style rectangular filter buttons with counts */}
          <div
            role="tablist"
            aria-label={t.credentials.filterAriaLabel}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {DECK_CATEGORIES.map((category) => {
              const count = filterCredentials(CREDENTIALS, category).length;
              const isSelected = deckCategory === category;
              return (
                <motion.button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectDeckCategory(category)}
                  whileHover={SPRING_BUTTON_HOVER}
                  whileTap={SPRING_BUTTON_TAP}
                  transition={SPRING_BUTTON_TRANSITION}
                  className={`brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] px-4 py-2 font-hand text-xl font-bold tracking-wide brutal-shadow-sm ${
                    isSelected
                      ? 'bg-[var(--theme-band-amber-eyebrow)] text-[var(--theme-surface-elevated)]'
                      : 'bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] hover:bg-[#FCA311] hover:text-black'
                  }`}
                >
                  <span>{t.credentials.categories[category]}</span>
                  <span className="tabular-nums opacity-85">{count}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Stacked Fanned Card Deck + Flanking Prev/Next Controls */}
          <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Prev Control (Desktop) */}
            <div className="hidden justify-center lg:col-span-2 lg:flex">
              <motion.button
                type="button"
                onClick={handlePrevCard}
                disabled={filteredDeck.length <= 1}
                aria-label={`${t.credentials.backTop} ${t.credentials.backBottom}`}
                whileHover={
                  filteredDeck.length > 1
                    ? { x: -4, y: -1, scale: 1.04 }
                    : undefined
                }
                whileTap={
                  filteredDeck.length > 1 ? { x: 1, scale: 0.96 } : undefined
                }
                transition={SPRING_BUTTON_TRANSITION}
                className="group flex flex-col items-center gap-2 text-center font-display text-base uppercase leading-tight tracking-wider text-[var(--theme-band-amber-text)] disabled:opacity-40"
              >
                <span>
                  {t.credentials.backTop}
                  <br />
                  {t.credentials.backBottom}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] brutal-shadow-sm transition-colors group-hover:bg-[var(--theme-band-amber-eyebrow)] group-hover:text-[var(--theme-surface-elevated)]">
                  <ArrowLeft
                    className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`}
                  />
                </span>
              </motion.button>
            </div>

            {/* Center Fanned Note Stack */}
            <div className="relative mx-auto w-full max-w-3xl py-4 lg:col-span-8">
              {/* Fanned background sheets underneath the active card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-2 top-5 -rotate-[2.2deg] border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 bottom-3 top-4 rotate-[1.4deg] border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface-elevated)]"
              />

              {/* Active foreground note card */}
              <div className="relative min-h-[290px] sm:min-h-[300px]">
                <AnimatePresence mode="wait" custom={direction}>
                  {currentCredential && (
                    <motion.article
                      key={`${deckCategory}-${currentCredential.id}`}
                      custom={direction}
                      initial={{
                        opacity: 0,
                        x: direction > 0 ? 44 : -44,
                        rotate: direction > 0 ? 1.5 : -1.5,
                      }}
                      animate={{ opacity: 1, x: 0, rotate: 0 }}
                      exit={{
                        opacity: 0,
                        x: direction > 0 ? -44 : 44,
                        rotate: direction > 0 ? -1.5 : 1.5,
                      }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex min-h-[290px] flex-col justify-between border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-6 text-[var(--theme-surface-text)] brutal-shadow-lg sm:min-h-[300px] sm:p-9"
                    >
                      <div>
                        <span className="inline-block border-2 border-[var(--theme-border)] bg-[#14213D] px-2.5 py-0.5 font-display text-xs uppercase tracking-wider text-[#FCA311]">
                          {localizedCredential?.category ??
                            currentCredential.category}
                        </span>

                        <h3 className="mt-4 font-hand text-3xl font-bold leading-snug text-[var(--theme-surface-text)] sm:text-[2.25rem]">
                          <MarkerHighlight color="var(--theme-highlight-bg)">
                            &ldquo;
                            {localizedCredential?.title ??
                              currentCredential.title}
                            &rdquo;
                          </MarkerHighlight>
                        </h3>

                        <p className="mt-4 text-sm leading-relaxed text-[var(--theme-surface-muted)] sm:text-base">
                          {localizedCredential?.description ??
                            currentCredential.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t-2 border-dashed border-[var(--theme-divider)] pt-4">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <span className="font-display text-xl uppercase tracking-wide text-[var(--theme-surface-text)]">
                              {currentCredential.issuer}
                            </span>
                            {currentCredential.dossier ? (
                              <div className="flex flex-wrap items-center gap-2.5">
                                <motion.button
                                  type="button"
                                  onClick={() =>
                                    setActiveDossier(currentCredential)
                                  }
                                  whileHover={SPRING_BUTTON_HOVER}
                                  whileTap={SPRING_BUTTON_TAP}
                                  transition={SPRING_BUTTON_TRANSITION}
                                  className="brutal-btn inline-flex items-center gap-1.5 border-2 border-black bg-[#FCA311] px-3 py-1 font-display text-xs uppercase tracking-wider text-black brutal-shadow-sm"
                                >
                                  <FileSearch className="h-3.5 w-3.5" />
                                  <span>{t.credentials.patentArchitecture}</span>
                                </motion.button>
                                <motion.a
                                  href={
                                    currentCredential.dossier.verifyPortalUrl
                                  }
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={SPRING_LINK_HOVER}
                                  whileTap={SPRING_LINK_TAP}
                                  transition={SPRING_LINK_TRANSITION}
                                  className="inline-flex items-center gap-1 font-hand text-xl font-bold text-[var(--theme-surface-accent)] underline decoration-[#FCA311] decoration-2 underline-offset-4 hover:text-[var(--theme-surface-text)]"
                                >
                                  <span>{t.credentials.ipIndiaSearch}</span>
                                  <ArrowUpRight className="h-4 w-4" />
                                </motion.a>
                              </div>
                            ) : (
                              currentCredential.url && (
                                <motion.a
                                  href={currentCredential.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  whileHover={SPRING_LINK_HOVER}
                                  whileTap={SPRING_LINK_TAP}
                                  transition={SPRING_LINK_TRANSITION}
                                  className="inline-flex items-center gap-1 font-hand text-xl font-bold text-[var(--theme-surface-accent)] underline decoration-[#FCA311] decoration-2 underline-offset-4 hover:text-[var(--theme-surface-text)]"
                                >
                                  <span>{t.credentials.verifyCredential}</span>
                                  <ArrowUpRight className="h-4 w-4" />
                                </motion.a>
                              )
                            )}
                          </div>

                          <span
                            aria-live="polite"
                            dir="ltr"
                            className="font-hand text-2xl font-bold text-[var(--theme-surface-subtle)] tabular-nums"
                          >
                            {safeIndex + 1} / {filteredDeck.length}
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Next Control (Desktop) */}
            <div className="hidden justify-center lg:col-span-2 lg:flex">
              <motion.button
                type="button"
                onClick={handleNextCard}
                disabled={filteredDeck.length <= 1}
                aria-label={`${t.credentials.nextTop} ${t.credentials.nextBottom}`}
                whileHover={
                  filteredDeck.length > 1
                    ? { x: 4, y: -1, scale: 1.04 }
                    : undefined
                }
                whileTap={
                  filteredDeck.length > 1 ? { x: -1, scale: 0.96 } : undefined
                }
                transition={SPRING_BUTTON_TRANSITION}
                className="group flex flex-col items-center gap-2 text-center font-display text-base uppercase leading-tight tracking-wider text-[var(--theme-band-amber-text)] disabled:opacity-40"
              >
                <span>
                  {t.credentials.nextTop}
                  <br />
                  {t.credentials.nextBottom}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] brutal-shadow-sm transition-colors group-hover:bg-[var(--theme-band-amber-eyebrow)] group-hover:text-[var(--theme-surface-elevated)]">
                  <ArrowRight
                    className={`h-5 w-5 ${isRtl ? 'rotate-180' : ''}`}
                  />
                </span>
              </motion.button>
            </div>
          </div>

          {/* Mobile prev/next buttons + Kiki's signature Pause/Resume toggle */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-3 lg:hidden">
              <motion.button
                type="button"
                onClick={handlePrevCard}
                disabled={filteredDeck.length <= 1}
                whileHover={
                  filteredDeck.length > 1 ? SPRING_BUTTON_HOVER : undefined
                }
                whileTap={
                  filteredDeck.length > 1 ? SPRING_BUTTON_TAP : undefined
                }
                transition={SPRING_BUTTON_TRANSITION}
                className="brutal-btn inline-flex items-center gap-1.5 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-4 py-2 font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm disabled:opacity-40"
              >
                <ArrowLeft className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
                <span>{t.credentials.prevShort}</span>
              </motion.button>
              <motion.button
                type="button"
                onClick={handleNextCard}
                disabled={filteredDeck.length <= 1}
                whileHover={
                  filteredDeck.length > 1 ? SPRING_BUTTON_HOVER : undefined
                }
                whileTap={
                  filteredDeck.length > 1 ? SPRING_BUTTON_TAP : undefined
                }
                transition={SPRING_BUTTON_TRANSITION}
                className="brutal-btn inline-flex items-center gap-1.5 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-4 py-2 font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm disabled:opacity-40"
              >
                <span>{t.credentials.nextShort}</span>
                <ArrowRight
                  className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`}
                />
              </motion.button>
            </div>

            <motion.button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              whileHover={SPRING_LINK_HOVER}
              whileTap={SPRING_LINK_TAP}
              transition={SPRING_LINK_TRANSITION}
              className="inline-flex items-center gap-1.5 font-hand text-xl font-bold uppercase tracking-wider text-[var(--theme-band-amber-text)] underline decoration-[var(--theme-band-amber-text)] decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
            >
              {isPaused ? (
                <>
                  <Play className="h-4 w-4" />
                  <span>{t.credentials.resumeDeck}</span>
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" />
                  <span>{t.credentials.pauseDeck}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Bottom torn-paper transition into Contact backdrop */}
        <TornPaperEdge fill="var(--theme-band-paper-bg)" position="bottom" />
      </section>

      {/* Patent Architecture & Verification Modal */}
      <AnimatePresence>
        {activeDossier?.dossier && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="patent-dossier-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveDossier(null)}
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
              <div className="border-b-[3px] border-[var(--theme-border)] bg-[#14213D] p-6 text-white sm:p-8">
                <motion.button
                  type="button"
                  onClick={() => setActiveDossier(null)}
                  aria-label={t.credentials.dossier.closeDossier}
                  whileHover={SPRING_ICON_HOVER}
                  whileTap={SPRING_ICON_TAP}
                  transition={SPRING_BUTTON_TRANSITION}
                  className="brutal-btn absolute end-4 top-4 inline-flex h-10 w-10 items-center justify-center border-2 border-black bg-[#FCA311] text-black brutal-shadow-sm"
                >
                  <X className="h-5 w-5 stroke-[2.5]" />
                </motion.button>

                <span className="inline-block border-2 border-black bg-[#FCA311] px-2.5 py-0.5 font-display text-xs uppercase tracking-wider text-black">
                  {localizedDossier?.category ?? activeDossier.category}
                </span>

                <h3
                  id="patent-dossier-title"
                  className="mt-3 pe-10 font-display text-3xl uppercase leading-[1.02] text-white sm:text-4xl"
                >
                  {localizedDossier?.title ?? activeDossier.title}
                </h3>

                <p className="mt-2 font-hand text-2xl font-bold text-[#FCA311]">
                  {activeDossier.dossier.framework}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-alt)] px-4 py-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--theme-surface-accent)]">
                      {t.credentials.dossier.filingAuthority}
                    </p>
                    <p className="text-sm font-semibold text-[var(--theme-surface-text)]">
                      {activeDossier.dossier.filingAuthority}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() =>
                      handleCopyRecordNumber(
                        activeDossier.dossier!.recordNumber
                      )
                    }
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-3.5 py-2 font-display text-xs uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm"
                  >
                    {copiedPatentNo ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--theme-surface-accent)]" />
                        <span>
                          {t.credentials.dossier.copied}{' '}
                          {activeDossier.dossier.recordNumber}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[var(--theme-surface-accent)]" />
                        <span>
                          {t.credentials.dossier.copyAppNo}{' '}
                          {activeDossier.dossier.recordNumber}
                        </span>
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="mt-6">
                  <h4 className="font-display text-lg uppercase tracking-wider text-[var(--theme-surface-accent)]">
                    {t.credentials.dossier.technicalAbstract}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                    {activeDossier.dossier.abstract}
                  </p>
                </div>

                <div className="mt-6">
                  <h4 className="font-display text-lg uppercase tracking-wider text-[var(--theme-surface-text)]">
                    {t.credentials.dossier.hybridArchitecture}
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    {activeDossier.dossier.architectureStages.map((stage) => (
                      <div
                        key={stage.step}
                        className="border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 brutal-shadow-sm"
                      >
                        <span className="inline-block border border-black bg-[#FCA311] px-2 py-0.5 font-display text-xs uppercase tracking-wider text-black">
                          {t.credentials.dossier.step} {stage.step}
                        </span>
                        <h5 className="mt-2 font-display text-base uppercase leading-tight text-[var(--theme-surface-text)]">
                          {stage.title}
                        </h5>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--theme-surface-muted)]">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[var(--theme-divider)] pt-5">
                  <p className="text-xs font-medium text-[var(--theme-surface-subtle)]">
                    {t.credentials.dossier.verifyHintPrefix}{' '}
                    <strong className="font-bold text-[var(--theme-surface-text)]">
                      {activeDossier.dossier.recordNumber}
                    </strong>{' '}
                    {t.credentials.dossier.verifyHintSuffix}
                  </p>

                  <motion.a
                    href={activeDossier.dossier.verifyPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] bg-[#14213D] px-5 py-2.5 font-display text-sm uppercase tracking-wider text-[#FCA311] brutal-shadow-sm"
                  >
                    <span>{t.credentials.dossier.verifyPortalLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
