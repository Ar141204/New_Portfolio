export type CursorVariant = 'default' | 'link' | 'button' | 'text';

export interface TargetDescriptor {
  tagName: string;
  role?: string | null;
  type?: string | null;
  isContentEditable?: boolean;
  cursorHint?: string | null;
  hasInteractiveAncestor?: 'link' | 'button' | 'text' | null;
}

const TEXT_INPUT_TYPES = new Set([
  'text',
  'email',
  'search',
  'password',
  'url',
  'tel',
  'number',
]);

/**
 * Pure classifier mapping DOM element metadata to a semantic cursor variant.
 */
export function classifyCursorTarget(
  target: TargetDescriptor | null | undefined
): CursorVariant {
  if (!target) {
    return 'default';
  }

  const hint = target.cursorHint?.trim().toLowerCase();
  if (hint === 'button' || hint === 'link' || hint === 'text' || hint === 'default') {
    return hint;
  }

  const tag = target.tagName.toUpperCase();
  const role = target.role?.toLowerCase();
  const inputType = target.type?.toLowerCase() ?? 'text';

  if (
    target.isContentEditable ||
    tag === 'TEXTAREA' ||
    (tag === 'INPUT' && TEXT_INPUT_TYPES.has(inputType))
  ) {
    return 'text';
  }

  if (tag === 'BUTTON' || role === 'button' || role === 'tab' || tag === 'SUMMARY') {
    return 'button';
  }

  if (tag === 'A' || role === 'link') {
    return 'link';
  }

  if (target.hasInteractiveAncestor) {
    return target.hasInteractiveAncestor;
  }

  return 'default';
}

/**
 * Resolves a real DOM EventTarget into a TargetDescriptor by walking closest interactive ancestors.
 */
export function inspectDomTarget(target: EventTarget | null): TargetDescriptor | null {
  if (!target || typeof Element === 'undefined' || !(target instanceof Element)) {
    return null;
  }

  const hintEl = target.closest<HTMLElement>('[data-cursor]');
  const cursorHint = hintEl?.dataset.cursor ?? null;

  const textEl = target.closest(
    'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]'
  );
  const buttonEl = target.closest('button, [role="button"], [role="tab"], summary, input[type="submit"], input[type="button"]');
  const linkEl = target.closest('a[href], [role="link"]');

  let hasInteractiveAncestor: TargetDescriptor['hasInteractiveAncestor'] = null;
  if (textEl) {
    hasInteractiveAncestor = 'text';
  } else if (buttonEl) {
    hasInteractiveAncestor = 'button';
  } else if (linkEl) {
    hasInteractiveAncestor = 'link';
  }

  return {
    tagName: target.tagName,
    role: target.getAttribute('role'),
    type: target instanceof HTMLInputElement ? target.type : null,
    isContentEditable:
      target instanceof HTMLElement ? target.isContentEditable : false,
    cursorHint,
    hasInteractiveAncestor,
  };
}

/**
 * Determines whether the custom cursor should activate based on pointer capability.
 */
export function shouldEnableCustomCursor(
  hasFinePointer: boolean,
  hasAnyCoarseOnly = false
): boolean {
  return hasFinePointer && !hasAnyCoarseOnly;
}
