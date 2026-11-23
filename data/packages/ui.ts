import type { Pkg } from "./types";

export const ui: Pkg = {
  slug: "ui",
  name: "@moeinmnia/ui",
  tag: "UI components",
  summary: "Fast, accessible, fully customizable UI components. Planned after perfscope.",
  status: "Planned",
  palette: "banafsh",
  scene: "sphere",
  // no repository yet: this is the profile until the package gets its own repo
  repo: "https://github.com/moeinmnia80",
  marquee: [
    "button", "dialog", "tabs", "menu", "combobox", "tooltip", "toast", "table", "form", "tokens",
    "theming", "headless", "accessible", "tiny",
  ],
  hero: {
    eyebrow: "Package · UI · Planned",
    title: "Components that are fast and yours to shape.",
    text: "A UI package built for speed and for customization: small bundles, accessibility built in, and design tokens you can restyle without fighting the components.",
  },
  facts: [
    { value: "Planned", label: "status: nothing to install yet" },
    { value: "Tiny", label: "goal: small client code, no runtime styling" },
    { value: "Tokens", label: "goal: restyle without forking" },
    { value: "MIT", label: "license, like the other packages" },
  ],
  strengths: [
    ["Fast by default", "Server-component friendly, tiny client code, no runtime styling cost."],
    ["Custom to the core", "Design tokens and slots, so a restyle never means a fork."],
    ["Accessible", "Keyboard, focus and screen-reader behavior tested, not assumed."],
    ["Works with motion", "Made to pair with @moeinmnia/motion for the finishing touches."],
  ],
  upcomingExamples: ["Button and form controls", "Dialog and menu", "Data table", "Theming with tokens"],
};
