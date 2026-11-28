import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import {
  SPRING_LINK_HOVER,
  SPRING_LINK_TAP,
  SPRING_LINK_TRANSITION,
  SPRING_NAV_HOVER,
  SPRING_NAV_TAP,
} from '../utils/motionPresets';
import { TornPaperEdge } from './TactileMotifs';
import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  const { t } = useLanguage();

  const footerNavLinks = [
    { href: '#projects', label: t.nav.links.projects },
    { href: '#about', label: t.nav.links.about },
    { href: '#experience', label: t.nav.links.experience },
    { href: '#skills', label: t.nav.links.skills },
    { href: '#credentials', label: t.nav.links.credentials },
  ];

  return (
    <footer className="relative overflow-x-clip bg-ink-paper text-white">
      <TornPaperEdge fill="#FFFFFF" position="top" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <ScrollReveal testId="reveal-footer-main">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border-2 border-white bg-[#FCA311] font-display text-lg text-black">
                AR
              </span>
              <span className="font-hand text-3xl font-bold tracking-wide text-white">
                {PROFILE.name.toUpperCase()}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#E5E5E5]">
              {t.hero.role} • {t.footer.focus} • {t.hero.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <motion.a
              href={`mailto:${PROFILE.email}`}
              aria-label={`${t.footer.email} ${PROFILE.name}`}
              whileHover={SPRING_NAV_HOVER}
              whileTap={SPRING_NAV_TAP}
              transition={SPRING_LINK_TRANSITION}
              className="inline-flex items-center gap-2 font-hand text-xl font-bold text-[#E5E5E5] transition-colors hover:text-[#FCA311]"
            >
              <Mail className="h-4 w-4" />
              <span>{t.footer.email}</span>
            </motion.a>
            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={SPRING_NAV_HOVER}
              whileTap={SPRING_NAV_TAP}
              transition={SPRING_LINK_TRANSITION}
              className="inline-flex items-center gap-2 font-hand text-xl font-bold text-[#E5E5E5] transition-colors hover:text-[#FCA311]"
            >
              <Github className="h-4 w-4" />
              <span>{t.footer.github}</span>
            </motion.a>
            <motion.a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={SPRING_NAV_HOVER}
              whileTap={SPRING_NAV_TAP}
              transition={SPRING_LINK_TRANSITION}
              className="inline-flex items-center gap-2 font-hand text-xl font-bold text-[#E5E5E5] transition-colors hover:text-[#FCA311]"
            >
              <Linkedin className="h-4 w-4" />
              <span>{t.footer.linkedin}</span>
            </motion.a>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal delayMs={90} testId="reveal-footer-bottom">
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#E5E5E5]/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}.{' '}
            {t.footer.copyrightSuffix}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            {footerNavLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                whileHover={SPRING_LINK_HOVER}
                whileTap={SPRING_LINK_TAP}
                transition={SPRING_LINK_TRANSITION}
                className="inline-block transition-colors hover:text-[#FCA311]"
              >
                {link.label}
              </motion.a>
            ))}
          </nav>
        </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
