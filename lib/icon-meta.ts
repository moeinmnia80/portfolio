import type { IconStyle } from "@moeinmnia/icon";

import { iconStats } from "@/data/packages/icon-stats.generated";

/**
 * What the site knows about the icon styles, and the compact catalog shape the interactive components receive.
 * Safe for client components: it holds no catalog data, only the shape and a few helpers.
 */
export type StyleMeta = {
  id: IconStyle;
  label: string;
  /** how the style is drawn: stroked styles accept `strokeWidth` */
  paint: "stroke" | "fill";
  text: string;
};

/** every style the package has an entry point for; order = the order the styles are shown everywhere */
export const allStyleMeta: StyleMeta[] = [
  { id: "linear", label: "Linear", paint: "stroke", text: "Single-weight outlines. The everyday UI style." },
  { id: "bold", label: "Bold", paint: "fill", text: "Solid, filled shapes. Good for active and selected states." },
  { id: "outline", label: "Outline", paint: "fill", text: "Outlined shapes drawn as filled paths, so the line weight is fixed." },
  { id: "twotone", label: "Two tone", paint: "stroke", text: "A stroke with a softer second layer at 40% opacity." },
  { id: "bulk", label: "Bulk", paint: "fill", text: "A solid shape with a translucent layer behind it." },
  { id: "broken", label: "Broken", paint: "stroke", text: "Outlines with a deliberate gap. Light and airy." },
];

/** only the styles that carry icons in the installed release (see scripts/gen-icon-stats.mjs) */
export const styleMeta: StyleMeta[] = allStyleMeta.filter((s) => iconStats.styles.includes(s.id));

export const styleIds = styleMeta.map((s) => s.id);
export const styleLabel = (id: IconStyle) => styleMeta.find((s) => s.id === id)!.label;

const BIT = Object.fromEntries(styleIds.map((id, i) => [id, 1 << i])) as Record<IconStyle, number>;
export const ALL_STYLES = (1 << styleIds.length) - 1;

/**
 * One icon, once, however many styles carry it. `m` is the set of styles that have it, as a bit mask. The
 * package ships every icon in every style, so sending one list instead of six keeps the payload at a sixth.
 */
export type IconEntry = { slug: string; name: string; category: string; m: number };
export type CompactCatalog = { entries: IconEntry[] };

export const hasStyle = (e: IconEntry, style: IconStyle) => (e.m & BIT[style]) !== 0;
export const hasStyles = (e: IconEntry, styles: readonly IconStyle[]) => styles.every((s) => hasStyle(e, s));
