import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES, type LanguageCode } from '../i18n/translations';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_TRANSITION,
  SPRING_ROW_HOVER,
  SPRING_ROW_TAP,
} from '../utils/motionPresets';

export function LanguageToggle() {
  const { language, setLanguage, languageMeta, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true);
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (index + 1) % SUPPORTED_LANGUAGES.length;
      const nextBtn = containerRef.current?.querySelector<HTMLButtonElement>(
        `[data-lang-option="${SUPPORTED_LANGUAGES[next].code}"]`
      );
      nextBtn?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const prev =
        (index - 1 + SUPPORTED_LANGUAGES.length) % SUPPORTED_LANGUAGES.length;
      const prevBtn = containerRef.current?.querySelector<HTMLButtonElement>(
        `[data-lang-option="${SUPPORTED_LANGUAGES[prev].code}"]`
      );
      prevBtn?.focus();
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageButtonLabel}: ${languageMeta.nativeName}`}
        data-testid="language-toggle-button"
        whileHover={SPRING_BUTTON_HOVER}
        whileTap={SPRING_BUTTON_TAP}
        transition={SPRING_BUTTON_TRANSITION}
        className={`brutal-btn inline-flex h-10 items-center gap-1.5 border-2 border-[var(--theme-border)] px-2.5 font-display text-xs uppercase tracking-wider brutal-shadow-sm transition-colors sm:px-3 sm:text-sm ${
          open
            ? 'bg-[#14213D] text-[#FCA311]'
            : 'bg-[var(--theme-surface)] text-[var(--theme-surface-text)] hover:bg-[#FCA311] hover:text-black'
        }`}
      >
        <Globe className="h-4 w-4 shrink-0 stroke-[2.2]" aria-hidden="true" />
        <span className="tabular-nums">{languageMeta.shortCode}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 shrink-0 stroke-[2.5] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            aria-label={t.nav.languageMenuLabel}
            data-testid="language-toggle-menu"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.1 }}
            className="absolute end-0 top-[calc(100%+8px)] z-50 w-56 border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-1.5 text-[var(--theme-surface-text)] brutal-shadow"
          >
            <div className="border-b-2 border-dashed border-[var(--theme-divider)] px-2.5 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--theme-surface-accent)]">
              {t.nav.languageMenuLabel}
            </div>

            <div className="mt-1 max-h-[320px] space-y-0.5 overflow-y-auto">
              {SUPPORTED_LANGUAGES.map((lang, idx) => {
                const isSelected = lang.code === language;
                return (
                  <motion.button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-lang-option={lang.code}
                    onClick={() => handleSelect(lang.code)}
                    onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                    whileHover={SPRING_ROW_HOVER}
                    whileTap={SPRING_ROW_TAP}
                    transition={SPRING_LINK_TRANSITION}
                    className={`flex w-full items-center justify-between gap-2 border-2 px-2.5 py-2 text-start transition-colors ${
                      isSelected
                        ? 'border-black bg-[#FCA311] text-black'
                        : 'border-transparent bg-[var(--theme-surface-elevated)] text-[var(--theme-surface-text)] hover:border-[var(--theme-border)] hover:bg-[var(--theme-surface)]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`inline-flex h-6 w-8 shrink-0 items-center justify-center border border-black font-display text-[11px] uppercase tracking-wider ${
                          isSelected
                            ? 'bg-black text-[#FCA311]'
                            : 'bg-[#14213D] text-white'
                        }`}
                      >
                        {lang.shortCode}
                      </span>
                      <span className="flex min-w-0 flex-col leading-tight">
                        <span
                          className={`truncate text-sm font-bold ${
                            isSelected ? 'text-black' : 'text-[var(--theme-surface-text)]'
                          }`}
                        >
                          {lang.nativeName}
                        </span>
                        <span
                          className={`truncate text-[10px] font-semibold uppercase tracking-wider ${
                            isSelected ? 'text-black/70' : 'text-[var(--theme-surface-subtle)]'
                          }`}
                        >
                          {lang.englishName}
                        </span>
                      </span>
                    </span>

                    {isSelected && (
                      <Check
                        className="h-4 w-4 shrink-0 stroke-[3] text-black"
                        aria-hidden="true"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
