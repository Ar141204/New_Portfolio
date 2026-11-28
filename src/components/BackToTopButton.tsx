import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  computeScrollProgress,
  shouldShowBackToTop,
} from '../utils/portfolioLogic';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
} from '../utils/motionPresets';

export function BackToTopButton() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      const heroEl = document.getElementById('top');
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : null;

      const nextVisible = shouldShowBackToTop(
        heroBottom,
        scrollY,
        viewportHeight
      );
      setVisible((prev) => (prev === nextVisible ? prev : nextVisible));

      const progress = computeScrollProgress(scrollY, viewportHeight, docHeight);
      const nextPercent = Math.round(progress * 100);
      setScrollPercent((prev) => (prev === nextPercent ? prev : nextPercent));
    };

    const scheduleEvaluate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    evaluateScroll();
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="back-to-top-dock"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-4 end-4 z-40 flex items-center gap-2 print:hidden sm:bottom-5 sm:end-5"
        >
          <span
            aria-hidden="true"
            dir="ltr"
            className="hidden border-2 border-black bg-[#14213D] px-2 py-1.5 font-hand text-base font-bold leading-none text-[#FCA311] tabular-nums brutal-shadow-sm sm:inline-flex"
          >
            {scrollPercent}%
          </span>

          <motion.button
            type="button"
            onClick={handleScrollToTop}
            aria-label={t.footer.backToTopAria}
            title={t.footer.backToTopAria}
            data-testid="back-to-top-button"
            whileHover={SPRING_BUTTON_HOVER}
            whileTap={SPRING_BUTTON_TAP}
            transition={SPRING_BUTTON_TRANSITION}
            className="brutal-btn group inline-flex h-11 w-11 items-center justify-center gap-1.5 border-2 border-[#FCA311] bg-black font-display text-xs uppercase tracking-wider text-[#FCA311] brutal-shadow-sm hover:border-black hover:bg-[#FCA311] hover:text-black sm:h-10 sm:w-auto sm:px-3.5"
          >
            <ArrowUp
              aria-hidden="true"
              className="h-4 w-4 stroke-[2.6] transition-transform duration-150 group-hover:-translate-y-0.5"
            />
            <span className="hidden sm:inline">{t.footer.top}</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
