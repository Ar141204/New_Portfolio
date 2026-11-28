import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { resolveActiveSection } from '../utils/portfolioLogic';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_TRANSITION,
  SPRING_NAV_HOVER,
  SPRING_NAV_TAP,
  SPRING_ROW_HOVER,
  SPRING_ROW_TAP,
  SPRING_SUBTLE_HOVER,
  SPRING_SUBTLE_TAP,
} from '../utils/motionPresets';
import { LanguageToggle } from './LanguageToggle';
import { SoundToggle } from './SoundToggle';
import { ThemeToggle } from './ThemeToggle';

const TRACKED_SECTION_IDS = [
  'projects',
  'about',
  'experience',
  'skills',
  'credentials',
  'contact',
];

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [verbIndex, setVerbIndex] = useState(0);

  const navLinks = [
    { href: '#projects', label: t.nav.links.projects },
    { href: '#about', label: t.nav.links.about },
    { href: '#experience', label: t.nav.links.experience },
    { href: '#skills', label: t.nav.links.skills },
    { href: '#credentials', label: t.nav.links.credentials },
  ];

  const ctaVerbs = t.nav.ctaVerbs;

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);

      const positions = TRACKED_SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return {
          id,
          top: el.getBoundingClientRect().top + window.scrollY,
        };
      }).filter((item): item is { id: string; top: number } => item !== null);

      const nextActive = resolveActiveSection(
        positions,
        window.scrollY,
        window.innerHeight,
        document.documentElement.scrollHeight
      );
      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVerbIndex((prev) => (prev + 1) % 3);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isContactActive = activeSection === '#contact';
  const activeVerb = ctaVerbs[verbIndex % ctaVerbs.length];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="bg-[var(--theme-nav-bg)] transition-colors duration-200">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          {/* Zone 1: Brand mark */}
          <motion.a
            href="#top"
            onClick={() => setActiveSection('')}
            whileHover={SPRING_SUBTLE_HOVER}
            whileTap={SPRING_SUBTLE_TAP}
            transition={SPRING_LINK_TRANSITION}
            className="group flex max-md:min-w-0 max-md:shrink md:shrink-0 items-center gap-2 text-[var(--theme-nav-text)] focus-visible:outline-none sm:gap-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[var(--theme-border)] bg-[#FCA311] font-display text-lg tracking-wider text-black brutal-shadow-sm transition-transform duration-150 group-hover:-rotate-3">
              AR
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-hand text-xl font-bold tracking-wide text-[var(--theme-nav-text)] sm:text-2xl">
                {PROFILE.shortName.toUpperCase()}
              </span>
              <span className="truncate text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--theme-nav-accent-text)] sm:text-[10px] sm:tracking-[0.18em]">
                {t.nav.subtitle}
              </span>
            </span>
          </motion.a>

          {/* Zone 2: Single-line handwritten navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 lg:gap-6 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveSection(link.href)}
                  whileHover={SPRING_NAV_HOVER}
                  whileTap={SPRING_NAV_TAP}
                  transition={SPRING_LINK_TRANSITION}
                  className={`relative inline-block whitespace-nowrap font-hand text-[1.2rem] font-bold tracking-wider transition-colors lg:text-[1.32rem] ${
                    isActive
                      ? 'text-[var(--theme-nav-text)]'
                      : 'text-[var(--theme-nav-muted)] hover:text-[var(--theme-nav-text)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-marker-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-[4px] -rotate-1 bg-[#FCA311]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Toggle + Sound Toggle + Language Switcher + Hard-shadow word-swap CTA + Mobile toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <ThemeToggle />
            <SoundToggle />
            <LanguageToggle />

            <motion.a
              href="#contact"
              aria-current={isContactActive ? 'page' : undefined}
              onClick={() => setActiveSection('#contact')}
              whileHover={SPRING_BUTTON_HOVER}
              whileTap={SPRING_BUTTON_TAP}
              transition={SPRING_BUTTON_TRANSITION}
              className={`brutal-btn hidden items-center gap-1.5 whitespace-nowrap border-2 border-[var(--theme-border)] px-3.5 py-2 font-display text-sm uppercase tracking-wider brutal-shadow-sm transition-colors xl:inline-flex ${
                isContactActive
                  ? 'bg-[#14213D] text-white'
                  : 'bg-[#FCA311] text-black'
              }`}
            >
              <span>{t.nav.ctaPrefix}</span>
              <span
                className={`relative inline-flex h-6 min-w-[66px] items-center justify-center overflow-hidden px-1 text-center leading-none ${
                  isContactActive ? 'text-[#FCA311]' : 'text-[#14213D]'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeVerb}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-block whitespace-nowrap leading-none"
                  >
                    {activeVerb}
                  </motion.span>
                </AnimatePresence>
              </span>
              {t.nav.ctaSuffix && <span>{t.nav.ctaSuffix}</span>}
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              whileHover={SPRING_BUTTON_HOVER}
              whileTap={SPRING_BUTTON_TAP}
              transition={SPRING_BUTTON_TRANSITION}
              className="brutal-btn inline-flex h-10 w-10 items-center justify-center border-2 border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-surface-text)] brutal-shadow-sm transition-colors hover:bg-[#FCA311] hover:text-black md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Signature Kiki torn-paper bottom edge overhanging the hero & sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mt-px w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 16"
          preserveAspectRatio="none"
          className="block h-[10px] w-full sm:h-[13px]"
        >
          <path
            fill="var(--theme-nav-bg)"
            d="M0,0 L1440,0 L1440,8 C1390,14 1345,5 1295,11 C1245,16 1195,6 1140,10 C1085,14 1030,4 975,11 C920,16 865,6 810,9 C755,13 700,5 645,11 C590,15 535,6 480,10 C425,14 370,5 315,11 C260,15 205,6 150,10 C95,14 45,7 0,11 Z"
          />
        </svg>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="border-b-[3px] border-[var(--theme-border)] bg-[var(--theme-nav-bg)] px-5 pb-6 pt-3 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  whileHover={SPRING_ROW_HOVER}
                  whileTap={SPRING_ROW_TAP}
                  transition={SPRING_LINK_TRANSITION}
                  className="border-b border-dashed border-[var(--theme-divider)] py-2.5 font-hand text-2xl font-bold tracking-wider text-[var(--theme-nav-text)] transition-colors hover:text-[var(--theme-nav-accent-text)]"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                whileHover={SPRING_BUTTON_HOVER}
                whileTap={SPRING_BUTTON_TAP}
                transition={SPRING_BUTTON_TRANSITION}
                className="brutal-btn mt-4 inline-flex items-center justify-center border-2 border-[var(--theme-border)] bg-[#FCA311] px-4 py-3 font-display text-base uppercase tracking-wider text-black brutal-shadow-sm"
              >
                {t.nav.mobileCta}
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
