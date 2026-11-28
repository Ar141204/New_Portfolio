import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { GitHubCalendar } from 'react-github-calendar';
import 'react-github-calendar/tooltips.css';
import { PROFILE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import {
  extractGitHubUsername,
  formatContributionTooltip,
  getAvailableContributionYears,
  type ContributionYearOption,
} from '../utils/portfolioLogic';
import { TapeStrip } from './TactileMotifs';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_HOVER,
  SPRING_LINK_TAP,
  SPRING_LINK_TRANSITION,
} from '../utils/motionPresets';

const HEATMAP_THEME = {
  light: ['#E5E5E5', '#FDE2B3', '#FDC362', '#FCA311', '#14213D'],
  dark: ['#000000', '#5C3D07', '#A66C0B', '#FCA311', '#FFFFFF'],
};

const YEAR_OPTIONS = getAvailableContributionYears(new Date().getFullYear(), 1);

export function GitHubActivityCard() {
  const { t } = useLanguage();
  const { isDark } = useTheme();
  const [selectedYear, setSelectedYear] =
    useState<ContributionYearOption>('last');
  const username = extractGitHubUsername(PROFILE.githubUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3 }}
      data-testid="github-activity-card"
      className="relative mt-10 border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 pt-7 text-[var(--theme-surface-text)] brutal-shadow sm:p-8 sm:pt-8"
    >
      <TapeStrip
        color="#FCA311"
        className="absolute -top-2.5 start-8 -rotate-2 border border-black"
      />

      {/* Card Header + Year Switcher */}
      <div className="flex flex-col gap-5 border-b-2 border-dashed border-[var(--theme-divider)] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-hand text-lg font-bold text-[var(--theme-surface-accent)]">
              {t.github.eyebrow}
            </span>
            <span aria-hidden="true" className="text-[var(--theme-surface-subtle)]">
              ·
            </span>
            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              whileHover={SPRING_LINK_HOVER}
              whileTap={SPRING_LINK_TAP}
              transition={SPRING_LINK_TRANSITION}
              className="inline-flex items-center gap-1 font-hand text-lg font-bold text-[var(--theme-surface-accent)] underline decoration-[#FCA311] decoration-2 underline-offset-4 transition-colors hover:text-[var(--theme-surface-text)]"
            >
              <Github className="h-4 w-4" />
              <span>@{username}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          </div>

          <h3 className="mt-1 font-display text-3xl uppercase leading-none text-[var(--theme-surface-text)] sm:text-4xl">
            {t.github.heading}
          </h3>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--theme-surface-muted)]">
            {t.github.subtitle}
          </p>
        </div>

        {/* Neo-brutalist Year Filter Controls */}
        <div
          role="group"
          aria-label="Filter GitHub activity by timeframe"
          className="flex flex-wrap items-center gap-2"
        >
          {YEAR_OPTIONS.map((option) => {
            const isSelected = selectedYear === option;
            const label = option === 'last' ? t.github.last12m : String(option);
            return (
              <motion.button
                key={String(option)}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedYear(option)}
                whileHover={SPRING_BUTTON_HOVER}
                whileTap={SPRING_BUTTON_TAP}
                transition={SPRING_BUTTON_TRANSITION}
                className={`brutal-btn border-2 border-[var(--theme-border)] px-3 py-1.5 font-display text-xs uppercase tracking-wider brutal-shadow-sm ${
                  isSelected
                    ? 'bg-[#FCA311] text-black'
                    : 'bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] hover:bg-[#FCA311] hover:text-black'
                }`}
              >
                {label}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Responsive Heatmap Container — react-activity-calendar scrolls SVG internally on narrow screens while keeping footer visible */}
      <div
        dir="ltr"
        className="github-heatmap-wrap mt-6 flex w-full justify-center"
      >
        <GitHubCalendar
          username={username}
          year={selectedYear}
          colorScheme={isDark ? 'dark' : 'light'}
          theme={HEATMAP_THEME}
          blockSize={15}
          blockMargin={4}
          blockRadius={0}
          fontSize={13}
          showWeekdayLabels={['mon', 'wed', 'fri']}
          labels={{
            totalCount:
              selectedYear === 'last'
                ? t.github.contributionsLast12m
                : t.github.contributionsYear,
            legend: {
              less: t.github.less,
              more: t.github.more,
            },
          }}
          tooltips={{
            activity: {
              text: (activity) => formatContributionTooltip(activity),
              withArrow: true,
            },
          }}
          errorMessage={t.github.errorMessage}
        />
      </div>
    </motion.div>
  );
}
