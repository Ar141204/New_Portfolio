import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import {
  classifyCursorTarget,
  inspectDomTarget,
  shouldEnableCustomCursor,
  type CursorVariant,
} from '../utils/cursorLogic';

const FOLLOWER_STYLES: Record<
  CursorVariant,
  {
    width: number;
    height: number;
    rotate: number;
    borderColor: string;
    backgroundColor: string;
    shadow: string;
    badgeLabel: string | null;
  }
> = {
  default: {
    width: 18,
    height: 18,
    rotate: 45,
    borderColor: '#FCA311',
    backgroundColor: 'rgba(20, 33, 61, 0.14)',
    shadow: '3px 3px 0px #000000',
    badgeLabel: null,
  },
  link: {
    width: 44,
    height: 44,
    rotate: -6,
    borderColor: '#000000',
    backgroundColor: 'rgba(252, 163, 17, 0.34)',
    shadow: '4px 4px 0px #14213D',
    badgeLabel: 'GO',
  },
  button: {
    width: 50,
    height: 50,
    rotate: 0,
    borderColor: '#000000',
    backgroundColor: 'rgba(20, 33, 61, 0.24)',
    shadow: '5px 5px 0px #FCA311',
    badgeLabel: 'CLICK',
  },
  text: {
    width: 10,
    height: 30,
    rotate: 0,
    borderColor: '#000000',
    backgroundColor: '#FCA311',
    shadow: '2px 2px 0px #000000',
    badgeLabel: null,
  },
};

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const springX = useSpring(mouseX, {
    stiffness: prefersReducedMotion ? 1400 : 380,
    damping: prefersReducedMotion ? 90 : 30,
    mass: 0.45,
  });
  const springY = useSpring(mouseY, {
    stiffness: prefersReducedMotion ? 1400 : 380,
    damping: prefersReducedMotion ? 90 : 30,
    mass: 0.45,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const fineQuery = window.matchMedia('(pointer: fine)');
    const coarseOnlyQuery = window.matchMedia('(hover: none) and (pointer: coarse)');

    const syncCapability = () => {
      setEnabled(
        shouldEnableCustomCursor(fineQuery.matches, coarseOnlyQuery.matches)
      );
    };

    syncCapability();
    fineQuery.addEventListener('change', syncCapability);
    coarseOnlyQuery.addEventListener('change', syncCapability);

    return () => {
      fineQuery.removeEventListener('change', syncCapability);
      coarseOnlyQuery.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    const updateVariantFromEvent = (target: EventTarget | null) => {
      const nextVariant = classifyCursorTarget(inspectDomTarget(target));
      setVariant((prev) => (prev === nextVariant ? prev : nextVariant));
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible((prev) => {
        if (!prev) {
          document.documentElement.classList.add('custom-cursor-active');
        }
        return true;
      });
      updateVariantFromEvent(event.target);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }
      setPressed(true);
      updateVariantFromEvent(event.target);
    };

    const handlePointerUp = () => {
      setPressed(false);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    const handleWindowBlur = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  const follower = FOLLOWER_STYLES[variant];
  const isInteractive = variant === 'button' || variant === 'link';
  const isText = variant === 'text';

  return (
    <div
      data-testid="custom-cursor"
      data-cursor-visible={visible ? 'true' : 'false'}
      data-cursor-variant={variant}
      data-cursor-pressed={pressed ? 'true' : 'false'}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Layer 1: Spring-lagging neo-brutalist frame that morphs size, color, and shadow */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <motion.div
          animate={{
            opacity: visible ? 1 : 0,
            width: follower.width,
            height: follower.height,
            rotate: pressed ? 0 : follower.rotate,
            scale: pressed ? 0.82 : 1,
            borderColor: follower.borderColor,
            backgroundColor: follower.backgroundColor,
            boxShadow: pressed ? '1px 1px 0px #000000' : follower.shadow,
          }}
          transition={{
            type: 'spring',
            stiffness: 420,
            damping: 26,
            mass: 0.4,
          }}
          className="relative flex items-center justify-center border-[2.5px]"
        >
          {follower.badgeLabel && (
            <motion.span
              key={follower.badgeLabel}
              initial={{ opacity: 0, y: 4, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.14 }}
              className={`absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap border-[2px] border-black px-1.5 py-0.5 font-display text-[10px] leading-none tracking-wider brutal-shadow-sm ${
                variant === 'button'
                  ? 'bg-[#14213D] text-[#FCA311]'
                  : 'bg-[#FCA311] text-black'
              }`}
            >
              {follower.badgeLabel}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* Layer 2: Zero-lag neo-brutalist pointer arrow (hides cleanly in text caret mode) */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible && !isText ? 1 : 0,
          scale: pressed ? 0.86 : isInteractive ? 1.15 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 will-change-transform"
      >
        <svg
          width="26"
          height="28"
          viewBox="0 0 26 28"
          fill="none"
          className="-translate-x-[3px] -translate-y-[2px] drop-shadow-[2px_2px_0px_#000000]"
        >
          <path
            d="M3 2.5L22.5 13.8L13.4 16.2L9.4 24.8L3 2.5Z"
            fill={
              variant === 'button'
                ? '#FFFFFF'
                : variant === 'link'
                  ? '#14213D'
                  : '#FCA311'
            }
            stroke={variant === 'link' ? '#FCA311' : '#000000'}
            strokeWidth="2.4"
            strokeLinejoin="miter"
          />
        </svg>
      </motion.div>
    </div>
  );
}
