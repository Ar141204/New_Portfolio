import type { ReactNode } from 'react';
import { useInViewReveal } from '../hooks/useInViewReveal';
import {
  DEFAULT_REVEAL_ROOT_MARGIN,
  DEFAULT_REVEAL_THRESHOLD,
} from '../utils/scrollRevealLogic';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  disabled?: boolean;
  testId?: string;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  threshold = DEFAULT_REVEAL_THRESHOLD,
  rootMargin = DEFAULT_REVEAL_ROOT_MARGIN,
  triggerOnce = true,
  disabled = false,
  testId,
}: ScrollRevealProps) {
  const { ref, isVisible } = useInViewReveal<HTMLDivElement>({
    threshold,
    rootMargin,
    triggerOnce,
    disabled,
  });

  return (
    <div
      ref={ref}
      data-testid={testId}
      data-revealed={isVisible ? 'true' : 'false'}
      style={isVisible && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-[580ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-7 opacity-0 will-change-[opacity,transform]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
