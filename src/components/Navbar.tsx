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
      <div className="bg-white">
        <div className="flex h-[74px] w-full items-center justify-between gap-2 px-3 sm:px-5 lg:gap-2 lg:px-4 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:items-center xl:gap-4 xl:px-8">
          {/* Zone 1: Brand mark pinned to left corner */}
          <motion.a
            href="#top"
            onClick={() => setActiveSection('')}
            whileHover={SPRING_SUBTLE_HOVER}
            whileTap={SPRING_SUBTLE_TAP}
            transition={SPRING_LINK_TRANSITION}
            className="group flex min-w-0 shrink items-center gap-2 justify-self-start text-black focus-visible:outline-none sm:gap-2.5 lg:shrink-0 xl:gap-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-[#FCA311] font-display text-lg tracking-wider text-black brutal-shadow-sm transition-transform duration-150 group-hover:-rotate-3">
              AR
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-hand text-xl font-bold tracking-wide text-black xl:text-2xl">
                {PROFILE.shortName.toUpperCase()}
              </span>
              <span className="truncate text-[9px] font-bold uppercase tracking-[0.12em] text-[#14213D] xl:text-[10px] xl:tracking-[0.18em]">
                {t.nav.subtitle}
              </span>
            </span>
          </motion.a>

          {/* Zone 2: Single-line handwritten navigation links centered in the bar */}
          <nav
            aria-label="Primary"
            className="hidden items-center justify-center justify-self-center gap-2.5 lg:flex xl:gap-6"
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
                  className={`relative inline-block whitespace-nowrap font-hand text-[1.05rem] font-bold tracking-wider transition-colors xl:text-[1.32rem] ${
                    isActive
                      ? 'text-black'
                      : 'text-black/75 hover:text-black'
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

          {/* Zone 3: Sound Toggle + Language Switcher + CTA + Mobile toggle pinned to right corner */}
          <div className="flex shrink-0 items-center justify-end justify-self-end gap-1.5 sm:gap-2">
            <SoundToggle />
            <LanguageToggle />

            <motion.a
              href="#contact"
              aria-current={isContactActive ? 'page' : undefined}
              onClick={() => setActiveSection('#contact')}
              whileHover={SPRING_BUTTON_HOVER}
              whileTap={SPRING_BUTTON_TAP}
              transition={SPRING_BUTTON_TRANSITION}
              className={`brutal-btn hidden items-center gap-1 whitespace-nowrap border-2 border-black px-2.5 py-1.5 font-display text-xs uppercase tracking-wider brutal-shadow-sm transition-colors lg:inline-flex xl:gap-1.5 xl:px-3.5 xl:py-2 xl:text-sm ${
                isContactActive
                  ? 'bg-[#14213D] text-white'
                  : 'bg-[#FCA311] text-black'
              }`}
            >
              <span>{t.nav.ctaPrefix}</span>
              <span
                className={`relative inline-flex h-5 min-w-[52px] items-center justify-center overflow-hidden px-0.5 text-center leading-none xl:h-6 xl:min-w-[66px] xl:px-1 ${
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
              className="brutal-btn inline-flex h-10 w-10 items-center justify-center border-2 border-black bg-white text-black brutal-shadow-sm transition-colors hover:bg-[#FCA311] hover:text-black lg:hidden"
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
            fill="#FFFFFF"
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
            className="border-b-[3px] border-black bg-white px-5 pb-6 pt-3 shadow-lg lg:hidden"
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
                  className="border-b border-dashed border-[#E5E5E5] py-2.5 font-hand text-2xl font-bold tracking-wider text-black transition-colors hover:text-[#14213D]"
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
                className="brutal-btn mt-4 inline-flex items-center justify-center border-2 border-black bg-[#FCA311] px-4 py-3 font-display text-base uppercase tracking-wider text-black brutal-shadow-sm"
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
