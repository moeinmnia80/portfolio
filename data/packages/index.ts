import { ui } from "./ui";
import { motion } from "./motion";
import { perfscope } from "./perfscope";
import type { Pkg, PkgStatus } from "./types";

/**
 * Add a package as data/packages/<slug>.ts, list it here, and it appears everywhere: the mega menu, the
 * home grid, /packages, the footer, the sitemap and its own /<slug> and /<slug>/docs routes (examples are
 * /<slug>/docs/examples). Docs content lives in data/docs/<slug>.ts.
 */
export const packages: Pkg[] = [motion, perfscope, ui];

export const statusOrder: PkgStatus[] = [
  "Released",
  "In development",
  "Planned",
];

export const getPackage = (slug: string) =>
  packages.find((p) => p.slug === slug);

export type { Pkg, PkgFact, PkgSetup, PkgStatus, PkgSyntax } from "./types";
