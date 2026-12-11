# moein-website

Personal site of Moein Mohammadnia. **Next.js 16 · TypeScript · Tailwind v4 · three.js**, with animations from
my own package [`@moeinmnia/motion`](https://github.com/moeinmnia80/motion) (installed from npm, not part of this repo).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

> Until `@moeinmnia/motion@0.5.0` is published, install the packed tarball: in the package repo run
> `npm run build && npm pack`, then here `npm i --no-save ../motion/moeinmnia-motion-0.5.0.tgz`.
> (`--no-save` keeps `"^0.5.0"` in package.json. If you re-pack the same version, delete
> `node_modules/@moeinmnia` first: npm will not reinstall an identical version by itself.)

## Routes

| Route | What |
| --- | --- |
| `/` | Home: intro, about, services, skills, selected work, packages, contact |
| `/packages` | Every package with its status |
| `/<pkg>` | Package overview (hero with a three.js scene, its own marquee) |
| `/<pkg>/docs`, `/<pkg>/docs/<page>` | Docs with a sidebar, like TanStack |
| `/<pkg>/examples` | Live examples |

Navigation is split in two: the **header** only moves between routes (Home, a Packages **mega menu**, Contact),
and the **rail on the right edge** moves between the sections of the current page (the line fills as you scroll, the
number of the section you are in lights up). Breadcrumbs sit under the header (with `BreadcrumbList` JSON-LD).

## Where things are

| Want to change… | Edit |
| --- | --- |
| Texts, links, photo, services, skills, contacts | `data/site.ts` |
| Your photo | drop it in `public/` (webp/jpg, ~1200px tall, <150 KB), change `photo.src` in `data/site.ts` |
| Projects in "Selected work" | `data/projects.ts` (+ a mockup in `components/home/ProjectArt.tsx`) |
| **Packages** (menu, home grid, `/packages`, footer, sitemap, routes) | `data/packages.ts` |
| Docs of a package | `data/docs/<slug>.ts` (register it in `data/docs/index.ts`) |
| Live examples of the motion package | `components/motion/registry.ts` + `components/motion/demos.tsx` |
| Icon package: browser, playground, CLI builder | `components/icon-demo/`; docs blocks of type `widget` are registered in `components/package/widgets.tsx` |
| Which packages have a live examples page | `components/package/examples/registry.tsx` (+ `examples` in `data/packages/<slug>.ts` for its sidebar entry) |
| **Colors** | `app/globals.css`, section "COLOR PALETTES" |
| three.js scenes | `components/three/scenes/` (`sphere`, `wave`, `warp`) |

### Add a package

Add one object to `data/packages.ts` (name, status, palette, scene, marquee words, hero text, highlights), then
create `data/docs/<slug>.ts` with its docs. The overview, docs, examples, menu entry, breadcrumbs and sitemap appear on their own.

## Colors: Persian palettes

All colors are CSS variables in one block of `app/globals.css`; components only use the Tailwind names
(`bg-ink`, `text-accent`, `bg-accent-2`, `border-line`…), never a hex value. A route's palette is the
`palette` of its package, or the prop of `<Shell palette="…">`. Any element can also opt in with `data-palette="name"`
(the project previews and package swatches do).

| Palette | Where | Feeling it is chosen for |
| --- | --- | --- |
| `zar` · زر gold on لاجورد lapis night, with فیروزه turquoise | home | Trust and depth (lapis), craft and premium quality (gold), clarity and creativity (turquoise): "reliable, with an eye for craft" |
| `firouzeh` · فیروزه‌ای turquoise + lapis | `/motion` | Cool analogous colors read as fluid, precise and calm: motion should feel effortless |
| `anari` · اناری pomegranate + زعفرانی saffron | `/perfscope` | Red to amber is the language of heat maps and alerts: a profiler points at problems |
| `banafsh` · بنفش violet + rose | `/ui` | Imagination and customization, the color of design systems |
| `sabzeh` · سبزه green on lapis, + `merjan` coral | `/icon` | Three hues: a lapis night, sprout green for what is live, one warm coral note. Also sets `--wash-1..3`, the blues of the grain scene |
| `lajevard`, `zomorrodi` | spare, and project previews | ready for the next packages |

Every foreground/background pair was checked for WCAG AA contrast.

## three.js scenes

`sphere` (12 000 points), `wave` (140 x 115 points) and `warp` (320 streaks), re-built from the original WebGL
particle files with the same counts, shapes and parameters, in three.js and recolored from the route palette.
Hover and click are new: the sphere has a lens under the pointer and a shock ring, the wave is ray-cast so the
pointer lifts a ripple and a click sends a ring, the warp field steers toward the pointer and a click engages hyperspace.
Scenes load only when near the viewport and the browser is idle, stop drawing off-screen and in hidden tabs, use
fewer particles on phones, and render a single still frame with `prefers-reduced-motion`.

## Performance, accessibility

- Every route is statically prerendered; code is highlighted on the server.
- Skip link, landmarks, one `h1` per page, labelled sections, keyboard-operable mega menu (Escape closes, focus returns),
  tabs with arrow-key support, visible focus ring in the palette accent, decorative canvases are `aria-hidden`.
- Fluid from 320px with no horizontal overflow (checked in Chromium at 390px and 1440px).

## Deploy

Vercel: import the repo and set `NEXT_PUBLIC_SITE_URL` to your domain (used for the sitemap, canonical URLs and JSON-LD).

## The icon package on this site

`@moeinmnia/icon` is a normal dependency, like `motion`. Everything the site says about it that can drift is read from
the installed package instead of typed in: the version (`@moeinmnia/icon/package.json`) and the number of icons
(`@moeinmnia/icon/catalog.json`, through `lib/icon-catalog.ts`). The icon browser, the CLI builder and the facts on
`/icon` therefore follow the package: publish a bigger set, `npm i @moeinmnia/icon@latest`, deploy.
