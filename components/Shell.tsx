import { ScrollProgress } from "@moeinmnia/motion/react";
import type { ReactNode } from "react";

import { getDocs } from "@/data/docs";
import { packages } from "@/data/packages";
import { site } from "@/data/site";

import { Breadcrumbs } from "./Breadcrumbs";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { SectionRail } from "./SectionRail";

/** path -> label for the breadcrumbs, built from the same data that builds the routes */
const crumbLabels = (): Record<string, string> => {
  const map: Record<string, string> = { "/packages": "Packages" };
  for (const p of packages) {
    map[`/${p.slug}`] = p.name;
    map[`/${p.slug}/docs`] = "Docs";
    map[`/${p.slug}/docs/examples`] = "Examples";
    for (const d of getDocs(p.slug)) map[`/${p.slug}/docs/${d.slug}`] = d.title;
  }
  return map;
};

/**
 * Page chrome + color palette for one route: skip link, header (routes), breadcrumbs, the section
 * rail on the right edge, footer. `palette` is a name from app/globals.css.
 */
export function Shell({
  palette,
  children,
}: {
  palette: string;
  children: ReactNode;
}) {
  return (
    <div
      data-palette={palette}
      data-shell-palette={palette}
      className="palette-root"
    >
      <a href="#main" className="skip-link label">
        Skip to content
      </a>
      <Nav />
      <ScrollProgress className="text-accent" />
      <Breadcrumbs labels={crumbLabels()} baseUrl={site.url} />
      <SectionRail />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
