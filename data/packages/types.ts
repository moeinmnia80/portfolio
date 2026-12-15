import type { SceneName } from "@/components/three/ThreeStage";

export type PkgStatus = "Released" | "In development" | "Planned";

/** one big number on the overview page: `value` is the number, `label` says what it counts */
export type PkgFact = { value: string; label: string };

export type PkgSyntax = { title: string; text: string; lang: string; code: string };

export type PkgSetup = { title: string; text: string; lang: string; code: string };

export type Pkg = {
  slug: string;
  name: string;
  /** short category label */
  tag: string;
  summary: string;
  status: PkgStatus;
  /** latest published version, shown in the facts */
  version?: string;
  /** color palette of the whole package section (see app/globals.css) */
  palette: string;
  /** three.js scene of the package hero */
  scene: SceneName;
  /** the package's own repository; the GitHub button of the hero and of the tab bar open it */
  repo: string;
  /** one-line install command (hero chip). Only set once the package is published */
  install?: string;
  /** npm package name, used for the download counter (hidden until it is published) */
  npm?: string;
  /** the package's own marquee */
  marquee: string[];
  /** what the hero says */
  hero: { eyebrow: string; title: string; text: string };
  /** four numbers about the package: bundle size, dependencies, version, license */
  facts: PkgFact[];
  /** why use it: cards on the overview page */
  strengths: [title: string, text: string][];
  /** how it is installed (omitted until there is something to install) */
  setup?: PkgSetup;
  /** how the code reads (omitted until there is an API to show) */
  syntax?: PkgSyntax;
  /** example titles shown while a package has no live examples yet */
  upcomingExamples?: string[];
  /**
   * How the package's examples page is presented (sidebar entry and the card on the docs index).
   * Omit it while the package has no live examples. The page itself is registered in
   * components/package/examples/registry.tsx.
   */
  examples?: { nav: string; title: string; text: string };
  /** a gallery page at /<slug>/icons (only the icon package has one); shows as a third tab */
  gallery?: { label: string; href: string };
};
