import type { TargetAndTransition, Transition } from 'motion/react';

/**
 * Shared Framer Motion spring presets for physically responsive, bouncy
 * neo-brutalist interactive buttons and navigation links.
 */
export const SPRING_BUTTON_TRANSITION: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 20,
  mass: 0.65,
};

export const SPRING_LINK_TRANSITION: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 18,
  mass: 0.55,
};

export const SPRING_BUTTON_HOVER: TargetAndTransition = {
  x: -2,
  y: -2,
  scale: 1.025,
};

export const SPRING_BUTTON_TAP: TargetAndTransition = {
  x: 2,
  y: 2,
  scale: 0.97,
};

export const SPRING_SUBTLE_HOVER: TargetAndTransition = {
  y: -2,
  scale: 1.02,
};

export const SPRING_SUBTLE_TAP: TargetAndTransition = {
  y: 1,
  scale: 0.98,
};

export const SPRING_NAV_HOVER: TargetAndTransition = {
  y: -2.5,
  scale: 1.05,
};

export const SPRING_NAV_TAP: TargetAndTransition = {
  y: 0.5,
  scale: 0.96,
};

export const SPRING_LINK_HOVER: TargetAndTransition = {
  y: -1.5,
  scale: 1.03,
};

export const SPRING_LINK_TAP: TargetAndTransition = {
  y: 0.5,
  scale: 0.97,
};

export const SPRING_ICON_HOVER: TargetAndTransition = {
  y: -2,
  scale: 1.07,
};

export const SPRING_ICON_TAP: TargetAndTransition = {
  y: 1,
  scale: 0.93,
};

export const SPRING_ROW_HOVER: TargetAndTransition = {
  x: 3,
};

export const SPRING_ROW_TAP: TargetAndTransition = {
  scale: 0.985,
};
