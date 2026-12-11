import type { Pkg } from "./types";

export const motion: Pkg = {
  slug: "motion",
  name: "@moeinmnia/motion",
  tag: "Animation",
  summary:
    "Tiny, headless scroll, text, image, pointer and page-transition animations. Vanilla core + React adapter.",
  status: "Released",
  version: "0.6.1",
  palette: "firouzeh",
  scene: "sea",
  repo: "https://github.com/moeinmnia80/motion",
  install: "npm i @moeinmnia/motion",
  npm: "@moeinmnia/motion",
  examples: {
    nav: "Live examples",
    title: "Live examples",
    text: "Every effect running, with its code next to it.",
  },
  marquee: [
    "reveal",
    "stagger",
    "splitText",
    "hoverRoll",
    "typeLoop",
    "imageReveal",
    "scramble",
    "typewriter",
    "scrollFill",
    "drawSvg",
    "parallax",
    "tilt",
    "magnetic",
    "spotlight",
    "ripple",
    "cursor",
    "marquee",
    "scrollRail",
    "drag",
    "spring",
    "gyroCard3d",
    "carousel3d",
    "cube3d",
    "compareSlider",
    "collapse",
    "morphTabs",
    "floatingDock",
    "scrollVelocity",
    "scrub",
    "highlight",
    "scrollSpy",
    "countUp",
    "pageTransition",
  ],
  hero: {
    eyebrow: "Package · Animation · Released",
    title: "Motion that stays out of your way.",
    text: "Scroll, text, image, pointer and page-transition animations in a vanilla core with a thin React adapter. Hidden states only exist when JavaScript runs, so content is never lost.",
  },
  facts: [
    { value: "~11 KB", label: "gzip for the whole core; it tree-shakes" },
    { value: "~6 KB", label: "gzip for the optional stylesheet" },
    { value: "0", label: "runtime dependencies (React is optional)" },
    { value: "MIT", label: "license" },
  ],
  strengths: [
    [
      "Tiny and tree-shakeable",
      "Import one effect and ship hundreds of bytes. One shared IntersectionObserver, one scroll listener, one pointer listener.",
    ],
    [
      "Compositor-only",
      "Motion is opacity and transform, done by CSS. Springs and frame loops sleep when idle, so the idle cost is zero.",
    ],
    [
      "Safe by default",
      "Hidden states exist only when JavaScript runs, prefers-reduced-motion is honored and split text keeps a screen-reader copy.",
    ],
    [
      "Headless",
      "The core sets data attributes and CSS variables; the stylesheet is replaceable. Theme it with variables, not overrides.",
    ],
    [
      "Vanilla core, thin React adapter",
      "Every effect is a function that returns a cleanup, and also a component and a hook. Server components can import it directly.",
    ],
    [
      "Wide, not shallow",
      "Text, image, scroll, pointer, CSS 3D, UI and page transitions in one package, with the same few conventions.",
    ],
  ],
  setup: {
    title: "Install, import the stylesheet once.",
    text: "One package, one stylesheet. Import the CSS in your root layout or entry file; the React components already carry a use client banner.",
    lang: "bash",
    code: `npm i @moeinmnia/motion

# once, in your root layout or entry file
import "@moeinmnia/motion/styles.css";`,
  },
  syntax: {
    title: "It reads like markup.",
    text: "Wrap an element and pick a variant. No timeline, no config object, no ref juggling. Without React, the same effect is one function call.",
    lang: "tsx",
    code: `import { SplitText, Reveal } from "@moeinmnia/motion/react";

<SplitText as="h1" variant="mask">Hello, motion</SplitText>
<Reveal variant="up"><p>Fades in when visible.</p></Reveal>

// vanilla: every effect returns its cleanup
import { reveal } from "@moeinmnia/motion/core";
const stop = reveal(document.querySelector(".card")!, { variant: "zoom" });`,
  },
};
