import { iconStats } from "./icon-stats.generated";
import type { Pkg } from "./types";

export const icon: Pkg = {
  slug: "icon",
  name: "@moeinmnia/icon",
  tag: "Icons",
  summary:
    "Tree-shakable React icons in six styles, synced from one Figma file. Import what you use, or copy single icons into your repo with a CLI.",
  status: "Released",
  // from the installed package (scripts/gen-icon-stats.mjs), so the site cannot drift from what is on npm
  version: iconStats.version,
  palette: "sabzeh",
  scene: "silk",
  repo: "https://github.com/moeinmnia80/icon",
  gallery: { label: "Icons", href: "/icon/icons" },
  install: "npm i @moeinmnia/icon",
  npm: "@moeinmnia/icon",
  examples: {
    nav: "Icon browser",
    title: "Icon browser",
    text: "Search every icon, switch the style, tune size and stroke, copy the import or the SVG.",
  },
  marquee: [
    "linear",
    "bold",
    "outline",
    "twotone",
    "bulk",
    "broken",
    "tree-shakable",
    "currentColor",
    "RSC ready",
    "RTL mirror",
    "typed",
    "zero dependencies",
    "copy-in CLI",
    "Figma sync",
  ],
  hero: {
    eyebrow: "Package · Icons · Released",
    title: "One icon set. Six styles. Only the icons you use.",
    text: "Every icon is a tiny React component that follows currentColor. Import it from the style you want, or copy just that icon into your own repo with one command and drop the dependency entirely.",
  },
  facts: [
    { value: String(iconStats.styles.length), label: `style${iconStats.styles.length === 1 ? "" : "s"} with icons: ${iconStats.styles.join(", ")}` },
    {
      value: String(iconStats.icons),
      label: iconStats.consistent ? "icons per style, all synced from one Figma file" : "icons, synced from one Figma file",
    },
    { value: "0", label: "runtime dependencies (React is a peer)" },
    { value: "MIT", label: "license" },
  ],
  strengths: [
    [
      "Tree-shakable by construction",
      "Every style is its own entry point and every icon is marked pure. An icon you never import is not in your bundle.",
    ],
    [
      "Six styles, one source",
      "Linear, bold, outline, twotone, bulk and broken are all generated from the same Figma file, so the same name means the same shape in every style.",
    ],
    [
      "currentColor and nothing else",
      "Icons take the text color of where they sit. Tailwind `text-*`, plain CSS or the `color` prop all work, and dark mode needs no extra code.",
    ],
    [
      "Server components friendly",
      "No hooks and no `use client` banner. An icon renders on the server as plain SVG and adds no JavaScript of its own.",
    ],
    [
      "Accessible, RTL aware",
      "Decorative by default (aria-hidden); add a `title` and it becomes an image with a name. `mirror` flips directional icons for right-to-left layouts.",
    ],
    [
      "Copy-in CLI",
      "`add` writes plain TypeScript files for the icons you pick plus one tiny runtime, shadcn-style. After that the package is optional.",
    ],
  ],
  setup: {
    title: "Install, import from a style.",
    text: "One package, six subpaths. Pick the style in the import path; the root entry only exports the factory and the types. Needs React 18.2 or newer.",
    lang: "bash",
    code: `npm i @moeinmnia/icon

# or copy single icons into your repo and skip the dependency
npx @moeinmnia/icon add heart camera --style=bold`,
  },
  syntax: {
    title: "A component per icon.",
    text: "Size, color, stroke and accessibility are plain props. Anything else is passed to the <svg>.",
    lang: "tsx",
    code: `import { Heart, Camera } from "@moeinmnia/icon/bold";
import { Heart as HeartLinear } from "@moeinmnia/icon/linear";

<Heart />                          // 24px, follows currentColor
<Heart size={32} className="text-rose-500" />
<HeartLinear strokeWidth={2} />    // stroked styles only
<Camera title="Take a photo" />    // role="img" + <title>
<Camera mirror />                  // flips for RTL layouts`,
  },
};
