import type { DocPage } from "./types";

const observe: [string, string, string, string][] = [
  ["threshold", "number", "0", "0..1 of the element that must be visible."],
  ["rootMargin", "string", '"0px 0px -10% 0px"', "Fires a little after the element enters."],
  ["once", "boolean", "true", "Stop observing after the first time it enters."],
];

export const motionDocs: DocPage[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    group: "Start here",
    lead: "Install the package, import the stylesheet once, and use an effect in React or in plain JavaScript.",
    sections: [
      {
        id: "install",
        title: "Install",
        blocks: [
          { t: "code", lang: "bash", code: "npm i @moeinmnia/motion" },
          { t: "p", text: "Import the stylesheet once, in your root layout or entry file. It is about 6 KB gzip and holds the hidden and visible states of every effect." },
          { t: "code", lang: "ts", code: 'import "@moeinmnia/motion/styles.css";' },
        ],
      },
      {
        id: "react",
        title: "Use it in React",
        blocks: [
          { t: "p", text: "Every component ships with a `use client` banner, so you can import it from a server component in Next.js without wrapping it." },
          {
            t: "code",
            code: `import { Reveal, SplitText } from "@moeinmnia/motion/react";

export default function Page() {
  return (
    <>
      <SplitText as="h1" variant="mask" by="words">Hello, motion</SplitText>
      <Reveal variant="up" delay={200}><p>Fades in when it enters the viewport.</p></Reveal>
    </>
  );
}`,
          },
        ],
      },
      {
        id: "vanilla",
        title: "Use it without React",
        blocks: [
          { t: "p", text: "Each effect is a function that takes an element and returns a cleanup function." },
          {
            t: "code",
            lang: "ts",
            code: `import { splitText, reveal } from "@moeinmnia/motion/core";

const stopTitle = splitText(document.querySelector("h1")!, { variant: "mask" });
const stopCard = reveal(document.querySelector(".card")!, { variant: "zoom" });

// later: stopTitle?.(); stopCard?.();`,
          },
        ],
      },
      {
        id: "principles",
        title: "Principles",
        blocks: [
          {
            t: "list",
            items: [
              "Progressive enhancement: hidden states exist only when JavaScript runs, so content is never lost without it.",
              "One shared IntersectionObserver for every scroll effect.",
              "Motion is transform and opacity (compositor only); idle cost is zero.",
              "prefers-reduced-motion is honored everywhere and text stays readable by screen readers.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "text",
    title: "Text",
    group: "Effects",
    lead: "Split, roll, type, scramble and fill. Text effects keep the original string for screen readers.",
    sections: [
      {
        id: "split-text",
        title: "SplitText",
        blocks: [
          { t: "p", text: "Splits a string into words or letters and animates them in with a stagger." },
          { t: "code", code: `<SplitText as="h2" by="chars" variant="mask" from="center" step={30}>Built to move</SplitText>` },
          {
            t: "api",
            rows: [
              ["by", '"words" | "chars"', '"words"', "What each animated unit is."],
              ["variant", '"up" | "down" | "fade" | "blur" | "scale" | "rotate" | "mask" | "mask-down"', '"up"', "How a unit enters. mask slides it up from behind a clip."],
              ["from", '"start" | "end" | "center" | "random"', '"start"', "Which unit goes first. random is deterministic, so server and client agree."],
              ["step", "number", "40", "Milliseconds between units."],
              ...observe,
            ],
          },
        ],
      },
      {
        id: "hover-roll",
        title: "HoverRoll",
        blocks: [
          { t: "p", text: "On hover every letter rolls out with a growing delay and the same word, or another one, rolls in. Wrap it in a link and pass `parent` so hovering the whole link triggers it." },
          { t: "code", code: `<a href="/work">\n  <HoverRoll parent="a" to="See projects" effect="slide">Work</HoverRoll>\n</a>` },
          {
            t: "api",
            rows: [
              ["to", "string", "same text", "The text that rolls in."],
              ["direction", '"up" | "down"', '"up"', "Which way the old text leaves."],
              ["effect", '"slide" | "flip" | "blur"', '"slide"', "Shape of the transition."],
              ["by", '"chars" | "words"', '"chars"', "Delay per letter or per word."],
              ["step", "number", "18", "Milliseconds between units."],
              ["from", '"start" | "end" | "center"', '"start"', "Where the delay wave starts."],
              ["parent", "string", "none", "CSS selector of an ancestor that triggers the hover (React)."],
            ],
          },
          { t: "note", text: "The vanilla function takes a `target` element instead of the `parent` selector." },
        ],
      },
      {
        id: "type-loop",
        title: "TypeLoop",
        blocks: [
          { t: "p", text: "A rotating typewriter: types a word, holds it, deletes it and moves on. It sleeps while off-screen and shows the first word with reduced motion." },
          { t: "code", code: `I <TypeLoop words={["design", "build", "ship"]} speed={60} pause={1400} />` },
          {
            t: "api",
            rows: [
              ["words", "string[]", "required", "Words or phrases to cycle."],
              ["speed", "number", "70", "Milliseconds per typed character."],
              ["deleteSpeed", "number", "38", "Milliseconds per deleted character."],
              ["pause", "number", "1400", "How long a finished word stays."],
              ["delay", "number", "0", "Milliseconds before the first word."],
              ["loop", "boolean", "true", "false stops after the last word."],
              ["caret", "boolean", "true", "Blinking caret (styled by CSS)."],
            ],
          },
        ],
      },
      {
        id: "scramble",
        title: "Scramble, Typewriter, ScrollFill",
        blocks: [
          { t: "code", code: `<Scramble trigger="hover" as="a">Contact</Scramble>\n<Typewriter speed={30} delay={400}>Headless and tiny.</Typewriter>\n<ScrollFill as="p">Words light up as you scroll.</ScrollFill>` },
          {
            t: "api",
            rows: [
              ["Scramble.trigger", '"inview" | "hover"', '"inview"', "Run once on entering, or on every hover and focus."],
              ["Scramble.duration", "number", "-", "Milliseconds for the text to resolve."],
              ["Typewriter.speed / delay / caret", "number / number / boolean", "-", "Per-character time, start delay and a blinking caret."],
              ["ScrollFill.start / end", "number", ".85 / .35", "Viewport fractions where the fill starts and completes."],
            ],
          },
        ],
      },
      {
        id: "css-utilities",
        title: "CSS utilities",
        blocks: [
          { t: "list", items: ["`data-blend`: white text that inverts over whatever is behind it.", "`data-text-shimmer`: a gradient sweep through the text; set `--shimmer-from` and `--shimmer-to`."] },
        ],
      },
    ],
  },
  {
    slug: "images",
    title: "Images",
    group: "Effects",
    lead: "Reveal, compare and add depth to images.",
    sections: [
      {
        id: "image-reveal",
        title: "ImageReveal",
        blocks: [
          { t: "p", text: "The image arrives as rectangular slices, one from each side in turn, snaps together, then scales up until it fills its parent. When it finishes, the slices are removed from rendering and the real image takes over." },
          { t: "code", code: `<ImageReveal src="/photo.jpg" alt="A description" strips={7} axis="y" className="aspect-video" />` },
          {
            t: "api",
            rows: [
              ["strips", "number", "7", "Number of slices."],
              ["axis", '"y" | "x"', '"y"', "y: horizontal bands from left and right. x: vertical bands from top and bottom."],
              ["step", "number", "70", "Milliseconds between slices."],
              ["duration", "number", "900", "Milliseconds each slice takes."],
              ["scaleDuration", "number", "1000", "Milliseconds of the final scale-up."],
              ["scaleFrom", "number", "0.6", "Starting scale of the assembled image."],
              ["imgProps", "img attributes", "-", "Extra props for the real img: width, height, sizes, fetchPriority."],
              ...observe,
            ],
          },
          { t: "note", text: "Give the component a size, such as an aspect-ratio class, and the image fills it. For an above-the-fold image, shorten `duration` so the final size paints early." },
        ],
      },
      {
        id: "compare-slider",
        title: "CompareSlider",
        blocks: [
          { t: "code", code: `<CompareSlider initial={50} before={<img … />} after={<img … />} />` },
          { t: "p", text: "Drag the handle, or use the arrow keys when it is focused. Theme it with `--compare-color` and `--compare-grip-bg`." },
        ],
      },
      {
        id: "parallax",
        title: "Parallax",
        blocks: [
          { t: "code", code: `<Parallax speed={0.25}><img … /></Parallax>` },
          {
            t: "api",
            rows: [
              ["speed", "number", "-", "0.1 moves 10% of the distance from the viewport center; negative goes the other way."],
              ["axis", '"x" | "y"', '"y"', "Direction of the movement."],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "scroll",
    title: "Scroll",
    group: "Effects",
    lead: "Effects driven by entering the viewport or by scroll progress.",
    sections: [
      {
        id: "reveal",
        title: "Reveal and Stagger",
        blocks: [
          { t: "code", code: `<Stagger variant="zoom" step={90} className="grid grid-cols-3 gap-4">\n  <Card /><Card /><Card />\n</Stagger>` },
          {
            t: "api",
            rows: [
              ["variant", "up | down | left | right | zoom | blur | flip | rotate | clip-left …", '"up"', "Twelve entrance styles."],
              ["delay", "number", "0", "Milliseconds before it starts."],
              ["duration", "number", "-", "Milliseconds of the transition."],
              ...observe,
            ],
          },
        ],
      },
      {
        id: "count-up",
        title: "CountUp",
        blocks: [
          { t: "code", code: `<CountUp to={12840} suffix="+" />` },
          {
            t: "api",
            rows: [
              ["to", "number", "required", "Final value."],
              ["from", "number", "0", "Start value."],
              ["duration", "number", "2000", "Milliseconds."],
              ["decimals", "number", "0", "Decimal places."],
              ["locale", "string", "-", "Pass it explicitly in SSR apps to avoid hydration mismatch."],
              ["prefix / suffix", "string", "-", "Text around the number."],
            ],
          },
        ],
      },
      {
        id: "draw-marquee",
        title: "Draw, Marquee, Rail",
        blocks: [
          { t: "code", code: `<Draw><svg viewBox="0 0 220 120"><path d="…" /></svg></Draw>\n<Marquee speed={60} gap={32}>{items}</Marquee>\n<Rail overlay={progressUi}>{cards}</Rail>` },
          {
            t: "api",
            rows: [
              ["Marquee.speed", "number", "-", "Pixels per second."],
              ["Marquee.direction", '"left" | "right"', '"left"', "Which way it moves."],
              ["Marquee.pauseOnHover", "boolean", "true", "Pause while hovered."],
              ["Marquee.gap", "number", "-", "Pixels between items."],
            ],
          },
          { t: "note", text: "Rail is a pinned horizontal scroller. It writes `--progress` (0 to 1) so you can build a progress UI in plain CSS." },
        ],
      },
    ],
  },
  {
    slug: "pointer",
    title: "Pointer",
    group: "Effects",
    lead: "Cursors and effects that react to the mouse, touch and springs.",
    sections: [
      {
        id: "cursor",
        title: "Cursor",
        blocks: [
          { t: "p", text: "A spring-smoothed custom cursor with five looks. Render it once in your layout. It is hidden on touch screens and with reduced motion." },
          { t: "code", code: `<Cursor variant="label" />\n\n<a data-cursor-label="View" href="/case">Case study</a>\n<div data-cursor-style="blend">Inverts what is under it</div>` },
          {
            t: "api",
            rows: [
              ["variant", '"dot" | "blend" | "ring" | "dual" | "label"', '"dot"', "dot grows over links; blend inverts what is below it; ring is hollow; dual adds an instant dot; label shows text."],
              ["stiffness / damping", "number", "300 / 28", "Spring feel."],
              ["hoverSelector", "string", "links, buttons…", "Elements that make the cursor grow."],
              ["hideNative", "boolean", "false", "Hide the system cursor while active."],
            ],
          },
          { t: "list", items: ["`data-cursor-label` on any element: the text of the label variant.", "`data-cursor-style` on any element: switches the variant while hovered.", "Theme with `--cursor-size`, `--cursor-color`, `--cursor-bg`."] },
        ],
      },
      {
        id: "magnetic-ripple",
        title: "Magnetic, Ripple, Tilt, Spotlight",
        blocks: [
          { t: "code", code: `<Magnetic><button>Buy</button></Magnetic>\n<Ripple as="button" className="btn">Click</Ripple>\n<Tilt max={10}><Card /></Tilt>\n<Spotlight selector=".card" className="grid"><div className="card" /></Spotlight>` },
          { t: "p", text: "Spotlight draws one glow that spans a whole grid of cards: set `selector` to the cards and theme it with `--spot-size` and `--spot-color`." },
        ],
      },
      {
        id: "drag-spring",
        title: "Drag and spring",
        blocks: [
          { t: "code", lang: "ts", code: `import { spring } from "@moeinmnia/motion/core";\n\nconst s = spring([0, 0], ([x, y]) => {\n  el.style.translate = \`\${x}px \${y}px\`;\n}, { stiffness: 200, damping: 18 });\n\ns.set([120, 40]); // sleeps when it settles` },
          {
            t: "api",
            rows: [
              ["stiffness", "number", "-", "Spring tension."],
              ["damping", "number", "-", "Friction."],
              ["mass", "number", "1", "Weight."],
              ["precision", "number", "-", "Rest threshold."],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "ui-and-3d",
    title: "UI and 3D (CSS)",
    group: "Effects",
    lead: "Small interface pieces and CSS-only 3D.",
    sections: [
      {
        id: "ui",
        title: "Accordion, tabs, dock",
        blocks: [
          { t: "code", code: `<Collapse open={open}><p>Answer</p></Collapse>\n\n<MorphTabs>\n  <button data-active="true">Prod</button>\n  <button data-active="false">Dev</button>\n</MorphTabs>\n\n<FloatingDock maxScale={1.8}>\n  <button data-dock-item>B</button>\n</FloatingDock>` },
          { t: "list", items: ["`Collapse` animates `grid-template-rows` from 0fr to 1fr, so nothing is measured in JavaScript.", "`MorphTabs` slides one indicator under the child marked `data-active=\"true\"`; color it with `--morph-color`.", "`FloatingDock` items need `data-dock-item`; options are `maxScale` and `radius`.", "`ScrollVelocity` skews a block with scroll speed (`maxSkew`)."] },
        ],
      },
      {
        id: "css3d",
        title: "GyroCard3D, Carousel3D, Cube",
        blocks: [
          { t: "code", code: `<GyroCard3D maxTilt={15}>\n  <div data-gyro3d-layer="" style={{ "--z": "48px" }}>Spatial UI</div>\n</GyroCard3D>\n\n<Carousel3D radius={250} autoSpeed={14}>{cards}</Carousel3D>` },
          { t: "p", text: "These use CSS 3D transforms, not WebGL, so they cost almost nothing and work everywhere." },
        ],
      },
    ],
  },
  {
    slug: "page-transitions",
    title: "Page transitions",
    group: "Effects",
    lead: "Animate the move from one route to the next with the View Transitions API: no JavaScript per frame.",
    sections: [
      {
        id: "setup",
        title: "One hook, every link",
        blocks: [
          { t: "p", text: "Mount `usePageLinks` once, near the root, and hand it your router's `push`. Every same-origin link then runs inside a page transition. Modified clicks, new tabs, downloads and hash-only links are left alone." },
          {
            t: "code",
            code: `"use client";
import { useRouter } from "next/navigation";
import { usePageLinks } from "@moeinmnia/motion/react";

export function PageTransitions() {
  const router = useRouter();
  usePageLinks({ navigate: (href) => router.push(href), variant: "curtain", duration: 700 });
  return null;
}`,
          },
          { t: "note", text: "Browsers without View Transitions, and visitors with reduced motion, get a plain instant navigation. Nothing breaks." },
        ],
      },
      {
        id: "variants",
        title: "Variants",
        blocks: [
          { t: "api", rows: [
            ["fade", "variant", "default", "Cross-fade with a small lift."],
            ["slide / slide-back", "variant", "-", "Old page leaves left, new arrives from the right; `slide-back` reverses it."],
            ["curtain", "variant", "-", "The new page is wiped in from the top."],
            ["circle", "variant", "-", "The new page opens as a circle from the click point."],
            ["split", "variant", "-", "The new page opens from the center line."],
            ["blinds", "variant", "-", "Vertical blinds open across the screen."],
            ["zoom", "variant", "-", "Soft scale and blur."],
            ["none", "variant", "-", "Plain navigation."],
          ] },
        ],
      },
      {
        id: "by-route",
        title: "Let the route choose the effect",
        blocks: [
          { t: "p", text: "`variant` can be a function of `(from, to)`, so the animation says where you are going. This site uses a circle between home and a package, a split between packages, a curtain between overview and docs, and a slide between docs pages." },
          {
            t: "code",
            code: `usePageLinks({
  navigate: (href) => router.push(href),
  variant: (from, to) => {
    if (to === "/" || from === "/") return "circle";
    if (to.startsWith("/docs") && from.startsWith("/docs")) return to.length >= from.length ? "slide" : "slide-back";
    return "fade";
  },
});`,
          },
        ],
      },
      {
        id: "vanilla",
        title: "Without React",
        blocks: [
          {
            t: "code",
            lang: "ts",
            code: `import { pageLinks, pageTransition } from "@moeinmnia/motion/core";

// every link, with any client router
const stop = pageLinks({ navigate: (href) => router.push(href), variant: "split" });

// or a single update (a state flush, a DOM swap)
await pageTransition(() => render(next), { variant: "circle", origin: { x: 120, y: 80 } });`,
          },
        ],
      },
    ],
  },
  {
    slug: "theming",
    title: "Theming and accessibility",
    group: "Guides",
    lead: "Every color and size is a CSS variable; accessibility is the default.",
    sections: [
      {
        id: "variables",
        title: "CSS variables",
        blocks: [
          { t: "list", items: ["Spotlight: `--spot-size`, `--spot-color`.", "Ripple: `--ripple-color`.", "Cursor: `--cursor-size`, `--cursor-color`, `--cursor-bg`.", "Rail: `--rail-gap`, `--rail-pad`.", "Text: `--roll-step`, `--roll-dur`, `--shimmer-from`, `--shimmer-to`.", "Image reveal: `--ir-step`, `--ir-dur`, `--ir-scale-dur`, `--ir-from`.", "Compare and tabs: `--compare-color`, `--compare-grip-bg`, `--morph-color`."] },
        ],
      },
      {
        id: "a11y",
        title: "Accessibility",
        blocks: [
          { t: "list", items: ["`prefers-reduced-motion`: transitions are turned off and every final state is reachable.", "Split and rolled text keeps the original string in a visually-hidden node; the animated copy is `aria-hidden`.", "Decorative effects (cursor, canvases) are `aria-hidden`.", "Without JavaScript nothing is hidden, so content never disappears."] },
        ],
      },
    ],
  },
];
