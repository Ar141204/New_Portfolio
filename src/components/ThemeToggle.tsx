import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
} from '../utils/motionPresets';

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={label}
      title={label}
      data-testid="theme-toggle-button"
      whileHover={SPRING_BUTTON_HOVER}
      whileTap={SPRING_BUTTON_TAP}
      transition={SPRING_BUTTON_TRANSITION}
      className={`brutal-btn inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[var(--theme-border)] brutal-shadow-sm transition-colors ${
        isDark
          ? 'bg-[#14213D] text-[#FCA311] hover:bg-[#FCA311] hover:text-black'
          : 'bg-[var(--theme-surface)] text-[var(--theme-surface-text)] hover:bg-[#FCA311] hover:text-black'
      }`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 stroke-[2.3]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 stroke-[2.3]" aria-hidden="true" />
      )}
    </motion.button>
  );
}
