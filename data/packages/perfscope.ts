import type { Pkg } from "./types";

export const perfscope: Pkg = {
  slug: "perfscope",
  name: "@moeinmnia/perfscope",
  tag: "Performance",
  summary:
    "A dev-time overlay that audits the page you are building: images, fonts, reflow, repaint, accessibility and the slowest components.",
  status: "Released",
  version: "1.1.1",
  palette: "anari",
  scene: "warp",
  repo: "https://github.com/moeinmnia80/perfscope",
  install: "npm i -D @moeinmnia/perfscope",
  npm: "@moeinmnia/perfscope",
  marquee: [
    "images",
    "LCP priority",
    "layout shift",
    "forced reflow",
    "repaint",
    "fonts",
    "accessibility",
    "slowest components",
    "wasted renders",
    "Rust core",
    "WebAssembly",
    "dev only",
  ],
  hero: {
    eyebrow: "Package · Performance · Released",
    title: "A small rectangle that audits the page you build.",
    text: "Install it once. While you develop, a small rectangle sits on the page. Open it to see the exact images, reflows, repaints, fonts and components that cost you, each with a one-line fix.",
  },
  facts: [
    {
      value: "~52 KB",
      label: "gzip with the embedded WASM engine; a dev tool",
    },
    {
      value: "Rust",
      label: "analysis core compiled to WebAssembly, JS twin as fallback",
    },
    { value: "0", label: "runtime dependencies (React is optional)" },
    { value: "MIT", label: "license" },
  ],
  strengths: [
    [
      "One line per finding",
      "A measured number, the element or component it belongs to, and the fix. Click it for the facts and a before / after snippet.",
    ],
    [
      "Images done right",
      "The largest use is the reference: exact size, format and priority, and it can hand you the resized WebP.",
    ],
    [
      "Reflow and repaint",
      "Layout shifts per element, forced reflow with the function that caused it, animated layout properties, heavy blurs.",
    ],
    [
      "Fonts and accessibility",
      "Weight, format, font-display and preload; names, labels, contrast, tap targets, headings and landmarks.",
    ],
    [
      "Slowest React components",
      "Self time per commit and the components that re-render for nothing, from React's own timings.",
    ],
    [
      "Built to stay out of the way",
      "Passive observers, scans in 6 ms slices that yield to input, a sampled hook. It does nothing in a production build.",
    ],
  ],
  setup: {
    title: "One command, or one import.",
    text: "The command detects Next.js (App Router) or Vite, edits the right file and does nothing the second time. Press Alt + Shift + P to toggle the panel.",
    lang: "bash",
    code: `npx @moeinmnia/perfscope init      # wires it in, idempotent

# or by hand: install as a dev dependency
npm i -D @moeinmnia/perfscope`,
  },
  syntax: {
    title: "A single import in development.",
    text: "Make it the first import of your client entry so React reports to it from the start, or render the component. There is no config file.",
    lang: "ts",
    code: `// first import of your client entry (development only)
import "@moeinmnia/perfscope/auto";

// or, manually, in a client component:
import { Perfscope } from "@moeinmnia/perfscope/react";
<Perfscope corner="bottom-left" accent="#ffc247" />`,
  },
  upcomingExamples: [
    "Fix an LCP image in Next.js",
    "Find a forced reflow",
    "Stop a render storm with React.memo",
    "Replace an animated layout property",
  ],
};
