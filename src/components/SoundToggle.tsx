import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { useSound } from '../context/SoundContext';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
} from '../utils/motionPresets';

export function SoundToggle() {
  const { soundEnabled, toggleSound } = useSound();
  const label = soundEnabled
    ? 'Mute interface sounds'
    : 'Enable interface sounds';

  return (
    <motion.button
      type="button"
      onClick={toggleSound}
      aria-pressed={soundEnabled}
      aria-label={label}
      title={label}
      data-testid="sound-toggle-button"
      data-sound="toggle"
      whileHover={SPRING_BUTTON_HOVER}
      whileTap={SPRING_BUTTON_TAP}
      transition={SPRING_BUTTON_TRANSITION}
      className={`brutal-btn inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[var(--theme-border)] brutal-shadow-sm transition-colors ${
        soundEnabled
          ? 'bg-[var(--theme-surface)] text-[var(--theme-surface-text)] hover:bg-[#FCA311] hover:text-black'
          : 'bg-[#14213D] text-[#E5E5E5] hover:bg-black hover:text-[#FCA311]'
      }`}
    >
      {soundEnabled ? (
        <Volume2 className="h-4 w-4 stroke-[2.3]" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 stroke-[2.3]" aria-hidden="true" />
      )}
    </motion.button>
  );
}
