import { ArrowRight, ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import {
  ScribbleUnderline,
  TapeStrip,
  TornPaperEdge,
} from './TactileMotifs';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_TRANSITION,
  SPRING_SUBTLE_HOVER,
  SPRING_SUBTLE_TAP,
} from '../utils/motionPresets';

import { SECTION_SEO } from '../utils/seo';

export function HeroSection() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="top"
      itemScope
      itemType="https://schema.org/WebPageElement"
      className="relative overflow-x-clip bg-ink-paper pt-20 text-white sm:pt-22"
    >
      <meta itemProp="name" content={SECTION_SEO.top.name} />
      <meta itemProp="description" content={SECTION_SEO.top.description} />
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6 lg:px-8 lg:pb-12 lg:pt-5">
        {/* Clean unboxed editorial metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/15 pb-3"
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E5E5]">
            <span>{t.hero.degreeTag}</span>
            <span aria-hidden="true" className="text-[#FCA311]">
              ·
            </span>
            <span>{t.hero.patentTag}</span>
            <span aria-hidden="true" className="text-[#FCA311]">
              ·
            </span>
            <span>{t.hero.location}</span>
          </div>

          <p className="font-hand text-2xl font-bold leading-none tracking-wide text-[#FCA311]">
            {t.hero.availability}
          </p>
        </motion.div>

        {/* Tight 2-column editorial poster split */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial manifesto column */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.6rem] uppercase leading-[0.98] tracking-[0.015em] text-white sm:text-[3.6rem] lg:text-[4.25rem]"
            >
              {t.hero.headlineStart}{' '}
              <span className="text-[#FCA311]">{t.hero.headlineAccent}</span>{' '}
              {t.hero.headlineEnd}
            </motion.h1>

            <div className="mt-1.5 sm:ps-14">
              <ScribbleUnderline color="#FCA311" className="w-44 sm:w-52" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08 }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#E5E5E5] sm:text-lg"
            >
              {t.hero.intro}
            </motion.p>

            {/* Concise handwritten proof checklist */}
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.14 }}
              className="mt-4 space-y-1.5"
            >
              {t.hero.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 font-hand text-[1.2rem] font-semibold leading-snug text-[#FCA311] sm:text-[1.35rem]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 stroke-[3] text-[#FCA311] sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            {/* Primary tactile CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.2 }}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={SPRING_BUTTON_HOVER}
                whileTap={SPRING_BUTTON_TAP}
                transition={SPRING_BUTTON_TRANSITION}
                className="brutal-btn inline-flex items-center gap-2.5 border-2 border-black bg-[#FCA311] px-6 py-3 font-display text-lg uppercase tracking-wider text-black shadow-[5px_5px_0_#FFFFFF]"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight
                  className={`h-5 w-5 stroke-[2.5] ${isRtl ? 'rotate-180' : ''}`}
                />
              </motion.a>

              <motion.a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={SPRING_BUTTON_HOVER}
                whileTap={SPRING_BUTTON_TAP}
                transition={SPRING_BUTTON_TRANSITION}
                className="inline-flex items-center gap-2 border-2 border-white/80 bg-[#14213D] px-5 py-3 font-display text-lg uppercase tracking-wider text-white transition-colors hover:border-[#FCA311] hover:bg-black hover:text-[#FCA311]"
              >
                <span>{t.hero.resumeCta}</span>
                <ExternalLink className="h-4 w-4" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right portrait column — Clean architectural neo-brutalist zine plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[310px] pe-3 pb-3 lg:col-span-5 lg:ms-auto lg:me-0 lg:max-w-[356px]"
          >
            {/* Structured Prussian Navy & Amber offset backing slab */}
            <div
              aria-hidden="true"
              className="absolute inset-0 start-3 top-3 border-2 border-[#FCA311] bg-[#14213D]"
            />

            {/* Main architectural portrait frame */}
            <div className="group relative border-[3px] border-white bg-[#14213D]">
              <TapeStrip
                color="#FCA311"
                className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 -rotate-2 border border-black"
              />

              <div
                onContextMenu={(e) => e.preventDefault()}
                className="relative aspect-[3/3.7] w-full overflow-hidden bg-white"
              >
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Abdul Rahman M, AI Engineer and Full-Stack Developer"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="pointer-events-none h-full w-full select-none object-cover object-[50%_54%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Integrated high-contrast amber nameplate footer */}
              <div className="flex items-end justify-between gap-3 border-t-[3px] border-black bg-[#FCA311] px-4 py-2.5 text-black">
                <div>
                  <p className="font-display text-2xl uppercase leading-none tracking-wide text-black">
                    {PROFILE.name}
                  </p>
                  <p className="mt-0.5 font-hand text-xl font-bold leading-tight text-[#14213D]">
                    {t.hero.role}
                  </p>
                </div>
                <span className="shrink-0 font-display text-xs uppercase tracking-[0.14em] text-black/80 tabular-nums">
                  CSE &apos;26
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column brutalist proof ledger strip — clickable quick-jump anchors */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          data-testid="hero-metrics-ledger"
          className="mt-8 grid grid-cols-2 border-2 border-white/20 bg-[#14213D]/65 sm:grid-cols-4"
        >
          {HERO_METRICS.map((metric, idx) => (
            <motion.a
              key={metric.href}
              href={metric.href}
              whileHover={SPRING_SUBTLE_HOVER}
              whileTap={SPRING_SUBTLE_TAP}
              transition={SPRING_LINK_TRANSITION}
              className={`group block px-4 py-3.5 transition-colors hover:bg-[#14213D] focus-visible:bg-[#14213D] sm:px-5 sm:py-4 ${
                idx >= 2 ? 'border-t border-white/15 sm:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-s border-white/15' : ''} ${
                idx > 0 ? 'sm:border-s sm:border-white/15' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p
                  dir="ltr"
                  className="font-display text-2xl tracking-wide text-[#FCA311] tabular-nums sm:text-3xl"
                >
                  {metric.value}
                </p>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-[#FCA311]/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FCA311]"
                />
              </div>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#E5E5E5] transition-colors group-hover:text-white sm:text-xs">
                {t.hero.metrics[idx]}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Organic torn-paper edge into crisp marquee ribbon */}
      <TornPaperEdge fill="var(--theme-marquee-bg)" position="bottom" />

      <div
        dir="ltr"
        className="marquee-container overflow-hidden border-b-[3px] border-[var(--theme-border)] bg-[var(--theme-marquee-bg)] py-3 text-[var(--theme-marquee-text)] transition-colors duration-200"
      >
        <div className="animate-marquee flex w-max items-center gap-8">
          {[...t.hero.marqueeItems, ...t.hero.marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-lg uppercase tracking-wider text-[var(--theme-marquee-text)] sm:text-xl">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="font-hand text-2xl font-bold text-[#FCA311]"
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
