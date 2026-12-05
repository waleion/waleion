/**
 * Homepage motion language — Framer Motion first.
 * Elegant · slow · smooth · purposeful. Do not over-animate.
 */

export const easings = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  inOutSoft: [0.4, 0, 0.2, 1] as const,
  springSoft: [0.22, 1, 0.36, 1] as const,
} as const;

export const durations = {
  fast: 0.2,
  base: 0.35,
  genie: 0.38,
  slow: 0.55,
  reveal: 0.8,
  count: 1.4,
} as const;

/** Hover lift for premium cards / interactive surfaces */
export const hoverLift = {
  whileHover: { y: -4, scale: 1.01 },
  whileTap: { scale: 0.995 },
  transition: { duration: 0.35, ease: easings.springSoft },
} as const;

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
