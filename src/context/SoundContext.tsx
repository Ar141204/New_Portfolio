import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { soundEngine } from '../utils/soundEngine';
import {
  classifySoundTarget,
  resolveInitialSoundEnabled,
  SOUND_STORAGE_KEY,
} from '../utils/soundLogic';

const INTERACTIVE_SELECTOR =
  'button, a[href], [role="tab"], [role="option"], [role="menuitem"], [role="switch"]';

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  playHover: () => void;
  playClick: () => void;
  playSuccess: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

function describeInteractiveElement(element: Element) {
  const htmlEl = element as HTMLElement;
  const tagName = element.tagName;
  const role = element.getAttribute('role');
  const hasHref = tagName === 'A' && element.hasAttribute('href');
  const disabled =
    'disabled' in htmlEl ? Boolean((htmlEl as HTMLButtonElement).disabled) : false;
  const ariaDisabled = element.getAttribute('aria-disabled') === 'true';
  const soundMode = element.getAttribute('data-sound');
  const inNav = Boolean(element.closest('nav, header, footer'));

  return {
    tagName,
    role,
    hasHref,
    disabled,
    ariaDisabled,
    soundMode,
    inNav,
  };
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return resolveInitialSoundEnabled(
        window.localStorage.getItem(SOUND_STORAGE_KEY)
      );
    } catch {
      return true;
    }
  });

  const lastHoveredElementRef = useRef<Element | null>(null);

  useEffect(() => {
    soundEngine.setEnabled(soundEnabled);
    try {
      window.localStorage.setItem(
        SOUND_STORAGE_KEY,
        soundEnabled ? 'on' : 'off'
      );
    } catch {
      // Ignore storage access errors in private contexts
    }
  }, [soundEnabled]);

  useEffect(() => {
    const handleFirstGesture = () => {
      if (soundEnabled) {
        soundEngine.unlock();
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest(INTERACTIVE_SELECTOR) ?? null;

      if (!interactive) {
        lastHoveredElementRef.current = null;
        return;
      }

      if (interactive === lastHoveredElementRef.current) {
        return;
      }

      lastHoveredElementRef.current = interactive;
      const classification = classifySoundTarget(
        describeInteractiveElement(interactive)
      );
      if (classification !== 'none') {
        soundEngine.playHover();
      }
    };

    const handlePointerOut = (event: PointerEvent) => {
      const current = lastHoveredElementRef.current;
      if (!current) return;
      const related =
        event.relatedTarget instanceof Element ? event.relatedTarget : null;
      if (!related || !current.contains(related)) {
        lastHoveredElementRef.current = null;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest(INTERACTIVE_SELECTOR) ?? null;
      if (!interactive) return;

      const descriptor = describeInteractiveElement(interactive);
      if (descriptor.soundMode === 'toggle') {
        return;
      }

      const classification = classifySoundTarget(descriptor);
      if (classification !== 'none') {
        soundEngine.playClick();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', handleFirstGesture, {
      capture: true,
      passive: true,
    });
    document.addEventListener('pointerover', handlePointerOver, {
      passive: true,
    });
    document.addEventListener('pointerout', handlePointerOut, {
      passive: true,
    });
    document.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture, {
        capture: true,
      });
      window.removeEventListener('keydown', handleFirstGesture, {
        capture: true,
      });
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerout', handlePointerOut);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [soundEnabled]);

  const setSoundEnabled = useCallback((next: boolean) => {
    setSoundEnabledState(next);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      if (next) {
        soundEngine.playClick();
      }
      return next;
    });
  }, []);

  const playHover = useCallback(() => {
    soundEngine.playHover();
  }, []);

  const playClick = useCallback(() => {
    soundEngine.playClick();
  }, []);

  const playSuccess = useCallback(() => {
    soundEngine.playSuccess();
  }, []);

  const value = useMemo<SoundContextValue>(
    () => ({
      soundEnabled,
      toggleSound,
      setSoundEnabled,
      playHover,
      playClick,
      playSuccess,
    }),
    [soundEnabled, toggleSound, setSoundEnabled, playHover, playClick, playSuccess]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound(): SoundContextValue {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return ctx;
}
