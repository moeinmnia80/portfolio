export type Category = "text" | "image" | "scroll" | "pointer" | "css3d" | "ui";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "text", label: "Text" },
  { id: "image", label: "Image" },
  { id: "scroll", label: "Scroll" },
  { id: "pointer", label: "Pointer" },
  { id: "css3d", label: "3D (CSS)" },
  { id: "ui", label: "UI" },
];

export type Entry = {
  id: string;
  category: Category;
  title: string;
  primitive: string;
  usage: string;
  code: string;
};

/**
 * One entry per live demo. The demo component with the same `id` lives in demos.tsx.
 * To add an effect: add it here, add its demo there. That is all.
 */
export const entries: Entry[] = [
  {
    id: "split-text",
    category: "text",
    title: "Split text: 8 variants, 4 orders",
    primitive: "<SplitText />",
    usage: "Words or letters enter with a stagger. `mask` is the classic headline reveal; `from` picks which unit goes first.",
    code: `import { SplitText } from "@moeinmnia/motion/react";

<SplitText as="h2" by="chars" variant="mask" from="center" step={30}>
  Built to move
</SplitText>`,
  },
  {
    id: "hover-roll",
    category: "text",
    title: "Hover roll",
    primitive: "<HoverRoll />",
    usage: "Every letter rolls out with a growing delay and the same word, or another one, rolls in. Wrap a link and pass `parent`.",
    code: `import { HoverRoll } from "@moeinmnia/motion/react";

<a href="/work">
  <HoverRoll parent="a" to="See projects" effect="slide" direction="up">
    Work
  </HoverRoll>
</a>`,
  },
  {
    id: "type-loop",
    category: "text",
    title: "Rotating typewriter",
    primitive: "<TypeLoop />",
    usage: "Types a word, holds it, deletes it, moves on. It sleeps while off-screen and shows the first word with reduced motion.",
    code: `import { TypeLoop } from "@moeinmnia/motion/react";

I <TypeLoop words={["design", "build", "ship"]} speed={60} pause={1400} />`,
  },
  {
    id: "scramble",
    category: "text",
    title: "Scramble and typewriter",
    primitive: "<Scramble /> <Typewriter />",
    usage: "Cipher text that resolves on hover or on enter, and a classic typewriter with a caret.",
    code: `<Scramble trigger="hover" as="a">Contact</Scramble>
<Typewriter speed={30} delay={400}>Headless and tiny.</Typewriter>`,
  },
  {
    id: "scroll-fill",
    category: "text",
    title: "Scroll-linked word fill",
    primitive: "<ScrollFill />",
    usage: "Words light up as the paragraph crosses the viewport. Pure CSS once the progress variable is written.",
    code: `<ScrollFill as="p" className="text-4xl font-semibold">
  Words light up as you scroll.
</ScrollFill>`,
  },
  {
    id: "text-utils",
    category: "text",
    title: "Blend and shimmer text",
    primitive: "data-blend / data-text-shimmer",
    usage: "Two CSS-only utilities: text that inverts over whatever is behind it, and a gradient sweep.",
    code: `<h3 data-blend>Blends with the background</h3>
<h3 data-text-shimmer style={{ "--shimmer-to": "var(--accent)" }}>
  Shimmer
</h3>`,
  },
  {
    id: "image-reveal",
    category: "image",
    title: "Image slice reveal",
    primitive: "<ImageReveal />",
    usage: "Slices arrive alternately from both sides, snap together, then the image scales up to its parent. Finished = zero cost.",
    code: `import { ImageReveal } from "@moeinmnia/motion/react";

<ImageReveal
  src="/photo.jpg"
  alt="A description"
  strips={7}
  axis="y"
  className="aspect-video"
/>`,
  },
  {
    id: "compare",
    category: "image",
    title: "Before / after slider",
    primitive: "<CompareSlider />",
    usage: "Drag the handle, or use the arrow keys when it is focused.",
    code: `<CompareSlider initial={50} before={<img … />} after={<img … />} />`,
  },
  {
    id: "parallax",
    category: "image",
    title: "Parallax",
    primitive: "<Parallax />",
    usage: "Depth that only runs while the element is in view. Uses `translate`, so it composes with `rotate` and `scale`.",
    code: `<Parallax speed={0.25}><img … /></Parallax>`,
  },
  {
    id: "reveal",
    category: "scroll",
    title: "Reveal and stagger",
    primitive: "<Stagger /> <Reveal />",
    usage: "Twelve variants on one shared IntersectionObserver. Hidden states only exist when JavaScript runs.",
    code: `<Stagger variant="zoom" step={90} className="grid grid-cols-3 gap-4">
  <Card /><Card /><Card />
</Stagger>`,
  },
  {
    id: "count-up",
    category: "scroll",
    title: "Count up",
    primitive: "<CountUp />",
    usage: "Numbers count when they enter. `locale` keeps server and client output identical.",
    code: `<CountUp to={12840} suffix="+" />`,
  },
  {
    id: "draw",
    category: "scroll",
    title: "SVG draw",
    primitive: "<Draw />",
    usage: "Strokes of an inline SVG draw in when visible.",
    code: `<Draw><svg viewBox="0 0 220 120"><path d="…" /></svg></Draw>`,
  },
  {
    id: "marquee",
    category: "scroll",
    title: "Marquee",
    primitive: "<Marquee />",
    usage: "Infinite ticker, pauses on hover, honors reduced motion.",
    code: `<Marquee speed={60} gap={32}>{logos}</Marquee>`,
  },
  {
    id: "cursor",
    category: "pointer",
    title: "Cursor lab: 5 looks",
    primitive: "<Cursor />",
    usage: "dot, blend, ring, dual and label. Any element switches the look with `data-cursor-style` or shows text with `data-cursor-label`.",
    code: `import { Cursor } from "@moeinmnia/motion/react";

<Cursor variant="label" />

<a data-cursor-label="View" href="/case">Case study</a>
<div data-cursor-style="blend">Inverts what is under it</div>`,
  },
  {
    id: "magnetic",
    category: "pointer",
    title: "Magnetic and ripple",
    primitive: "<Magnetic /> <Ripple />",
    usage: "A spring pulls the element toward the pointer; a ripple expands from the click point.",
    code: `<Magnetic><button>Buy</button></Magnetic>
<Ripple as="button" color="#000" className="btn">Click</Ripple>`,
  },
  {
    id: "tilt",
    category: "pointer",
    title: "Tilt and spotlight",
    primitive: "<Tilt /> <Spotlight />",
    usage: "Perspective tilt that follows the pointer, and one glow that spans a whole grid of cards.",
    code: `<Tilt max={10}><Card /></Tilt>

<Spotlight selector=".card" className="grid grid-cols-3">
  <div className="card" />
</Spotlight>`,
  },
  {
    id: "drag",
    category: "pointer",
    title: "Drag with a spring release",
    primitive: "<Drag />",
    usage: "Throw it or let it snap back. It only uses `translate`.",
    code: `<Drag snap={false} throwFactor={0.2}><Card /></Drag>`,
  },
  {
    id: "spring",
    category: "pointer",
    title: "Spring playground",
    primitive: "spring()",
    usage: "A 40-line damped spring that runs a frame loop only while moving. Click the stage and tune it.",
    code: `import { spring } from "@moeinmnia/motion/core";

const s = spring([0, 0], ([x, y]) => {
  el.style.translate = \`\${x}px \${y}px\`;
}, { stiffness: 200, damping: 18 });

s.set([120, 40]); // sleeps when it settles`,
  },
  {
    id: "gyro",
    category: "css3d",
    title: "Depth cards",
    primitive: "<GyroCard3D />",
    usage: "Perspective tilt with true Z-layers and a specular glare. Hover or move across a card.",
    code: `<GyroCard3D maxTilt={15}>
  <div data-gyro3d-layer="" style={{ "--z": "48px" }}>Spatial UI</div>
</GyroCard3D>`,
  },
  {
    id: "carousel3d",
    category: "css3d",
    title: "Cylinder ring and cube",
    primitive: "<Carousel3D /> <Cube3D />",
    usage: "An inertia-driven 3D carousel and a six-face CSS cube you can spin.",
    code: `<Carousel3D radius={250} autoSpeed={14}>{cards}</Carousel3D>
<Cube3D size={170}>{sixFaces}</Cube3D>`,
  },
  {
    id: "collapse",
    category: "ui",
    title: "Accordion",
    primitive: "<Collapse />",
    usage: "Animates grid-template-rows from 0fr to 1fr: smooth, no height measuring.",
    code: `<button aria-expanded={open} onClick={toggle}>Question</button>
<Collapse open={open}><p>Answer</p></Collapse>`,
  },
  {
    id: "tabs",
    category: "ui",
    title: "Morphing tabs",
    primitive: "<MorphTabs />",
    usage: "A single indicator slides and resizes to the active tab.",
    code: `<MorphTabs>
  <button data-active="true">Prod</button>
  <button data-active="false">Dev</button>
</MorphTabs>`,
  },
  {
    id: "dock",
    category: "ui",
    title: "Floating dock",
    primitive: "<FloatingDock />",
    usage: "Items grow with proximity to the pointer.",
    code: `<FloatingDock maxScale={1.8}>{buttons}</FloatingDock>`,
  },
  {
    id: "shimmer",
    category: "ui",
    title: "Shimmer and velocity skew",
    primitive: "<Shimmer /> <ScrollVelocity />",
    usage: "A skeleton placeholder, and a block that skews with scroll speed.",
    code: `<Shimmer className="h-8 w-full" />
<ScrollVelocity maxSkew={4}><h2>Skews while you scroll</h2></ScrollVelocity>`,
  },
];
