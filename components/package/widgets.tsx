import type { ReactNode } from "react";

import type { WidgetId } from "@/data/docs/types";
import { compactCatalog } from "@/lib/icon-catalog";

import { CliBuilder } from "@/components/icon-demo/CliBuilder";
import { Playground } from "@/components/icon-demo/Playground";
import { StyleCompare } from "@/components/icon-demo/StyleCompare";

/**
 * Live, package-specific blocks a docs page can embed with `{ t: "widget", id }`. Where the `demo` block runs
 * components of the ui library inside a themed frame, a widget is any element a package needs to explain itself.
 * Server components stay server components: only what a widget imports as a client component ships JavaScript.
 */
export const widgets: Record<WidgetId, () => ReactNode> = {
  "icon-styles": () => <StyleCompare />,
  "icon-playground": () => <Playground />,
  "icon-cli": () => <CliBuilder catalog={compactCatalog} />,
};
