export const SKILL_ORDER = [
  "core",
  "state",
  "ui",
  "forms",
  "backend",
  "tooling",
  "architecture",
  "performance",
  "testing",
] as const;

/** Reduced motion and short screens skip the pinned strip: the panels simply stack. */
export const SKILLS_UNPIN_QUERY =
  "(prefers-reduced-motion: reduce), (max-height: 520px)";

export const SKILLS_SNAP = {
  /** scroll distance that separates two panels, in svh */
  stepSvh: 80,
  /** share of a panel a gesture must travel before it counts as "go to the next one" */
  intent: 0.05,
  /** quiet time after the last scroll event before the strip settles on a panel */
  idleMs: 110,
  /** how close to a panel counts as already aligned, in px */
  alignedPx: 3,
} as const;
