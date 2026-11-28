export const DEFAULT_REVEAL_THRESHOLD = 0.08;
export const DEFAULT_REVEAL_ROOT_MARGIN = '0px 0px -36px 0px';
export const DEFAULT_REVEAL_DISTANCE_PX = 28;
export const DEFAULT_REVEAL_DURATION_MS = 580;

export interface ImmediateRevealCheck {
  hasIntersectionObserver: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Determines whether a scroll-reveal element should bypass animation and
 * render immediately visible (e.g. SSR, missing IntersectionObserver, or
 * users requesting reduced motion).
 */
export function shouldRevealImmediately({
  hasIntersectionObserver,
  prefersReducedMotion,
}: ImmediateRevealCheck): boolean {
  return !hasIntersectionObserver || prefersReducedMotion;
}

/**
 * Computes a bounded stagger delay in milliseconds for sequential items
 * entering the viewport together.
 */
export function computeStaggerDelay(
  index: number,
  stepMs = 75,
  maxDelayMs = 360
): number {
  if (!Number.isFinite(index) || index <= 0) return 0;
  const safeStep = Math.max(0, stepMs);
  const safeMax = Math.max(0, maxDelayMs);
  return Math.min(Math.round(index * safeStep), safeMax);
}

/**
 * Evaluates native IntersectionObserver entries to determine whether any
 * observed threshold has entered the viewport.
 */
export function hasIntersectionTriggered(
  entries: ReadonlyArray<{ isIntersecting: boolean; intersectionRatio: number }>
): boolean {
  return entries.some(
    (entry) => entry.isIntersecting || entry.intersectionRatio > 0
  );
}

/**
 * Checks if an element has already been scrolled past above the current
 * viewport (e.g., deep-linking directly to a lower page hash like #contact).
 */
export function isElementScrolledPast(rectBottom: number): boolean {
  return Number.isFinite(rectBottom) && rectBottom <= 0;
}

/**
 * Checks if an element has entered the active reveal band or was skipped above
 * the viewport during a fast programmatic scroll or anchor navigation.
 */
export function isRectInOrAboveViewport(
  rectTop: number,
  rectBottom: number,
  viewportHeight: number,
  bottomMarginPx = 36
): boolean {
  if (
    !Number.isFinite(rectTop) ||
    !Number.isFinite(rectBottom) ||
    !Number.isFinite(viewportHeight)
  ) {
    return false;
  }
  if (isElementScrolledPast(rectBottom)) return true;
  return rectTop <= Math.max(0, viewportHeight - Math.max(0, bottomMarginPx));
}
