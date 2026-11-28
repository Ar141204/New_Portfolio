import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface TornPaperEdgeProps {
  fill: string;
  position: 'top' | 'bottom';
  className?: string;
}

/**
 * Organic torn-paper SVG seam bridging contrasting color bands (black, navy, white, amber)
 * without subpixel seams.
 */
export function TornPaperEdge({
  fill,
  position,
  className = '',
}: TornPaperEdgeProps) {
  const isTop = position === 'top';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none left-0 right-0 z-10 w-full overflow-hidden leading-none ${
        isTop ? '-mt-px' : '-mb-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 32"
        preserveAspectRatio="none"
        className={`block h-[18px] w-full sm:h-[26px] ${
          isTop ? 'rotate-180' : ''
        }`}
      >
        <path
          fill={fill}
          d="M0,32 L0,14 C34,11 58,21 96,17 C134,13 158,6 198,11 C242,16 266,22 308,16 C356,9 382,5 426,12 C464,18 494,21 540,14 C584,8 614,15 654,19 C698,23 732,10 778,12 C822,14 854,22 898,16 C944,10 972,7 1018,13 C1062,19 1094,21 1140,15 C1184,9 1216,13 1258,18 C1304,23 1338,10 1384,12 C1408,13 1426,17 1440,15 L1440,32 Z"
        />
      </svg>
    </div>
  );
}

interface ScribbleUnderlineProps {
  color?: string;
  className?: string;
}

/**
 * Animated hand-drawn zine scribble brush stroke (inspired by kikibhaur.co hero accent).
 */
export function ScribbleUnderline({
  color = '#FCA311',
  className = 'w-56 sm:w-72',
}: ScribbleUnderlineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 28"
      fill="none"
      className={`block overflow-visible ${className}`}
    >
      <motion.path
        d="M4 20 C36 8, 52 7, 74 16 C92 23, 108 7, 134 15 C158 22, 180 6, 206 14 C228 21, 248 11, 276 14"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

interface WavyUnderlineProps {
  color?: string;
  className?: string;
}

export function WavyUnderline({
  color = '#FCA311',
  className = 'w-full',
}: WavyUnderlineProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 12"
      fill="none"
      preserveAspectRatio="none"
      className={`block h-[8px] ${className}`}
    >
      <path
        d="M2 7 Q 10 1, 18 7 T 34 7 T 50 7 T 66 7 T 82 7 T 98 7 T 114 7 T 130 7 T 146 7 T 162 7 T 178 7"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

interface MarkerHighlightProps {
  children: ReactNode;
  color?: string;
  className?: string;
}

/**
 * Animated highlighter swipe behind key phrases (matching Kiki's handwritten note cards).
 */
export function MarkerHighlight({
  children,
  color = '#FCA311',
  className = '',
}: MarkerHighlightProps) {
  return (
    <span className={`relative isolate inline-block px-1.5 ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: color, transformOrigin: 'left center' }}
        className="absolute inset-x-0 bottom-0.5 top-2 z-0 -rotate-[0.6deg]"
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

interface TapeStripProps {
  className?: string;
  color?: string;
}

export function TapeStrip({
  className = '',
  color = '#000000',
}: TapeStripProps) {
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: color }}
      className={`pointer-events-none block h-5 w-24 opacity-95 shadow-sm ${className}`}
    />
  );
}

export function CurvedHandArrow({
  className = 'h-12 w-12',
  color = '#000000',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 56"
      fill="none"
      className={className}
    >
      <path
        d="M8 10 C28 8, 46 18, 48 44"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M39 36 L48 46 L56 35"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
