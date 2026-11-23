export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "code"; lang?: string; code: string }
  | { t: "list"; items: string[] }
  | { t: "note"; text: string }
  /** rows: [name, type, default, description] */
  | { t: "api"; rows: [string, string, string, string][] };

export type DocSection = { id: string; title: string; blocks: Block[] };

export type DocPage = {
  slug: string;
  title: string;
  /** sidebar group */
  group: string;
  lead: string;
  sections: DocSection[];
};
