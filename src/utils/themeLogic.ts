export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ar-portfolio-theme';

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function resolveInitialTheme(
  stored: string | null | undefined,
  prefersDark = false
): ThemeMode {
  if (stored) {
    const normalized = stored.trim().toLowerCase();
    if (normalized === 'dark' || normalized === 'light') {
      return normalized;
    }
  }
  return prefersDark ? 'dark' : 'light';
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
