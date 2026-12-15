import { uiMeta } from "../docs/ui-meta.generated";
import type { Pkg } from "./types";

export const ui: Pkg = {
  slug: "ui",
  name: "@moeinmnia/ui",
  tag: "UI components",
  summary:
    "Zero-dependency, copy-in React components. Native-first, CSS-skinnable and accessible: add only what you need with one command.",
  status: "Released",
  version: uiMeta.version,
  palette: "banafsh",
  scene: "sphere",
  repo: "https://github.com/moeinmnia80/ui",
  install: "npx @moeinmnia/ui init",
  npm: "@moeinmnia/ui",
  examples: {
    nav: "Live examples",
    title: "Live examples",
    text: "The skins side by side, and every component running.",
  },
  marquee: [
    "button",
    "dialog",
    "select",
    "tabs",
    "popover",
    "tooltip",
    "dropdown-menu",
    "toast",
    "accordion",
    "field",
    "slider",
    "pagination",
    "skins",
    "tokens",
    "native dialog",
    "RTL",
    "zero dependencies",
    "copy-in",
    "MCP",
  ],
  hero: {
    eyebrow: "Package · UI · Released",
    title: "Components you own, and shape in plain CSS.",
    text: "One command copies the components you ask for into your project. No runtime dependencies, no provider, no Tailwind required. A skin is a CSS file, so a new look never means touching a component.",
  },
  facts: [
    { value: "0", label: "runtime dependencies; every primitive is built in-house" },
    { value: String(uiMeta.components), label: `components, on ${uiMeta.primitives} tiny primitives you also own` },
    { value: String(uiMeta.skins), label: "skins, plus light / dark, RTL and a sharp-corner shape" },
    { value: "MIT", label: "license, like the other packages" },
  ],
  strengths: [
    [
      "You own the code",
      "The CLI copies source into your repo and records hashes in ui.lock.json. `ui diff` shows your edits against upstream, and `add` never overwrites them.",
    ],
    [
      "Zero dependencies",
      "Plain React and a small CSS file with variables. No Tailwind, no provider, no class-merging library. Your own CSS always wins, because everything ships in cascade layers.",
    ],
    [
      "Native first",
      "Dialog is a real <dialog>; Select, Popover, Tooltip, Menu and Toast use the Popover API. The browser gives focus trap, top layer and Escape. Each feature has a fallback.",
    ],
    [
      "Skins, not forks",
      "A skin only overrides tokens: colour, radius, depth, type, motion. Switch with one attribute on <html> or on any subtree, and square every corner with data-ui-shape.",
    ],
    [
      "Accessible and RTL",
      "WAI-ARIA patterns, visible focus, reduced motion, forced colors. Arrow keys and layout follow dir=rtl, and NumberInput reads Persian and Arabic digits.",
    ],
    [
      "Budgeted and agent-ready",
      "Every item has a gzip size budget enforced in CI. llms.txt, an agent skill and a read-only MCP server let coding agents install the right component.",
    ],
  ],
  setup: {
    title: "Two commands, then import one CSS file.",
    text: "init writes ui.json, the tokens and the skins you pick. add copies only the components you name, plus the tiny primitives they need. Needs Node 18+ and React 18+.",
    lang: "bash",
    code: `npx @moeinmnia/ui init --skin brutal     # config, tokens, optional skins
npx @moeinmnia/ui add button dialog       # only what you ask for (+ its primitives)
npx @moeinmnia/ui list                    # everything that is available`,
  },
  syntax: {
    title: "Compound components you import and go.",
    text: "Import the generated stylesheet once, then use the components from your own folder. Pick a skin with an attribute, on the whole page or on any subtree.",
    lang: "tsx",
    code: `import "./components/ui/ui.css"; // once, in your app entry
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogTrigger, DialogContent, DialogTitle,
} from "@/components/ui/dialog";

<html data-ui-skin="brutal" data-ui-theme="dark">

<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent><DialogTitle>Hello</DialogTitle></DialogContent>
</Dialog>`,
  },
};
