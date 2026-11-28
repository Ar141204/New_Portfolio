import { useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 340,
    damping: 38,
    restDelta: 0.001,
  });
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextPercent = Math.min(100, Math.max(0, Math.round(latest * 100)));
    setPercent((prev) => (prev === nextPercent ? prev : nextPercent));
  });

  return (
    <div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      data-testid="top-scroll-progress"
      className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[4px] bg-[#E5E5E5]/70"
    >
      <motion.div
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
        }}
        className="h-full w-full origin-left bg-[#FCA311]"
      />
    </div>
  );
}
