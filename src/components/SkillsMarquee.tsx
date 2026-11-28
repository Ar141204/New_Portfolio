import { useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import type { SkillGroup } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import {
  buildSkillMarqueeRows,
  getAllSkillCompetencies,
  type SkillMarqueeItem,
} from '../utils/portfolioLogic';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_HOVER,
  SPRING_LINK_TAP,
  SPRING_LINK_TRANSITION,
} from '../utils/motionPresets';

interface SkillsMarqueeProps {
  groups: readonly SkillGroup[];
  highlightedSkill?: string | null;
  onSelectSkill?: (item: SkillMarqueeItem) => void;
}

interface MarqueeTrackProps {
  items: readonly SkillMarqueeItem[];
  direction: 'left' | 'right';
  surface: 'obsidian' | 'amber';
  testId: string;
  highlightedSkill?: string | null;
  onSelectSkill?: (item: SkillMarqueeItem) => void;
}

function MarqueeTrack({
  items,
  direction,
  surface,
  testId,
  highlightedSkill,
  onSelectSkill,
}: MarqueeTrackProps) {
  const isObsidian = surface === 'obsidian';
  const animationClass =
    direction === 'left'
      ? 'animate-marquee-fast'
      : 'animate-marquee-fast-reverse';

  const renderHalf = (isDuplicate: boolean) => (
    <ul
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item) => {
        const isHighlighted = highlightedSkill === item.label;
        return (
          <li
            key={`${isDuplicate ? 'dup' : 'orig'}-${item.label}`}
            className="flex shrink-0 items-center"
          >
            <motion.button
              type="button"
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={() => onSelectSkill?.(item)}
              aria-label={
                isDuplicate
                  ? undefined
                  : `Filter toolkit to ${item.groupId} and highlight ${item.label}`
              }
              whileHover={SPRING_LINK_HOVER}
              whileTap={SPRING_LINK_TAP}
              transition={{ ...SPRING_LINK_TRANSITION, stiffness: 210, mass: 0.9 }}
              className={`whitespace-nowrap font-display text-xl uppercase tracking-[0.06em] transition-colors duration-300 sm:text-2xl ${
                isObsidian
                  ? isHighlighted
                    ? 'text-[#FCA311] underline decoration-[#FCA311] decoration-2 underline-offset-4'
                    : 'text-white hover:text-[#FCA311] hover:underline hover:decoration-[#FCA311] hover:decoration-2 hover:underline-offset-4'
                  : isHighlighted
                    ? 'text-[#14213D] underline decoration-[#14213D] decoration-2 underline-offset-4'
                    : 'text-black hover:text-[#14213D] hover:underline hover:decoration-[#14213D] hover:decoration-2 hover:underline-offset-4'
              }`}
            >
              {item.label}
            </motion.button>
            <span
              aria-hidden="true"
              className={`mx-5 select-none font-hand text-2xl font-bold leading-none sm:mx-6 ${
                isObsidian ? 'text-[#FCA311]' : 'text-[#14213D]'
              }`}
            >
              ✦
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      className={`overflow-hidden py-3.5 sm:py-4 ${
        isObsidian
          ? 'bg-black text-white'
          : 'border-t-[2.5px] border-black bg-[#FCA311] text-black'
      }`}
    >
      <div
        data-testid={testId}
        className={`${animationClass} flex w-max items-center`}
      >
        {renderHalf(false)}
        {renderHalf(true)}
      </div>
    </div>
  );
}

export function SkillsMarquee({
  groups,
  highlightedSkill,
  onSelectSkill,
}: SkillsMarqueeProps) {
  const { t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);

  const totalCount = useMemo(
    () => getAllSkillCompetencies(groups).length,
    [groups]
  );
  const { primaryRow, secondaryRow } = useMemo(
    () => buildSkillMarqueeRows(groups),
    [groups]
  );

  const isPaused = isHovered || isManuallyPaused;

  if (totalCount === 0) {
    return null;
  }

  return (
    <div className="mt-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 pb-3 sm:px-6 lg:px-8">
        <p className="flex flex-wrap items-center gap-x-2 font-hand text-xl font-bold tracking-wide text-[#E5E5E5] sm:text-2xl">
          <span>
            <span className="text-[#FCA311] tabular-nums">{totalCount}</span>{' '}
            {t.skills.marqueeCountLabel}
          </span>
          <span aria-hidden="true" className="text-[#FCA311]">
            ·
          </span>
          <span className={isPaused ? 'text-[#FCA311]' : 'text-[#E5E5E5]'}>
            {isPaused ? t.skills.marqueePausedHint : t.skills.marqueeHint}
          </span>
        </p>

        <motion.button
          type="button"
          onClick={() => setIsManuallyPaused((prev) => !prev)}
          aria-pressed={isManuallyPaused}
          aria-label={isManuallyPaused ? t.skills.resume : t.skills.pause}
          whileHover={SPRING_BUTTON_HOVER}
          whileTap={SPRING_BUTTON_TAP}
          transition={SPRING_BUTTON_TRANSITION}
          className="brutal-btn inline-flex items-center gap-1.5 border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] px-3 py-1 font-display text-xs uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm hover:bg-[#FCA311] hover:text-black"
        >
          {isManuallyPaused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.skills.resume}</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.skills.pause}</span>
            </>
          )}
        </motion.button>
      </div>

      <div
        dir="ltr"
        role="region"
        aria-label={t.skills.marqueeCountLabel}
        data-testid="skills-marquee"
        data-paused={isPaused ? 'true' : 'false'}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="skills-marquee border-y-[3px] border-[var(--theme-border)] bg-black"
      >
        <MarqueeTrack
          items={primaryRow}
          direction="left"
          surface="obsidian"
          testId="skills-marquee-row-primary"
          highlightedSkill={highlightedSkill}
          onSelectSkill={onSelectSkill}
        />
        {secondaryRow.length > 0 && (
          <MarqueeTrack
            items={secondaryRow}
            direction="right"
            surface="amber"
            testId="skills-marquee-row-secondary"
            highlightedSkill={highlightedSkill}
            onSelectSkill={onSelectSkill}
          />
        )}
      </div>
    </div>
  );
}
