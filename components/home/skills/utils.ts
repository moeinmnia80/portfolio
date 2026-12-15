import { SKILLS_SNAP } from "@/constants/skills";

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Height of the pinned section: one full screen plus one step per extra panel. */
export const pinnedHeightSvh = (count: number) =>
  (count - 1) * SKILLS_SNAP.stepSvh + 100;

/**
 * Which panel a scroll position means. `t` is the position in panel units (0..last) and `anchor`
 * the panel the strip last settled on. A small push moves exactly one panel, so a single wheel
 * notch is enough; a long fling may land further away.
 */
export function resolvePanel(t: number, anchor: number, last: number): number {
  const delta = t - anchor;
  const distance = Math.abs(delta);
  if (distance < SKILLS_SNAP.intent) return anchor;
  const next = distance < 1 ? anchor + Math.sign(delta) : Math.round(t);
  return clamp(next, 0, last);
}
