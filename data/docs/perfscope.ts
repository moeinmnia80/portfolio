import type { DocPage } from "./types";

export const perfscopeDocs: DocPage[] = [
  {
    slug: "introduction",
    title: "Introduction",
    group: "Start here",
    lead: "perfscope is a development-time overlay. It looks at the page you are building and answers in one line: what is wrong, where, by how much, and what to change.",
    sections: [
      {
        id: "what",
        title: "What it is",
        blocks: [
          { t: "p", text: "A small rectangle appears in a corner of your page. Open it and perfscope shows what it measured on this very page: images, layout shifts and reflow, repaint cost, fonts, accessibility, practice checks and the slowest React components." },
          { t: "list", items: [
            "Every finding is one sentence with a measured number, the element or component it belongs to, and the fix. Click it for the facts and a before / after snippet.",
            "Hover a finding and the element is outlined on the page.",
            "It runs only in development. In a production build it does nothing and adds no code path.",
          ] },
          { t: "note", text: "Install it as a dev dependency: `npm i -D @moeinmnia/perfscope`. It is a development tool, so nothing here is meant to ship to your users." },
        ],
      },
      {
        id: "stay-fast",
        title: "How it stays out of your way",
        blocks: [
          { t: "list", items: [
            "The number crunching (image plans, contrast, ranking, scoring, mutation churn) is a Rust core compiled to WebAssembly and embedded in the package. If WebAssembly is blocked, an identical JavaScript twin takes over.",
            "Measurements come from passive browser observers (PerformanceObserver). They cost nothing between events.",
            "Scans run in 6 ms slices that yield to input, never while the tab is hidden, never twice at once.",
            "The React hook is sampled and backs off by itself when it costs more than a few milliseconds per commit.",
            "The shader in the panel header draws only while the panel is open, at half resolution and 30 fps. Strength 0 draws nothing.",
          ] },
        ],
      },
    ],
  },
  {
    slug: "setup",
    title: "Setup",
    group: "Start here",
    lead: "One import, in development. A command can add it for you.",
    sections: [
      {
        id: "init",
        title: "The command",
        blocks: [
          { t: "p", text: "Run it in the project root. It detects Next.js (App Router) or Vite, edits the right file, and does nothing the second time." },
          { t: "code", lang: "bash", code: "npx @moeinmnia/perfscope init          # add --dry to see what it would change" },
        ],
      },
      {
        id: "manual",
        title: "By hand",
        blocks: [
          { t: "p", text: "Vite, or any client entry: make it the first import, so React reports to perfscope from the start and component timings are live." },
          { t: "code", lang: "ts", code: `// src/main.tsx
import "@moeinmnia/perfscope/auto"; // first line
import React from "react";` },
          { t: "p", text: "Next.js: a tiny client component, rendered once in the root layout." },
          { t: "code", code: `// app/_components/perfscope-dev.tsx
"use client";
import "@moeinmnia/perfscope/auto";
export function PerfscopeDev() { return null; }

// app/layout.tsx
<body><PerfscopeDev />{children}</body>` },
          { t: "note", text: "If React is already loaded when perfscope starts, the Components tab switches to snapshot mode: a real ranking from React's last render estimates, without render counts." },
        ],
      },
      {
        id: "api",
        title: "Options",
        blocks: [
          { t: "code", lang: "ts", code: `import { init } from "@moeinmnia/perfscope";

const scope = init({ corner: "bottom-left", accent: "#ffc247", shader: 40 });
await scope.scan();         // run a scan now
scope.report()?.findings;   // the same data the panel shows
scope.destroy();` },
          { t: "api", rows: [
            ["corner", "string", "bottom-right", "top-left, top-right, bottom-left or bottom-right."],
            ["accent", "string", "#ff5d57", "Accent color of the overlay."],
            ["shader", "number", "55", "0 to 100. 0 turns the header shader off completely."],
            ["enabled", "boolean", "true", "Turn the overlay off without removing the import."],
            ["startOpen", "boolean", "false", "Open the panel on load."],
            ["watchMutations", "boolean", "true", "Watch style/class writes to find JavaScript-driven animation."],
            ["highlight", "boolean", "true", "Outline the element while you hover a finding."],
            ["dense", "boolean", "false", "A more compact panel."],
            ["force", "boolean", "false", "Run even when NODE_ENV is production."],
            ["onReport", "(report) => void", "-", "Called after every scan."],
          ] },
          { t: "p", text: "All of these are also in the Settings tab; changes there are remembered. Shortcut: Alt + Shift + P." },
        ],
      },
    ],
  },
  {
    slug: "checks",
    title: "What it checks",
    group: "Reference",
    lead: "Each check is a measurement, not a guess. Where something cannot be measured in a browser, the docs say so.",
    sections: [
      {
        id: "images",
        title: "Images",
        blocks: [
          { t: "list", items: [
            "One file used in several places: the largest rendered size (times the pixel ratio, capped at 2x) is the reference. The finding says the exact width to export, for example 3840 to 1280 px, and the estimated bytes saved.",
            "Exact bytes come from resource timing; when the browser hides them (cross-origin), perfscope downloads the image to measure it.",
            "Heavy format: JPEG, PNG or GIF above 30 KB is flagged for WebP/AVIF.",
            "The LCP image that is lazy-loaded or has no high priority gets a high-severity finding: fetchpriority=\"high\" (priority in next/image). Other images below the fold get loading=\"lazy\".",
            "No width/height or aspect-ratio: a layout shift risk, with the exact attributes to add.",
            "In the panel, \"Download WebP\" re-encodes the image at the target size in your browser so you can compare the real file size.",
          ] },
        ],
      },
      {
        id: "layout",
        title: "Reflow and repaint",
        blocks: [
          { t: "list", items: [
            "Layout shifts (CLS) are grouped per element with the share each one caused, and the right fix for images, embeds or injected content.",
            "Forced reflow: from Long Animation Frames, the function and file that read layout right after a write, and for how long (Chromium).",
            "Animations running now that change layout properties (width, top, margin…) or paint properties (box-shadow, filter…).",
            "Mutation churn: elements whose style or class is rewritten dozens of times per second from JavaScript.",
            "Large blur or backdrop-filter areas, transition: all, and permanent will-change.",
            "Text reflow: a shift on text right after a web font arrives is reported as a font swap, with the size-adjust fix.",
          ] },
          { t: "note", text: "The browser exposes no counter for repaints. perfscope reports the causes it can measure (animated paint properties, churn, blur area) instead of drawing a number it cannot know." },
        ],
      },
      {
        id: "fonts",
        title: "Fonts",
        blocks: [{ t: "list", items: ["File weight and format (WOFF2 only), total weight and file count.", "font-display on same-origin @font-face rules.", "Late fonts that are not preloaded.", "Declared faces the page never used."] }],
      },
      {
        id: "a11y",
        title: "Accessibility and practice",
        blocks: [
          { t: "list", items: [
            "Images without alt, links and buttons without a name, form fields without a label, iframes without a title, positive tabindex.",
            "Contrast on a sample of the page's text, computed by the Rust core (4.5:1, 3:1 for large text).",
            "Tap targets under 24 by 24 px, heading order, h1, main landmark, lang, zoom blocked in the viewport tag.",
            "DOM size and depth, very wide parents, render-blocking resources, large scripts, third-party origins, missing compression, quirks mode.",
          ] },
        ],
      },
      {
        id: "components",
        title: "Components",
        blocks: [
          { t: "p", text: "With React in development, perfscope reads React's own render timings per commit: self time (children subtracted), render count, the worst render, and why each render happened (props, state or only the parent). Components that re-render with nothing of their own changed are marked, and the slowest five are ranked." },
        ],
      },
    ],
  },
  {
    slug: "limits",
    title: "Limits and roadmap",
    group: "Reference",
    lead: "What it cannot know, said plainly.",
    sections: [
      {
        id: "limits",
        title: "Limits",
        blocks: [
          { t: "list", items: [
            "Forced reflow attribution and long frames need Long Animation Frames (Chromium). Elsewhere the other checks still work.",
            "Cross-origin images and stylesheets hide sizes and rules; perfscope says so instead of guessing.",
            "React durations exist only in development or profiling builds.",
            "The page score covers the vitals a developer can measure locally (LCP, CLS, INP). It is not a Lighthouse run.",
          ] },
        ],
      },
      {
        id: "roadmap",
        title: "Roadmap",
        blocks: [{ t: "list", items: ["Per-route history, so a regression shows up the moment you cause it.", "A Vue and Svelte component probe.", "Export a report to Markdown for pull requests."] }],
      },
    ],
  },
];
