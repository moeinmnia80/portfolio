import { iconStats } from "../packages/icon-stats.generated";

import type { DocPage } from "./types";

export const iconDocs: DocPage[] = [
  /* ------------------------------------------------------------------ Start here */
  {
    slug: "introduction",
    title: "Introduction",
    group: "Start here",
    lead: "@moeinmnia/icon is a set of React icons in six styles. Each icon is a small component, and you can also copy single icons into your own repository.",
    sections: [
      {
        id: "what",
        title: "What it is",
        blocks: [
          { t: "p", text: "Every icon is generated from one Figma file, so a name means the same shape in every style. An icon is a `forwardRef` component that renders an `<svg>` in a 24 by 24 grid and takes its color from `currentColor`." },
          { t: "list", items: [
            "Six styles, each with its own entry point: `linear`, `bold`, `outline`, `twotone`, `bulk` and `broken`.",
            "Tree-shakable. Every icon is marked pure and the package declares `sideEffects: false`, so an icon you do not import is not in your bundle.",
            "No hooks and no `use client`, so icons render inside React Server Components as plain SVG.",
            "Typed. Every export is an `IconComponent` with `IconProps`, which extend the props of an `<svg>`.",
            "A CLI copies the icons you pick into your own codebase. After that the package is optional.",
          ] },
          { t: "note", text: `The catalog holds ${iconStats.icons} icon${iconStats.icons === 1 ? "" : "s"} at the moment, in ${iconStats.styles.join(", ")}. The other style entry points ship with the package but stay empty until those styles are published. The icon browser and every count on this site are read from the catalog that ships with the package, so they follow each release.` },
        ],
      },
      {
        id: "see",
        title: "See it",
        blocks: [
          { t: "p", text: "The same two icons in every style. This block is a server component, so these arrive as plain SVG with no client JavaScript." },
          { t: "widget", id: "icon-styles" },
          { t: "p", text: "Open the icon browser (last item of the sidebar) to search the whole set." },
        ],
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    group: "Start here",
    lead: "Install the package, import an icon from the style you want. The root entry does not export icons.",
    sections: [
      {
        id: "requirements",
        title: "Requirements",
        blocks: [
          { t: "list", items: [
            "React 18.2 or newer (a peer dependency; React 19 works).",
            "Node 18.17 or newer for the CLI. The components themselves run anywhere React runs.",
            "TypeScript is optional. Types ship with the package.",
          ] },
        ],
      },
      {
        id: "install",
        title: "Install",
        blocks: [
          { t: "code", lang: "bash", code: "npm i @moeinmnia/icon\n# or\npnpm add @moeinmnia/icon\nyarn add @moeinmnia/icon" },
          { t: "p", text: "There are no runtime dependencies. If you would rather not depend on the package at all, copy icons with the CLI instead: see the Copy-in CLI page." },
        ],
      },
      {
        id: "import",
        title: "Import an icon",
        blocks: [
          { t: "p", text: "The style is part of the import path. The same name exists in every style." },
          { t: "code", code: `import { Heart } from "@moeinmnia/icon/bold";\nimport { Heart as HeartLinear } from "@moeinmnia/icon/linear";\n\nexport function Like() {\n  return (\n    <button type="button">\n      <Heart /> Like\n    </button>\n  );\n}` },
          { t: "note", text: "`import { Heart } from \"@moeinmnia/icon\"` does not work. The root entry exports only the `icon()` factory and the types. Icons live in the six subpaths." },
          { t: "p", text: "Export names are PascalCase versions of the icon name (`arrow-left` becomes `ArrowLeft`). A name that would start with a digit gets an `Icon` prefix (`3d-cube` becomes `Icon3dCube`)." },
        ],
      },
      {
        id: "exports",
        title: "Entry points",
        blocks: [
          { t: "api", head: ["Path", "", "", "What it is"], caption: "Package entry points", rows: [
            ["@moeinmnia/icon", "", "", "The `icon()` factory and the types. No icons."],
            ["@moeinmnia/icon/linear", "", "", "Linear icons."],
            ["@moeinmnia/icon/bold", "", "", "Bold icons."],
            ["@moeinmnia/icon/outline", "", "", "Outline icons."],
            ["@moeinmnia/icon/twotone", "", "", "Two tone icons."],
            ["@moeinmnia/icon/bulk", "", "", "Bulk icons."],
            ["@moeinmnia/icon/broken", "", "", "Broken icons."],
            ["@moeinmnia/icon/catalog.json", "", "", "The list of every icon: slug, component name and category, per style."],
          ] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Guides */
  {
    slug: "styles",
    title: "Styles",
    group: "Guides",
    lead: "Six looks drawn from the same set. Pick one per product, or mix them on purpose.",
    sections: [
      {
        id: "overview",
        title: "The six styles",
        blocks: [
          { t: "widget", id: "icon-styles" },
        ],
      },
      {
        id: "paint",
        title: "Stroked and filled",
        blocks: [
          { t: "p", text: "Three styles are stroked (`linear`, `twotone`, `broken`): the `<svg>` carries `fill=\"none\"` and a stroke, and `strokeWidth` changes the line weight. The other three (`bold`, `outline`, `bulk`) are filled shapes, so `strokeWidth` has no effect on them." },
          { t: "p", text: "`twotone` and `bulk` keep a second layer at reduced opacity. Each path remembers its own opacity and paint mode, so those layers survive exactly as designed." },
        ],
      },
      {
        id: "choose",
        title: "Choosing and mixing",
        blocks: [
          { t: "list", items: [
            "Use one style for the resting state of your interface, and a heavier one for the active state: `linear` for a button, `bold` once it is on.",
            "Names are shared, so swapping a style is a change of import path only.",
            "Alias on import when you use two styles in one file: `import { Heart as HeartBold } from \"@moeinmnia/icon/bold\"`.",
          ] },
          { t: "code", code: `import { Heart } from "@moeinmnia/icon/linear";\nimport { Heart as HeartActive } from "@moeinmnia/icon/bold";\n\nconst Icon = liked ? HeartActive : Heart;\n\n<Icon size={20} />` },
        ],
      },
    ],
  },
  {
    slug: "customizing",
    title: "Size, color and stroke",
    group: "Guides",
    lead: "Everything is a prop or CSS. The playground shows the JSX that produces what you see.",
    sections: [
      {
        id: "playground",
        title: "Playground",
        blocks: [
          { t: "widget", id: "icon-playground" },
        ],
      },
      {
        id: "size",
        title: "Size",
        blocks: [
          { t: "p", text: "`size` sets both `width` and `height`. A number is pixels (default `24`); a string is passed through, so `\"1.25em\"` makes an icon scale with the surrounding text." },
          { t: "code", code: `<Heart size={16} />\n<Heart size="1.25em" />` },
        ],
      },
      {
        id: "color",
        title: "Color",
        blocks: [
          { t: "p", text: "Icons draw with `currentColor`, so they follow the text color of their parent. Set it with CSS, with a Tailwind `text-*` class or with the `color` prop. In dark mode nothing extra is needed." },
          { t: "code", code: `<p className="text-sky-600"><Heart /> follows the text</p>\n<Heart className="text-rose-500" />\n<Heart color="#f43f5e" />` },
        ],
      },
      {
        id: "stroke",
        title: "Stroke width",
        blocks: [
          { t: "p", text: "`strokeWidth` (default `1.5`) applies to the stroked styles. Thicker strokes read better at small sizes: at 16px try `2`." },
          { t: "code", code: `import { Camera } from "@moeinmnia/icon/linear";\n\n<Camera size={16} strokeWidth={2} />` },
        ],
      },
      {
        id: "svg",
        title: "Anything else",
        blocks: [
          { t: "p", text: "Other props go to the `<svg>`: `className`, `style`, `onClick`, `data-*`, and a `ref` (the component is a `forwardRef`)." },
        ],
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility and RTL",
    group: "Guides",
    lead: "Decorative by default, labelled when you give it a name, and flippable for right-to-left layouts.",
    sections: [
      {
        id: "decorative",
        title: "Decorative icons",
        blocks: [
          { t: "p", text: "With no name, an icon renders `aria-hidden=\"true\"` and `focusable=\"false\"`, so assistive technology skips it. That is right when the icon sits next to text that already says the same thing." },
          { t: "code", code: `<button type="button">\n  <Heart /> Like\n</button>` },
        ],
      },
      {
        id: "labelled",
        title: "Icons that carry meaning",
        blocks: [
          { t: "p", text: "Pass `title` and the icon becomes `role=\"img\"` with a `<title>` child. `aria-label` and `aria-labelledby` also make it an image and drop `aria-hidden`." },
          { t: "code", code: `<Camera title="Take a photo" />\n<Camera aria-label="Take a photo" />` },
          { t: "p", text: "For an icon-only button, label the button, and keep the icon decorative:" },
          { t: "code", code: `<button type="button" aria-label="Take a photo">\n  <Camera />\n</button>` },
          { t: "note", text: "Label either the button or the icon, not both: a button with a labelled icon inside it announces the name twice." },
        ],
      },
      {
        id: "rtl",
        title: "Right to left",
        blocks: [
          { t: "p", text: "`mirror` flips an icon horizontally with `transform: scaleX(-1)`. Use it on icons that point somewhere (arrows, chevrons, back buttons) when the layout is right to left. Icons that do not have a direction, like a heart, stay as they are." },
          { t: "p", text: "For example, with an arrow icon:" },
          { t: "code", code: `<ArrowLeft mirror={dir === "rtl"} />` },
          { t: "note", text: "The icon browser lists what exists in the current release. `mirror` works the same on every icon." },
          { t: "p", text: "A `style` you pass is merged with the flip, and your own `transform` wins if you set one." },
        ],
      },
    ],
  },
  {
    slug: "cli",
    title: "Copy-in CLI",
    group: "Guides",
    lead: "Copy only the icons you use into your repository, shadcn-style, and own them.",
    sections: [
      {
        id: "builder",
        title: "Build a command",
        blocks: [
          { t: "p", text: "Pick icons and styles; the command and the files it writes update as you go." },
          { t: "widget", id: "icon-cli" },
        ],
      },
      {
        id: "add",
        title: "add",
        blocks: [
          { t: "code", lang: "bash", code: "npx @moeinmnia/icon add heart camera --style=bold --out=src/components/icons" },
          { t: "p", text: "Writes one small `.ts` file per icon and style, a barrel `index.ts` per style, and a single `icon-base.ts`, the same runtime the package uses. Your code then imports from your own folder:" },
          { t: "code", code: `import { Heart } from "./components/icons/bold";` },
          { t: "api", head: ["Flag", "", "Default", "What it does"], caption: "add flags", rows: [
            ["--style", "", "linear", "One style, a comma list (`bold,linear`) or `all`."],
            ["--out", "", "src/components/icons", "Folder to write into, created if missing."],
            ["--force", "", "off", "Overwrite files that already exist (and `icon-base.ts`). Without it, existing files are kept."],
          ] },
          { t: "note", text: "`--name=value` works in every release; newer ones also accept `--name value`, and reject a flag they do not know instead of ignoring it. An unknown icon is reported with close matches, and the exit code is 1 if any icon was not found." },
          { t: "note", text: "The copied files still import `react`. What you drop is the dependency on `@moeinmnia/icon`. Newer releases of the CLI read plain JSON instead of loading the package's React code, so it runs without React installed and executes nothing from the package." },
        ],
      },
      {
        id: "find",
        title: "list, search and styles",
        blocks: [
          { t: "code", lang: "bash", code: "npx @moeinmnia/icon search wallet           # across every style\nnpx @moeinmnia/icon list --style=bulk --category=Money\nnpx @moeinmnia/icon styles                  # styles and how many icons each has" },
          { t: "p", text: "`search` matches the icon name and the category, the same way the icon browser does. `list` prints slug, component name and category." },
        ],
      },
      {
        id: "when",
        title: "Package or copy?",
        blocks: [
          { t: "list", items: [
            "Import from the package when you want updates with a version bump and use many icons.",
            "Copy in when you use a handful of icons, want them to be part of your codebase, or need to edit one.",
          ] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Reference */
  {
    slug: "api",
    title: "API reference",
    group: "Reference",
    lead: "The props of an icon, what every export carries, and the factory.",
    sections: [
      {
        id: "props",
        title: "IconProps",
        blocks: [
          { t: "api", caption: "Icon props", rows: [
            ["size", "number | string", "24", "Width and height."],
            ["color", "string", "currentColor", "Any CSS color. Sets the SVG's `color`, which `currentColor` reads."],
            ["strokeWidth", "number | string", "1.5", "Line weight of stroked styles (linear, twotone, broken)."],
            ["title", "string", "", "Accessible name. Adds `role=\"img\"` and a `<title>`; otherwise the icon is `aria-hidden`."],
            ["mirror", "boolean", "false", "Flips horizontally. Use it for directional icons in right-to-left layouts."],
            ["...svgProps", "SVGProps<SVGSVGElement>", "", "Everything else is passed to the `<svg>` (without `children`)."],
            ["ref", "Ref<SVGSVGElement>", "", "Forwarded to the `<svg>`."],
          ] },
        ],
      },
      {
        id: "component",
        title: "IconComponent",
        blocks: [
          { t: "p", text: "Every export is an `IconComponent`: a `forwardRef` component with one extra property, `iconData`, the description it was built from." },
          { t: "code", code: `import { Heart } from "@moeinmnia/icon/linear";\n\nHeart.displayName;      // "Heart"\nHeart.iconData.style;   // "linear"\nHeart.iconData.nodes;   // [["M12.62 20.81C12.28 20.93…"]]` },
        ],
      },
      {
        id: "factory",
        title: "icon()",
        blocks: [
          { t: "p", text: "The root entry exports the factory the generated files use. You only need it to define your own icons in the same format." },
          { t: "code", code: `import { icon } from "@moeinmnia/icon";\n\nexport const Dot = icon("Dot", "bold", [["M12 8a4 4 0 100 8 4 4 0 000-8z"]]);` },
          { t: "api", head: ["Argument", "Type", "", "What it is"], caption: "icon() arguments", rows: [
            ["name", "string", "", "Used as the component's `displayName`."],
            ["style", "IconStyle", "", "One of the six style ids. It decides whether the root is stroked or filled."],
            ["nodes", "PathNode[] | string", "", "The paths (see How icons are stored), or raw SVG inner markup."],
            ["viewBox", "[x, y, size]", "", "Only for artwork that is not a 24 by 24 square."],
          ] },
        ],
      },
      {
        id: "types",
        title: "Types",
        blocks: [
          { t: "p", text: "The root entry exports `IconComponent`, `IconData`, `IconProps`, `IconStyle`, `PathExtra`, `PathNode` and `ViewBox`." },
          { t: "code", code: `import type { IconProps, IconStyle } from "@moeinmnia/icon";\n\ntype ButtonIconProps = Pick<IconProps, "size" | "title">;` },
        ],
      },
      {
        id: "catalog",
        title: "catalog.json",
        blocks: [
          { t: "p", text: "The list of icons per style, useful for building your own picker or search. Entries have the same shape in every style." },
          { t: "code", lang: "json", code: `{\n  "version": 1,\n  "styles": {\n    "linear": [{ "slug": "camera", "name": "Camera", "category": "Misc" }],\n    "bold": [{ "slug": "camera", "name": "Camera", "category": "Misc" }]\n  }\n}` },
          { t: "code", code: `import catalog from "@moeinmnia/icon/catalog.json";` },
        ],
      },
    ],
  },
  {
    slug: "data-format",
    title: "How icons are stored",
    group: "Reference",
    lead: "Plain data, not markup: a list of paths with the few things that differ from the style's default.",
    sections: [
      {
        id: "nodes",
        title: "Path nodes",
        blocks: [
          { t: "p", text: "An icon is a list of nodes, `[d, opacity?, extra?]`. The runtime turns each node into a `<path>`." },
          { t: "code", code: `export const Camera = /*#__PURE__*/ icon("Camera", "bulk", [\n  ["M6.76 22H17.24…", 0.4],   // translucent layer\n  ["M13.5 8.75H10.5…"],       // solid layer\n]);` },
          { t: "p", text: "The `/*#__PURE__*/` comment is what lets a bundler remove an unused icon." },
        ],
      },
      {
        id: "extra",
        title: "Per-path overrides",
        blocks: [
          { t: "p", text: "The third item exists only when a path differs from the style default, which keeps files small." },
          { t: "api", head: ["Key", "Values", "", "Meaning"], caption: "PathExtra", rows: [
            ["m", "s | f | b", "", "Paint mode: stroke, fill or both."],
            ["w", "number", "", "Stroke width of this path."],
            ["c", "butt | round | square", "", "Stroke linecap."],
            ["j", "miter | round | bevel", "", "Stroke linejoin."],
            ["r", "1", "", "`fill-rule: evenodd`."],
          ] },
        ],
      },
      {
        id: "viewbox",
        title: "ViewBox and raw markup",
        blocks: [
          { t: "list", items: [
            "Artwork that is not 24 by 24 is centered on the grid, never stretched. Its `viewBox` is stored as `[x, y, size]`.",
            "Artwork that cannot be written as plain paths (gradients, masks, transforms) is kept as raw SVG markup instead of being dropped. The generator lists these in `data/generate-report.json`.",
            "Raw markup is rendered with `dangerouslySetInnerHTML` in your app, so the generator only lets a short allow-list of SVG elements and attributes through, and no event handlers, scripts, external references or `javascript:` links. Anything else is an error: the icon is skipped and listed in the report, never silently cleaned.",
          ] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Contributing */
  {
    slug: "figma-sync",
    title: "Syncing from Figma",
    group: "Contributing",
    lead: "How the package is built from its Figma file, and what to run before publishing.",
    sections: [
      {
        id: "pipeline",
        title: "The pipeline",
        blocks: [
          { t: "p", text: "Icons are never drawn by hand in the repository. A script exports every icon from the Figma file as SVG, a generator turns those files into the components and the catalog, and a build bundles them." },
          { t: "code", lang: "bash", code: `export FIGMA_TOKEN=figd_xxx     # Figma → Settings → Security → personal access token, scope "File content: Read"\nexport FIGMA_FILE=<file-key>    # optional: the built-in default file is used otherwise\n\nnpm run sync                    # data/<style>/<slug>.svg for every icon\nnpm run build                   # generate src/<style>.ts + catalog.json, then bundle\nnpm test && npm run verify      # unit tests, then a pixel comparison against Figma` },
          { t: "p", text: "`npm run sync -- --style=bold` syncs one style, and `--force` ignores the cache. Exports are cached per version of the Figma file, so an unchanged file is not downloaded again." },
        ],
      },
      {
        id: "naming",
        title: "Naming",
        blocks: [
          { t: "list", items: [
            "Pages of the Figma file map to styles (a page called \"Two Tone\" becomes `twotone`).",
            "A component name may use a `<prefix>/<style>/` scheme or plain names; the prefix is dropped and the rest becomes the slug.",
            "Duplicate names are numbered in reading order (`arrow-left`, `arrow-left-2`). Byte-identical duplicates are collapsed.",
            "Numbering is per style. Check `renamed` in `data/sync-report.json` after a sync.",
            "The category comes from the name of the frame an icon sits in, cleaned of style words.",
          ] },
        ],
      },
      {
        id: "verify",
        title: "Verifying",
        blocks: [
          { t: "p", text: "`npm run verify` rasterizes each raw Figma SVG and the React component built from it, and fails if they differ beyond anti-aliasing. That is the guard against the runtime or the normalization drifting from the design." },
        ],
      },
      {
        id: "publish",
        title: "Before publishing",
        blocks: [
          { t: "p", text: "`prepublishOnly` runs a build and then checks that the tarball has what the CLI needs at runtime: `dist/catalog.json`, the icon data in `dist/data/<style>.json`, the six style entries in ESM, CJS and types, `bin/cli.mjs` and `src/runtime.ts`." },
          { t: "note", text: "Also look at the number of icons per style (`npx @moeinmnia/icon styles`) before you publish. The check proves the files exist, not that the sync produced the full set." },
        ],
      },
    ],
  },
];
