"use client";

import { useRouter } from "next/navigation";
import type { PageTransitionVariant } from "@moeinmnia/motion/core";
import { usePageLinks } from "@moeinmnia/motion/react";

const segs = (p: string) => p.split("?")[0]!.split("/").filter(Boolean);

/**
 * The route structure decides the effect, so a transition always says where you are going:
 *   home <-> a package        circle, opening from the click (each package has its own palette)
 *   package <-> package       split, the new palette opens from the center line
 *   overview <-> docs         curtain
 *   docs page <-> docs page   slide forward / back (deeper = forward)
 *   anything else             fade
 */
export const variantFor = (from: string, to: string): PageTransitionVariant => {
  const a = segs(from);
  const b = segs(to);
  const home = (s: string[]) => s.length === 0;
  if (home(a) || home(b)) return "circle";
  if ((a[0] ?? "") !== (b[0] ?? "")) return "split";
  const secA = a[1] ?? "overview";
  const secB = b[1] ?? "overview";
  if (secA === "docs" && secB === "docs") return b.length >= a.length ? "slide" : "slide-back";
  if (secA !== secB) return "curtain";
  return "fade";
};

/** Mount once in the root layout: every internal link becomes a page transition. */
export function PageTransitions() {
  const router = useRouter();
  usePageLinks({ navigate: (href) => router.push(href), variant: variantFor, duration: 600 });
  return null;
}
