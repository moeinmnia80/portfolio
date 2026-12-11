import type { IconComponent, IconStyle } from "@moeinmnia/icon";

export type IconSet = Record<string, IconComponent>;

/**
 * One dynamic import per style, so a visitor only downloads the styles they actually look at. The literal
 * specifiers matter: bundlers can only split what they can see.
 */
const loaders: Record<IconStyle, () => Promise<unknown>> = {
  linear: () => import("@moeinmnia/icon/linear"),
  bold: () => import("@moeinmnia/icon/bold"),
  outline: () => import("@moeinmnia/icon/outline"),
  twotone: () => import("@moeinmnia/icon/twotone"),
  bulk: () => import("@moeinmnia/icon/bulk"),
  broken: () => import("@moeinmnia/icon/broken"),
};

const cache = new Map<IconStyle, Promise<IconSet>>();

export function loadStyle(style: IconStyle): Promise<IconSet> {
  let hit = cache.get(style);
  if (!hit) {
    hit = loaders[style]().then((m) => m as IconSet);
    // a failed load must not be remembered, or "retry" could never work
    hit.catch(() => cache.delete(style));
    cache.set(style, hit);
  }
  return hit;
}
