import type { DocPage } from "./types";
import { uiComponentDocs } from "./ui-components";
import { uiMeta } from "./ui-meta.generated";

const base: DocPage[] = [
  /* ------------------------------------------------------------------ Start here */
  {
    slug: "introduction",
    title: "Introduction",
    group: "Start here",
    lead: "@moeinmnia/ui is a set of React components you copy into your project. No runtime dependencies, no provider, and a look you change with CSS.",
    sections: [
      {
        id: "what",
        title: "What it is",
        blocks: [
          { t: "p", text: "Like shadcn/ui, a command copies the source of the components you ask for into your repository, so you own it and can edit it. Unlike it, nothing else is pulled in: no Tailwind, no Radix, no class-merging library, no provider component. Components are plain React plus a small CSS file that uses variables." },
          { t: "list", items: [
            "Native first. Dialog is a real `<dialog>`; Select, Popover, Tooltip, Dropdown menu and Toast use the Popover API. The browser provides the focus trap, the inert background, Escape and the top layer.",
            "Skins are CSS files. A skin overrides tokens (colour, radius, depth, type, motion). Switching one is an attribute, and adding one never touches a component.",
            "Your CSS wins. Everything ships inside `@layer ui.*`, so any unlayered CSS (or a Tailwind utility) overrides it without `!important`.",
            "Accessible and RTL by default. WAI-ARIA patterns, visible focus, reduced motion and forced colors are handled, and keyboard navigation follows `dir=\"rtl\"`.",
            "Budgeted. Every item has a gzip size budget that CI enforces.",
          ] },
          { t: "note", text: `Version ${uiMeta.version}. ${uiMeta.components} components, ${uiMeta.primitives} primitives, ${uiMeta.skins} skins and 1 base token file, all MIT licensed.` },
        ],
      },
      {
        id: "how",
        title: "How it fits together",
        blocks: [
          { t: "p", text: "Five layers, each depending only on the ones below it." },
          { t: "list", items: [
            "Tokens and skins (CSS): `base.css` holds the design tokens; a skin overrides them.",
            "Primitives: `slot`, `use-controllable-state`, `use-presence`, `use-position` and friends, copied in as needed.",
            "Components: compound components built from the primitives (Dialog, Tabs, Select ...).",
            "CLI: `init`, `add`, `list` and `diff`, with no dependencies, Node 18+.",
            "Registry: a manifest of items with sha256 hashes. It ships inside the npm package, so `npx` needs no hosting.",
          ] },
        ],
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    group: "Start here",
    lead: "Initialize once, add components as you need them, import one stylesheet.",
    sections: [
      {
        id: "requirements",
        title: "Requirements",
        blocks: [
          { t: "list", items: [
            "React 18 or newer (components use `useId`).",
            "Node 18 or newer, for the CLI only. Nothing from the package runs in your app.",
            "A bundler that handles `.css` imports (Next.js, Vite and similar do).",
          ] },
        ],
      },
      {
        id: "init",
        title: "Initialize",
        blocks: [
          { t: "p", text: "Run it in the project root. It writes `ui.json`, the base tokens and any skins you name. The target folder is `src/components/ui` if your project has a `src` folder, otherwise `components/ui`." },
          { t: "code", lang: "bash", code: "npx @moeinmnia/ui init                  # tokens + the default look\nnpx @moeinmnia/ui init --skin soft,brutal   # also copy these skins\nnpx @moeinmnia/ui init --root app/ui    # choose the folder yourself" },
          { t: "note", text: "`init` stops if `ui.json` already exists, so it never overwrites an existing setup." },
        ],
      },
      {
        id: "add",
        title: "Add components",
        blocks: [
          { t: "p", text: "Name the components you want. The primitives and other components they need are resolved and copied first." },
          { t: "code", lang: "bash", code: "npx @moeinmnia/ui add button dialog\nnpx @moeinmnia/ui add select tabs toast" },
          { t: "p", text: "Every `add` regenerates `ui.css` in the target folder (tokens, then skins, then components). Import it once, in your app entry:" },
          { t: "code", lang: "tsx", code: "import \"./components/ui/ui.css\";\nimport { Button } from \"@/components/ui/button\";\n\nexport default function Page() {\n  return <Button>Save</Button>;\n}" },
        ],
      },
      {
        id: "use",
        title: "Pick a look",
        blocks: [
          { t: "p", text: "Put attributes on `<html>`, or on any element to restyle only that subtree." },
          { t: "code", lang: "tsx", code: "<html lang=\"fa\" dir=\"rtl\" data-ui-skin=\"brutal\" data-ui-theme=\"dark\">" },
          { t: "p", text: "Without any attribute you get the default look: a clean neutral (zinc) style in the spirit of shadcn/ui, following the operating system's light or dark setting." },
        ],
      },
    ],
  },
  {
    slug: "cli",
    title: "CLI",
    group: "Start here",
    lead: "Four commands, no dependencies. The CLI reads the registry bundled inside the package, so there is nothing to host.",
    sections: [
      {
        id: "commands",
        title: "Commands",
        blocks: [
          { t: "api", rows: [
            ["init", "[--root dir] [--skin a,b] [--registry src]", "-", "Create `ui.json`, copy the base tokens and the listed skins, generate `ui.css`."],
            ["add", "<item...> [--overwrite]", "-", "Copy items and their dependencies. Items already installed and unchanged are reported as up to date."],
            ["list", "", "-", "Show every component, primitive, style and skin. A filled dot marks what you installed."],
            ["diff", "[item...]", "all installed", "Per file: in sync, modified locally, missing locally, or changed upstream."],
          ] },
        ],
      },
      {
        id: "files",
        title: "Files it writes",
        blocks: [
          { t: "list", items: [
            "`ui.json`: your configuration. `root` is the folder components are copied into; `registry` optionally points at a custom registry.",
            "`ui.lock.json`: what is installed and the sha256 of every file as it was copied. Commit it.",
            "`<root>/ui.css`: generated from the lock (base, then skins, then components). Edit the component files, not this one.",
            "`<root>/primitives/` and `<root>/skins/`: primitives and skins live in their own sub-folders; components sit directly in `<root>`.",
          ] },
          { t: "code", lang: "json", code: "{\n  \"root\": \"src/components/ui\"\n}" },
        ],
      },
      {
        id: "safety",
        title: "What it refuses to do",
        blocks: [
          { t: "p", text: "Registry data is treated as untrusted. Before anything is written, every file is checked against its sha256, item names and file names are validated, and any path that could escape the target folder is rejected. A failed check writes nothing." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Customize */
  {
    slug: "skins",
    title: "Skins and tokens",
    group: "Customize",
    lead: "A skin is a CSS file that overrides design tokens. Components never branch on the skin.",
    sections: [
      {
        id: "skins",
        title: "Built-in skins",
        blocks: [
          { t: "api", rows: [
            ["(default)", "-", "-", "Clean neutral (zinc): flat filled buttons, 1px hairlines, tiny shadows, a soft 3px focus ring, 36px controls."],
            ["violet", "skin-violet", "-", "Colourful and tactile: violet gradient fills, sheen, springy presses."],
            ["glass", "skin-glass", "-", "Translucent surfaces with backdrop blur and a blue-violet accent."],
            ["soft", "skin-soft", "-", "Rounded corners and gentle shadows."],
            ["brutal", "skin-brutal", "-", "Hard borders, offset shadows, press-down buttons."],
            ["paper", "skin-paper", "-", "Editorial: warm paper, serif type, hairlines, terracotta ink."],
          ] },
          { t: "code", lang: "bash", code: "npx @moeinmnia/ui add skin-glass skin-paper   # or: init --skin glass,paper" },
          { t: "code", lang: "tsx", code: "<html data-ui-skin=\"paper\">\n  ...\n  <section data-ui-skin=\"brutal\">only this subtree is brutal</section>\n</html>" },
          { t: "note", text: "`glass` depends on what is behind it. Check text contrast on your own backgrounds." },
        ],
      },
      {
        id: "tokens",
        title: "Tokens",
        blocks: [
          { t: "p", text: "The tokens live in `base.css` and are plain CSS variables, so you can override any of them anywhere in the cascade, for example to brand the default look:" },
          { t: "code", lang: "css", code: ":root {\n  --ui-accent: #0f766e;        /* brand colour; button text colour is picked for you */\n  --ui-radius-md: 0.75rem;\n  --ui-font: \"Inter\", system-ui, sans-serif;\n}" },
          { t: "api", rows: [
            ["--ui-canvas / --ui-bg / --ui-raised", "color", "light-dark(...)", "Page background (yours to use), input background, and card / dialog / menu surface."],
            ["--ui-fg / --ui-muted-fg", "color", "light-dark(...)", "Text and secondary text."],
            ["--ui-border / --ui-line / --ui-input-border", "color", "light-dark(...)", "Dividers and card edges, control edges, input edges."],
            ["--ui-accent / --ui-accent-fg / --ui-accent-soft", "color", "monochrome", "Brand colour, readable text on it, and hover / selected tint."],
            ["--ui-danger / --ui-success / --ui-warning / --ui-info", "color", "light-dark(...)", "Status colours."],
            ["--ui-radius-sm ... --ui-radius-xl / --ui-radius-pill", "length", "0.375rem ... 0.875rem", "Corner radii."],
            ["--ui-shadow-xs ... --ui-shadow-lg", "shadow", "Tailwind-like", "Depth scale."],
            ["--ui-font / --ui-font-mono / --ui-tracking", "font", "system + Vazirmatn", "Typography. The default stack includes Vazirmatn and Noto Sans Arabic."],
            ["--ui-h-sm / --ui-h-md / --ui-h-lg", "length", "2rem / 2.25rem / 2.5rem", "Control heights."],
            ["--ui-duration / --ui-ease", "time / easing", "150ms", "Motion."],
          ] },
          { t: "note", text: "`contrast-color()` picks black or white text on any accent where the browser supports it. Elsewhere each skin sets `--ui-accent-fg` explicitly." },
        ],
      },
      {
        id: "own-skin",
        title: "Write your own skin",
        blocks: [
          { t: "p", text: "Copy any skin file from the skins folder, rename the attribute value and change tokens. Put it in any stylesheet you import after `ui.css`. No component needs to change." },
          { t: "code", lang: "css", code: "@layer ui.skin {\n  [data-ui-skin=\"ocean\"] {\n    --ui-accent: #0369a1;\n    --ui-radius-md: 0.25rem;\n    --ui-shadow-sm: none;\n  }\n}" },
        ],
      },
    ],
  },
  {
    slug: "attributes",
    title: "Theme, shape, contrast, RTL",
    group: "Customize",
    lead: "Orthogonal switches: each one works on top of any skin, on the whole page or on a subtree.",
    sections: [
      {
        id: "attributes",
        title: "Attributes",
        blocks: [
          { t: "api", rows: [
            ["data-ui-skin", "violet | glass | soft | brutal | paper", "default", "Pick the personality. Nested skins reset to the neutral defaults first, so they do not leak into each other."],
            ["data-ui-theme", "light | dark", "OS setting", "Force a colour scheme. Without it the page follows `prefers-color-scheme`."],
            ["data-ui-shape", "sharp", "rounded", "Squares every corner (buttons, inputs, cards, avatars, switches, progress ...) on any skin. Radios stay round on purpose, since a square radio looks like a checkbox."],
            ["data-ui-contrast", "more", "OS setting", "Control borders reach at least 3:1. `prefers-contrast: more` switches it on automatically in every skin."],
            ["dir", "rtl | ltr", "ltr", "Logical CSS properties and RTL-aware arrow keys and thumb travel throughout."],
          ] },
          { t: "code", lang: "tsx", code: "<html data-ui-skin=\"violet\" data-ui-shape=\"sharp\" data-ui-contrast=\"more\" dir=\"rtl\">" },
          { t: "note", text: "The default hairline borders are intentionally light, like shadcn/ui. If your design needs 3:1 control borders everywhere, set `data-ui-contrast=\"more\"`." },
        ],
      },
    ],
  },
  {
    slug: "overriding",
    title: "Overriding styles",
    group: "Customize",
    lead: "You can change anything with your own CSS, because the library lives in cascade layers.",
    sections: [
      {
        id: "layers",
        title: "Cascade layers",
        blocks: [
          { t: "p", text: "`base.css` declares the order `ui.tokens`, `ui.skin`, `ui.components`. Unlayered CSS always beats layered CSS, whatever the specificity, so you never need `!important` or a merge helper." },
          { t: "code", lang: "css", code: "/* yours, anywhere, unlayered: wins */\n.save-button { border-radius: 999px; }" },
          { t: "code", lang: "tsx", code: "<Button className=\"rounded-full\">Save</Button>   // a Tailwind utility wins too (see below)" },
          { t: "p", text: "Tailwind v4 puts its utilities in a layer as well, and the layer that is declared last wins. Declare the order once, before the Tailwind import, so ui sits below `components` and `utilities`:" },
          { t: "code", lang: "css", code: "@layer theme, base, ui.tokens, ui.skin, ui.components, components, utilities;\n@import \"tailwindcss\";" },
          { t: "note", text: "Without that line the ui layers are declared after Tailwind's and beat its utilities. This website uses exactly that line." },
        ],
      },
      {
        id: "edit",
        title: "Or edit the source",
        blocks: [
          { t: "p", text: "The components are in your repository. Change them directly: `ui diff` will list the file as modified locally, and `ui add` will never overwrite it unless you pass `--overwrite`." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Components */
  {
    slug: "components",
    title: "Components",
    group: "Library",
    lead: `${uiMeta.components} components. Every one has its own page in the sidebar, with live examples, the API and the keyboard behavior.`,
    sections: [
      {
        id: "actions",
        title: "Actions and toggles",
        blocks: [
          { t: "api", rows: [
            ["button", "component", "-", "Variants, sizes, `asChild`, CSS-only loading state."],
            ["icon-button", "component", "-", "Icon-only button. The `label` prop is required (`aria-label` + `title`)."],
            ["button-group", "component", "-", "Joins buttons into one segmented control with RTL-safe radii."],
            ["toggle / toggle-group", "component", "-", "`aria-pressed`; single or multiple selection with roving focus, RTL-aware arrows."],
            ["link", "component", "-", "Styled anchor; `asChild` for router links; safe external links."],
          ] },
          { t: "h3", text: "Button props" },
          { t: "api", rows: [
            ["variant", "\"default\" | \"secondary\" | \"outline\" | \"ghost\" | \"destructive\" | \"link\"", "\"default\"", "Visual style."],
            ["size", "\"sm\" | \"md\" | \"lg\" | \"icon\" | \"icon-sm\" | \"icon-lg\"", "\"md\"", "Control height. The icon sizes make a square button."],
            ["asChild", "boolean", "false", "Render the child (for example a router link) with the button's styles and behavior."],
            ["loading", "boolean", "false", "Shows a spinner and blocks clicks, but stays focusable (unlike `disabled`). Sets `aria-busy`."],
            ["...props", "ButtonHTMLAttributes", "-", "Everything else goes to the element, including `className`. `type` defaults to `button`."],
          ] },
        ],
      },
      {
        id: "forms",
        title: "Forms",
        blocks: [
          { t: "api", rows: [
            ["field / label", "component", "-", "Wires label, description, error, invalid, disabled and required to any control."],
            ["input / textarea / input-group", "component", "-", "Work alone, with react-hook-form `register`, or inside a Field. Textarea can auto-resize in CSS only."],
            ["password-input / number-input", "component", "-", "Reveal toggle with `aria-pressed`; spinbutton that parses Persian and Arabic digits and clamps on commit."],
            ["checkbox / switch / radio-group", "component", "-", "Native inputs drawn with CSS: forms, keyboard, RTL and forced colors work for free. Checkbox supports `indeterminate`."],
            ["slider", "component", "-", "Native range input with a themed filled track; RTL aware."],
            ["select", "component", "-", "Select-only combobox: arrows, Home/End, PageUp/Down, type-to-find, groups, flip and shift positioning."],
          ] },
        ],
      },
      {
        id: "overlays",
        title: "Overlays",
        blocks: [
          { t: "api", rows: [
            ["dialog", "component", "-", "Native `<dialog>`: focus trap, inert background, Escape, top layer and focus restore come from the browser."],
            ["popover", "component", "-", "Non-modal popup on a trigger. Escape and outside press close it, and Escape never closes a surrounding Dialog."],
            ["tooltip", "component", "-", "Meets WCAG 1.4.13: dismissible, hoverable, persistent. Hover delay, keyboard focus, never on touch. `top` and `bottom` placement only for now."],
            ["dropdown-menu", "component", "-", "WAI-ARIA menu button: items, checkbox and radio items, labels, separators, type-to-find. No submenus yet."],
            ["toast", "component", "-", "`toast()` and `toast.promise()` without a provider, one `<Toaster />`. Pauses on hover, focus and hidden tab."],
          ] },
        ],
      },
      {
        id: "layout",
        title: "Structure and feedback",
        blocks: [
          { t: "api", rows: [
            ["card", "component", "-", "Header (title, description, action), content and footer. The title level is a prop."],
            ["tabs", "component", "-", "WAI-ARIA tabs: automatic or manual activation, pill or line variant, vertical orientation."],
            ["accordion / collapsible", "component", "-", "CSS-only height animation (grid rows 0fr to 1fr); closed content is unreachable."],
            ["breadcrumb / pagination / stepper", "component", "-", "Landmarks with translatable labels; `getPaginationRange` is a pure function; Stepper is a real `<ol>` with `aria-current=\"step\"`."],
            ["scroll-area / aspect-ratio", "component", "-", "ScrollArea is CSS only, with scroll-driven edge fades; AspectRatio is the native property."],
            ["alert / progress / spinner / skeleton / empty-state", "component", "-", "Alert is static unless you opt into `live`; Progress omits `aria-valuenow` when indeterminate; Spinner label is a prop."],
            ["badge / avatar / kbd / separator", "component", "-", "Small building blocks. Separator is decorative by default."],
          ] },
          { t: "note", text: "Every visible string (labels, `aria-label`s) is a prop with no hard-coded text, so the components translate cleanly." },
        ],
      },
    ],
  },
  {
    slug: "quickstarts",
    title: "Quickstarts",
    group: "Library",
    lead: "The smallest working use of ten components. Each is type-checked and rendered in the package's tests.",
    sections: [
      {
        id: "basics",
        title: "Button, input, checkbox",
        blocks: [
          { t: "code", code: "import { Button } from \"@/components/ui/button\";\n\n<Button>Save</Button>" },
          { t: "code", code: "import { Input } from \"@/components/ui/input\";\n\n<Input name=\"email\" type=\"email\" aria-label=\"Email\" />" },
          { t: "code", code: "import { Checkbox } from \"@/components/ui/checkbox\";\n\n<Checkbox name=\"terms\" aria-label=\"Accept terms\" />" },
        ],
      },
      {
        id: "overlays",
        title: "Dialog, popover, tooltip",
        blocks: [
          { t: "code", code: "import { Dialog, DialogTrigger, DialogContent, DialogTitle } from \"@/components/ui/dialog\";\n\n<Dialog>\n  <DialogTrigger>Open</DialogTrigger>\n  <DialogContent><DialogTitle>Hello</DialogTitle></DialogContent>\n</Dialog>" },
          { t: "code", code: "import { Popover, PopoverTrigger, PopoverContent, PopoverTitle } from \"@/components/ui/popover\";\n\n<Popover>\n  <PopoverTrigger>Open</PopoverTrigger>\n  <PopoverContent><PopoverTitle>Hello</PopoverTitle></PopoverContent>\n</Popover>" },
          { t: "code", code: "import { Tooltip, TooltipTrigger, TooltipContent } from \"@/components/ui/tooltip\";\n\n<Tooltip>\n  <TooltipTrigger>Help</TooltipTrigger>\n  <TooltipContent>Short hint</TooltipContent>\n</Tooltip>" },
          { t: "note", text: "The Dialog trigger works through invoker commands (`command` / `commandfor`), so it opens even before React has hydrated." },
        ],
      },
      {
        id: "navigation",
        title: "Select, dropdown menu, tabs",
        blocks: [
          { t: "code", code: "import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from \"@/components/ui/select\";\n\n<Select name=\"fruit\">\n  <SelectTrigger><SelectValue placeholder=\"Pick one\" /></SelectTrigger>\n  <SelectContent><SelectItem value=\"apple\">Apple</SelectItem></SelectContent>\n</Select>" },
          { t: "code", code: "import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from \"@/components/ui/dropdown-menu\";\n\n<DropdownMenu>\n  <DropdownMenuTrigger>Actions</DropdownMenuTrigger>\n  <DropdownMenuContent><DropdownMenuItem>Rename</DropdownMenuItem></DropdownMenuContent>\n</DropdownMenu>" },
          { t: "code", code: "import { Tabs, TabsList, TabsTrigger, TabsContent } from \"@/components/ui/tabs\";\n\n<Tabs defaultValue=\"a\">\n  <TabsList><TabsTrigger value=\"a\">A</TabsTrigger></TabsList>\n  <TabsContent value=\"a\">Content A</TabsContent>\n</Tabs>" },
        ],
      },
      {
        id: "toast",
        title: "Toast",
        blocks: [
          { t: "p", text: "Mount one `Toaster` anywhere, then call `toast` from any code. There is no provider." },
          { t: "code", code: "import { toast, Toaster } from \"@/components/ui/toast\";\n\n<>\n  <Toaster />\n  <button onClick={() => toast.success(\"Saved\")}>Save</button>\n</>" },
        ],
      },
    ],
  },
  {
    slug: "primitives",
    title: "Primitives",
    group: "Library",
    lead: "Twelve small building blocks. They are installed automatically as dependencies, and you can import them in your own components.",
    sections: [
      {
        id: "list",
        title: "What is included",
        blocks: [
          { t: "api", rows: [
            ["slot", "primitive", "-", "`asChild` support: merges props, handlers, className, style and refs into the child."],
            ["compose-refs", "primitive", "-", "Merge several refs into one stable callback ref."],
            ["create-context", "primitive", "-", "Typed context factory with a helpful error outside the root."],
            ["use-controllable-state", "primitive", "-", "Controlled or uncontrolled state with a stable setter."],
            ["use-presence", "primitive", "-", "Keep content mounted while a CSS exit animation plays."],
            ["use-roving-focus", "primitive", "-", "Roving tabindex with arrow, Home and End keys. RTL-aware, DOM-order based."],
            ["use-typeahead", "primitive", "-", "Type-to-find for listboxes and menus (prefix search, repeated-key cycling)."],
            ["use-outside-press", "primitive", "-", "Detect pointer presses outside a set of elements (light dismiss)."],
            ["use-position", "primitive", "-", "Anchored positioning: flip, shift, match-width, RTL-aware. Writes CSS variables, so scrolling causes no re-renders."],
            ["use-floating-layer", "primitive", "-", "Top-layer floating surface (native `popover=manual`) shared by popover, tooltip and menus."],
            ["field-context", "primitive", "-", "Wires controls to a Field: id, `aria-describedby`, invalid, disabled, required."],
            ["visually-hidden", "primitive", "-", "Screen-reader-only text with inline styles, so it needs no CSS."],
          ] },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ Guides */
  {
    slug: "accessibility",
    title: "Accessibility",
    group: "Guides",
    lead: "Behavior is specified per component and tested, not assumed.",
    sections: [
      {
        id: "rules",
        title: "What every component follows",
        blocks: [
          { t: "list", items: [
            "Native elements first (`<button>`, `<dialog>`, `<input>`), so forms, keyboard and assistive technology work without extra code.",
            "WAI-ARIA authoring patterns for Select, Tabs, Accordion, Menu and Toast, with arrows, Home, End and type-to-find where the pattern asks for them.",
            "A visible `:focus-visible` ring on every interactive element.",
            "Motion respects `prefers-reduced-motion`; borders respect `prefers-contrast: more`; forced colors keep native controls usable.",
            "Live regions announce only when asked: Alert is static unless you opt into `live`, and Toast uses one persistent live region.",
            "Controls that need a name require it in the API: IconButton requires `label`, Spinner takes a translatable label.",
          ] },
        ],
      },
      {
        id: "rtl",
        title: "RTL and i18n",
        blocks: [
          { t: "p", text: "All CSS uses logical properties. Arrow-key navigation, thumb travel in Switch and Slider, Progress fill and ButtonGroup radii follow `dir`. NumberInput accepts Persian and Arabic digits. No component has a hard-coded string." },
        ],
      },
      {
        id: "verify",
        title: "How it is checked",
        blocks: [
          { t: "p", text: "Component tests run against the CLI's real output. A browser suite runs the real components in headless Chrome: focus trap, top layer, flip positioning, invoker commands, controlled refusal, the contrast mode, accordion height animation and the sharp shape on 18 components in every skin. Contrast is also verified per skin and theme." },
          { t: "note", text: "These checks have so far run on Chromium locally. Test your own pages in the browsers you support." },
        ],
      },
    ],
  },
  {
    slug: "browser-support",
    title: "Browser support",
    group: "Guides",
    lead: "Native features are used where they exist. Without one, you lose the animation or the auto dark mode, not the function.",
    sections: [
      {
        id: "features",
        title: "Platform features used",
        blocks: [
          { t: "p", text: "Researched in December 2026. None needs a polyfill dependency." },
          { t: "api", rows: [
            ["Popover API", "Baseline", "-", "Select list, Popover, Tooltip, Dropdown menu, Toaster (top layer). Without it: `position: fixed` and z-index."],
            ["Invoker commands", "Baseline since Dec 2025", "-", "Dialog trigger and close work before hydration. Without it: click handlers."],
            ["`<dialog closedby>`", "Chrome, Firefox, newer Safari", "-", "Native light dismiss. Without it: pointer logic."],
            ["`contrast-color()`", "Chrome 147, Firefox 146, Safari 26", "-", "Readable button text on any accent. Without it: explicit `--ui-accent-fg`."],
            ["Scroll-driven animations", "Chrome, Safari 26, recent Firefox", "-", "ScrollArea edge fades. Without it: no fade, content still scrolls."],
            ["`light-dark()`, `color-mix()`, `:has()`, `@starting-style`", "Broadly available", "-", "Themes, depth, enter and exit animation."],
            ["CSS anchor positioning", "Partial everywhere", "-", "Not used yet. The JS `usePosition` (flip, shift, RTL) stays."],
          ] },
          { t: "note", text: "Check this table against your own target browser list before you ship." },
        ],
      },
    ],
  },
  {
    slug: "agents",
    title: "Agents and MCP",
    group: "Guides",
    lead: "The package ships what a coding agent needs to pick and install the right component.",
    sections: [
      {
        id: "files",
        title: "llms.txt and the skill",
        blocks: [
          { t: "list", items: [
            "`docs/llms.txt`: every item with a one-line description. `docs/llms-full.txt`: the long version.",
            "`docs/skill/SKILL.md`: a ready agent skill with the do and do-not rules (install with `add`, import the one CSS file, use attributes for looks, never add dependencies the library already has).",
          ] },
          { t: "p", text: "All of them are generated from each item's `meta.json`, so they cannot drift from the registry." },
        ],
      },
      {
        id: "mcp",
        title: "MCP server",
        blocks: [
          { t: "p", text: "`ui-mcp` is a hand-written JSON-RPC server over stdio with no dependencies. It is read-only: it never writes to your project." },
          { t: "api", rows: [
            ["list_items", "{ type? }", "-", "List registry items (name, type, description), optionally by type."],
            ["search_items", "{ query }", "-", "Best matches first, from words in the name and description."],
            ["get_item", "{ name, include_source? }", "false", "Description, dependencies, files, size budget, accessibility notes, usage; with the source if asked."],
            ["install_command", "{ names }", "-", "The one-line install command and the full dependency-ordered list that will be copied."],
          ] },
          { t: "code", lang: "json", code: "{\n  \"mcpServers\": {\n    \"moeinmnia-ui\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"-p\", \"@moeinmnia/ui\", \"ui-mcp\"]\n    }\n  }\n}" },
        ],
      },
    ],
  },
  {
    slug: "upgrading",
    title: "Upgrading and ownership",
    group: "Guides",
    lead: "You own the copied code, and you can still take upstream changes without losing your edits.",
    sections: [
      {
        id: "diff",
        title: "See what changed",
        blocks: [
          { t: "code", lang: "bash", code: "npx @moeinmnia/ui@latest diff          # all installed items\nnpx @moeinmnia/ui@latest diff dialog   # one item" },
          { t: "p", text: "Each file is reported as in sync, modified locally, missing locally, or changed upstream. The comparison uses the hashes in `ui.lock.json`." },
        ],
      },
      {
        id: "update",
        title: "Take an update",
        blocks: [
          { t: "list", items: [
            "`add <item>` on an item you have not edited updates it.",
            "If you edited a file, `add` skips it and says so; your work is never clobbered.",
            "`add <item> --overwrite` takes the upstream version and replaces your edits, so check `diff` first and keep the change in version control.",
          ] },
        ],
      },
      {
        id: "registry",
        title: "Custom registry",
        blocks: [
          { t: "p", text: "Host the registry folder anywhere and point `ui.json` at a local path or a URL. Every file is sha256-verified before anything is written." },
          { t: "code", lang: "json", code: "{\n  \"root\": \"src/components/ui\",\n  \"registry\": \"https://example.com/ui-registry\"\n}" },
        ],
      },
    ],
  },
];

/** Start here, Customize, Library, then one page per component (grouped in the sidebar), then the guides. */
const at = base.findIndex((d) => d.group === "Guides");
export const uiDocs: DocPage[] = [...base.slice(0, at), ...uiComponentDocs, ...base.slice(at)];
