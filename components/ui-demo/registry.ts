import { lazy, type ComponentType, type LazyExoticComponent } from "react";

import { uiExampleGroups } from "@/data/docs/ui-examples.generated";

/**
 * The live examples, code-split per group: a docs page downloads only the group files (and their CSS) of the
 * examples it shows, never the whole library. Static `import()` paths so the bundler can split them.
 */
const loaders: Record<string, () => Promise<Record<string, unknown>>> = {
  actions: () => import("./examples/actions"),
  forms: () => import("./examples/forms"),
  overlays: () => import("./examples/overlays"),
  layout: () => import("./examples/layout"),
  feedback: () => import("./examples/feedback"),
};

const cache = new Map<string, LazyExoticComponent<ComponentType>>();

/** Lazy component of one example, by the name of its function. `undefined` for an unknown name. */
export function getDemo(id: string): LazyExoticComponent<ComponentType> | undefined {
  const group = uiExampleGroups[id];
  const load = group ? loaders[group] : undefined;
  if (!load) return undefined;
  let demo = cache.get(id);
  if (!demo) {
    demo = lazy(async () => ({ default: (await load())[id] as ComponentType }));
    cache.set(id, demo);
  }
  return demo;
}
