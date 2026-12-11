export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "code"; lang?: string; code: string }
  | { t: "list"; items: string[] }
  | { t: "note"; text: string }
  /** rows: [name, type, default, description]; `head` renames the four columns (empty strings hide a column) */
  | { t: "api"; rows: [string, string, string, string][]; head?: [string, string, string, string]; caption?: string }
  /** a live example: `id` is the name of the demo function in components/ui-demo/examples, its code is shown beside it */
  | { t: "demo"; id: string; title?: string; text?: string; wide?: boolean }
  /** a live, package-specific widget: `id` is a key of components/package/widgets.tsx (the icon docs use it for the style comparison, the playground and the CLI builder) */
  | { t: "widget"; id: WidgetId; title?: string; text?: string };

/** the live blocks a docs page can embed; components/package/widgets.tsx must have one entry for each (checked by the compiler) */
export type WidgetId = "icon-styles" | "icon-playground" | "icon-cli";

export type DocSection = { id: string; title: string; blocks: Block[] };

export type DocPage = {
  slug: string;
  title: string;
  /** sidebar group */
  group: string;
  lead: string;
  sections: DocSection[];
};
