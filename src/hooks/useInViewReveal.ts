import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_REVEAL_ROOT_MARGIN,
  DEFAULT_REVEAL_THRESHOLD,
  hasIntersectionTriggered,
  isRectInOrAboveViewport,
  shouldRevealImmediately,
} from '../utils/scrollRevealLogic';

export interface UseInViewRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  disabled?: boolean;
}

export function useInViewReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = DEFAULT_REVEAL_THRESHOLD,
  rootMargin = DEFAULT_REVEAL_ROOT_MARGIN,
  triggerOnce = true,
  disabled = false,
}: UseInViewRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (disabled) return true;
    if (typeof window === 'undefined') return true;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return shouldRevealImmediately({
      hasIntersectionObserver: typeof window.IntersectionObserver === 'function',
      prefersReducedMotion,
    });
  });

  useEffect(() => {
    if (disabled) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      shouldRevealImmediately({
        hasIntersectionObserver:
          typeof window.IntersectionObserver === 'function',
        prefersReducedMotion,
      })
    ) {
      setIsVisible(true);
      return;
    }

    const target = element;
    let cleanedUp = false;
    let observer: IntersectionObserver | null = null;

    const cleanupListeners = () => {
      if (cleanedUp) return;
      cleanedUp = true;
      window.removeEventListener('scroll', syncVisibilityFromRect);
      window.removeEventListener('hashchange', syncVisibilityFromRect);
      observer?.disconnect();
    };

    const revealNow = () => {
      setIsVisible(true);
      if (triggerOnce) {
        cleanupListeners();
      }
    };

    const syncVisibilityFromRect = () => {
      const rect = target.getBoundingClientRect();
      if (
        isRectInOrAboveViewport(
          rect.top,
          rect.bottom,
          window.innerHeight
        )
      ) {
        revealNow();
      }
    };

    // Immediate check on mount (handles above-the-fold and initial deep-link anchors)
    const initialRect = element.getBoundingClientRect();
    if (
      isRectInOrAboveViewport(
        initialRect.top,
        initialRect.bottom,
        window.innerHeight
      )
    ) {
      setIsVisible(true);
      if (triggerOnce) return;
    }

    observer = new window.IntersectionObserver(
      (entries) => {
        if (hasIntersectionTriggered(entries)) {
          revealNow();
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    window.addEventListener('scroll', syncVisibilityFromRect, { passive: true });
    window.addEventListener('hashchange', syncVisibilityFromRect, {
      passive: true,
    });

    return cleanupListeners;
  }, [disabled, rootMargin, threshold, triggerOnce]);

  return { ref, isVisible } as const;
}
