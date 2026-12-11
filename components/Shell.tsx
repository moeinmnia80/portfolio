import { ScrollProgress } from "@moeinmnia/motion/react";
import type { ReactNode } from "react";

import { getDocs } from "@/data/docs";
import { packages } from "@/data/packages";
import { site } from "@/data/site";
import { formatCount, getDownloads } from "@/lib/npm";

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
 * The three most downloaded packages (total since first publish, same figure the package pages show), for
 * the mega menu. getDownloads is cached for an hour, so this adds no wait for visitors. A package whose
 * count is unavailable (unpublished, npm unreachable) ranks last; if no count is available at all, the
 * order stays the one in data/packages.
 */
const topPackages = async () => {
  const counts = await Promise.all(packages.map((p) => getDownloads(p.npm)));
  return packages
    .map((p, i) => ({ slug: p.slug, total: counts[i]?.total ?? -1, i }))
    .sort((a, b) => b.total - a.total || a.i - b.i)
    .slice(0, 3)
    .map(({ slug, total }) => ({
      slug,
      downloads: total >= 0 ? formatCount(total) : undefined,
    }));
};

/**
 * Page chrome + color palette for one route: skip link, header (routes), breadcrumbs, the section
 * rail on the right edge, footer. `palette` is a name from app/globals.css.
 */
export async function Shell({
  palette,
  children,
}: {
  palette: string;
  children: ReactNode;
}) {
  const top = await topPackages();
  return (
    <div
      data-palette={palette}
      data-shell-palette={palette}
      className="palette-root"
    >
      <a href="#main" className="skip-link label">
        Skip to content
      </a>
      <Nav top={top} />
      <ScrollProgress className="text-accent" />
      <Breadcrumbs labels={crumbLabels()} baseUrl={site.url} />
      <SectionRail />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
