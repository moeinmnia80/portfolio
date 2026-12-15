import type { IconComponent, IconStyle } from "@moeinmnia/icon";

import { loadStyle } from "./loaders";
import { styleMeta } from "@/lib/icon-meta";

/**
 * The two icons the docs use as specimens, for every style that has icons. Loaded by dynamic import because a
 * release can ship a style's entry point before that style has any icons, and a static `import { Heart }` from
 * an empty style would break the build. Used from server components only.
 */
export async function getSpecimens() {
  const out: Partial<Record<IconStyle, { Heart: IconComponent; Camera: IconComponent }>> = {};
  await Promise.all(
    styleMeta.map(async (s) => {
      const set = await loadStyle(s.id);
      if (set.Heart && set.Camera) out[s.id] = { Heart: set.Heart, Camera: set.Camera };
    }),
  );
  return out;
}
