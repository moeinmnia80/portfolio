import "server-only";

import raw from "@moeinmnia/icon/catalog.json";

import { ALL_STYLES, styleIds, type CompactCatalog, type IconEntry } from "./icon-meta";

/**
 * The icon catalog that ships inside @moeinmnia/icon (`catalog.json`), checked and flattened for the site.
 * Server only: the JSON is large for a big set, so client components never import it. They receive the compact
 * form as props from a server component instead.
 *
 * The file is data from a package we install, but it names the things we render and the commands we print, so it
 * is validated. A malformed catalog stops the build with a message instead of reaching a visitor.
 */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const NAME = /^[A-Za-z_$][\w$]*$/;

type RawEntry = { slug: unknown; name: unknown; category: unknown };

export function buildCompact(source: unknown): CompactCatalog {
  const styles = (source as { styles?: Record<string, unknown> } | null)?.styles;
  if (!styles || typeof styles !== "object") throw new Error("@moeinmnia/icon/catalog.json: no `styles` object");

  const bySlug = new Map<string, IconEntry>();
  styleIds.forEach((style, i) => {
    const list = styles[style];
    if (!Array.isArray(list)) throw new Error(`@moeinmnia/icon/catalog.json: style "${style}" is missing`);
    for (const item of list as RawEntry[]) {
      const { slug, name, category } = item;
      if (typeof slug !== "string" || !SLUG.test(slug)) throw new Error(`catalog: bad slug ${JSON.stringify(slug)} in ${style}`);
      if (typeof name !== "string" || !NAME.test(name)) throw new Error(`catalog: bad name ${JSON.stringify(name)} for ${slug}`);
      if (typeof category !== "string") throw new Error(`catalog: bad category for ${slug}`);
      const known = bySlug.get(slug);
      if (known && known.name !== name) throw new Error(`catalog: "${slug}" is ${known.name} in one style and ${name} in ${style}`);
      if (known) known.m |= 1 << i;
      else bySlug.set(slug, { slug, name, category, m: 1 << i });
    }
  });
  return { entries: [...bySlug.values()] };
}

export const compactCatalog: CompactCatalog = buildCompact(raw);

/** false when some style lacks icons the others have (a half-finished sync) */
export const catalogIsConsistent = compactCatalog.entries.every((e) => e.m === ALL_STYLES);
