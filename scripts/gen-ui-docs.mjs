// Generates the data behind the ui component pages, so the docs never drift from the code:
//   data/docs/ui-api.generated.ts       props (type, default, JSDoc), parts, size budget, a11y notes
//   data/docs/ui-examples.generated.ts  the source of every live example, shown next to the demo
// Usage: node scripts/gen-ui-docs.mjs <path to the @moeinmnia/ui repo>
import ts from "typescript";
import fs from "node:fs";
import path from "node:path";

const repo = process.argv[2];
if (!repo) throw new Error("Pass the path of the @moeinmnia/ui repo (for src/components/*/meta.json).");
const LIB = "components/ui-lib";
const EXAMPLES = "components/ui-demo/examples";

const squash = (s) => s.replace(/\s+/g, " ").trim();
const parse = (file) =>
  ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.ES2022, true, ts.ScriptKind.TSX);

const docOf = (n) =>
  squash(
    ts
      .getJSDocCommentsAndTags(n)
      .map((d) => (typeof d.comment === "string" ? d.comment : (d.comment ?? []).map((c) => c.text).join("")))
      .join(" "),
  );

const TAGS = {
  HTMLDivElement: "div", HTMLButtonElement: "button", HTMLInputElement: "input", HTMLSpanElement: "span",
  HTMLHeadingElement: "heading", HTMLLabelElement: "label", HTMLAnchorElement: "a", HTMLTextAreaElement: "textarea",
  HTMLImageElement: "img", HTMLOListElement: "ol", HTMLLIElement: "li", HTMLDialogElement: "dialog",
  HTMLElement: "element", HTMLUListElement: "ul", HTMLParagraphElement: "p",
};
const elementOf = (txt) => {
  const m = txt && txt.match(/HTML\w*Element/);
  return m ? TAGS[m[0]] : undefined;
};

/* ----------------------------------------------------------------- components */
const meta = {};
// the ui repo keeps the hand-written source in src/components/<name>/ (meta.json + files); registry/ is generated
const META_ROOT = path.join(repo, "src/components");
if (!fs.existsSync(META_ROOT)) throw new Error(`Not a @moeinmnia/ui repo (missing ${META_ROOT}).`);
for (const d of fs.readdirSync(META_ROOT)) {
  const f = path.join(META_ROOT, d, "meta.json");
  if (fs.existsSync(f)) meta[d] = JSON.parse(fs.readFileSync(f, "utf8"));
}

const api = {};
for (const file of fs.readdirSync(LIB).filter((f) => f.endsWith(".tsx")).sort()) {
  const slug = file.replace(/\.tsx$/, "");
  const sf = parse(path.join(LIB, file));
  const ifaces = {};
  const parts = [];

  const collectDefaults = (fn) => {
    const d = {};
    const p = fn?.parameters?.[0];
    if (p && ts.isObjectBindingPattern(p.name))
      for (const el of p.name.elements)
        if (el.initializer) d[(el.propertyName ?? el.name).getText(sf)] = squash(el.initializer.getText(sf));
    return d;
  };
  const findFn = (n) => {
    let found = null;
    const visit = (x) => {
      if (found) return;
      if ((ts.isFunctionExpression(x) || ts.isArrowFunction(x) || ts.isFunctionDeclaration(x)) && x.parameters.length) found = x;
      else ts.forEachChild(x, visit);
    };
    visit(n);
    return found;
  };

  for (const st of sf.statements) {
    const exported = st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
    if (ts.isInterfaceDeclaration(st)) {
      ifaces[st.name.text] = {
        extends: (st.heritageClauses ?? []).flatMap((h) => h.types.map((t) => squash(t.getText(sf)))),
        rows: st.members.filter(ts.isPropertySignature).map((m) => ({
          name: m.name.getText(sf), type: m.type ? squash(m.type.getText(sf)) : "unknown", doc: docOf(m),
        })),
      };
    } else if (ts.isTypeAliasDeclaration(st) && ts.isTypeLiteralNode(st.type)) {
      ifaces[st.name.text] = {
        extends: [],
        rows: st.type.members.filter(ts.isPropertySignature).map((m) => ({
          name: m.name.getText(sf), type: m.type ? squash(m.type.getText(sf)) : "unknown", doc: docOf(m),
        })),
      };
    }
    if (!exported) continue;
    if (ts.isVariableStatement(st)) {
      for (const d of st.declarationList.declarations) {
        const name = d.name.getText(sf);
        if (!/^[A-Z]/.test(name) || !d.initializer) continue;
        let propsType, el;
        const visit = (x) => {
          if (ts.isCallExpression(x) && /forwardRef/.test(x.expression.getText(sf)) && x.typeArguments?.length === 2) {
            el = elementOf(x.typeArguments[0].getText(sf));
            propsType = squash(x.typeArguments[1].getText(sf));
          } else ts.forEachChild(x, visit);
        };
        visit(d.initializer);
        parts.push({ name, propsType, el, doc: docOf(st), defaults: collectDefaults(findFn(d.initializer)) });
      }
    } else if (ts.isFunctionDeclaration(st) && st.name && /^[A-Z]/.test(st.name.text)) {
      const t = st.parameters[0]?.type;
      parts.push({ name: st.name.text, propsType: t ? squash(t.getText(sf)) : undefined, doc: docOf(st), defaults: collectDefaults(st) });
    }
  }

  const resolve = (propsType, seen = new Set()) => {
    // returns { rows, el } for Props, following `extends Omit<ButtonProps, ...>` one level
    if (!propsType) return { rows: [], el: undefined };
    const name = propsType.replace(/<.*$/, "");
    const el = elementOf(propsType);
    const i = ifaces[propsType] ?? ifaces[name];
    if (!i || seen.has(name)) return { rows: [], el };
    seen.add(name);
    let elx = el ?? i.extends.map(elementOf).find(Boolean);
    return { rows: i.rows, el: elx, extends: i.extends };
  };

  const meta1 = meta[slug];
  const out = [];
  for (const p of parts) {
    const { rows, el, extends: ext } = resolve(p.propsType);
    out.push({
      name: p.name,
      element: p.el ?? el,
      doc: p.doc,
      inherits: (ext ?? []).find((e) => /Props|Attributes/.test(e)) ?? "",
      props: rows.map((r) => [r.name, r.type, p.defaults[r.name] ?? "", r.doc]),
    });
  }
  api[slug] = {
    description: meta1?.description ?? "",
    deps: meta1?.dependencies ?? [],
    files: meta1?.files ?? [],
    budget: meta1?.budget ?? {},
    a11y: meta1?.a11y ?? [],
    parts: out,
  };
}

const banner = "// GENERATED by scripts/gen-ui-docs.mjs from components/ui-lib and the ui repo's meta.json. Do not edit.\n";
fs.writeFileSync("data/docs/ui-api.generated.ts", `${banner}export type UiPart = { name: string; element?: string; doc: string; inherits: string; props: [string, string, string, string][] };
export type UiApi = { description: string; deps: string[]; files: string[]; budget: { gzipJs?: number; gzipCss?: number }; a11y: string[]; parts: UiPart[] };

export const uiApi: Record<string, UiApi> = ${JSON.stringify(api, null, 1)};
`);

/* ----------------------------------------------------------------- examples */
const examples = {};
const exampleGroups = {};
if (fs.existsSync(EXAMPLES)) {
  for (const file of fs.readdirSync(EXAMPLES).filter((f) => f.endsWith(".tsx")).sort()) {
    const sf = parse(path.join(EXAMPLES, file));
    const imports = [];
    for (const st of sf.statements) {
      if (!ts.isImportDeclaration(st)) continue;
      const from = st.moduleSpecifier.text;
      const clause = st.importClause;
      if (!clause) continue;
      const names = [];
      if (clause.name) names.push({ local: clause.name.text, text: clause.name.text, def: true });
      const nb = clause.namedBindings;
      if (nb && ts.isNamedImports(nb)) for (const e of nb.elements) names.push({ local: e.name.text, text: e.getText(sf) });
      if (nb && ts.isNamespaceImport(nb)) names.push({ local: nb.name.text, text: `* as ${nb.name.text}`, ns: true });
      imports.push({ from, names });
    }
    for (const st of sf.statements) {
      if (!ts.isFunctionDeclaration(st) || !st.name || !st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
      const body = st.getText(sf);
      const used = (id) => new RegExp(`(?<![\\w.])${id}(?![\\w])`).test(body);
      const lines = [];
      for (const imp of imports) {
        const keep = imp.names.filter((n) => used(n.local));
        if (!keep.length) continue;
        // ../../ui-lib/button -> @/components/ui/button ; "react" stays
        const from = imp.from.replace(/^(\.\.\/)+ui-lib\//, "@/components/ui/").replace(/^\.\.\/\.\.\/ui-lib$/, "@/components/ui");
        const def = keep.find((n) => n.def);
        const ns = keep.find((n) => n.ns);
        const named = keep.filter((n) => !n.def && !n.ns).map((n) => n.text);
        const bits = [def?.text, ns?.text, named.length ? `{ ${named.join(", ")} }` : ""].filter(Boolean).join(", ");
        lines.push(`import ${bits} from "${from}";`);
      }
      const prefix = /use(State|Id|Ref|Effect|Callback|Memo)\b/.test(body) ? '"use client";\n\n' : "";
      exampleGroups[st.name.text] = file.replace(/\.tsx$/, "");
      examples[st.name.text] = `${prefix}${lines.join("\n")}${lines.length ? "\n\n" : ""}${body.replace(/^export function/, "export default function")}`;
    }
  }
}
fs.writeFileSync(
  "data/docs/ui-examples.generated.ts",
  `${banner}export const uiExamples: Record<string, string> = ${JSON.stringify(examples, null, 1)};\n\n/** which file of components/ui-demo/examples holds each example: the demos are code-split per file */\nexport const uiExampleGroups: Record<string, string> = ${JSON.stringify(exampleGroups, null, 1)};\n`,
);

/* ----------------------------------------------------------------- package facts (never hand-typed) */
const count = (dir) => fs.readdirSync(path.join(repo, dir), { withFileTypes: true }).filter((d) => d.isDirectory()).length;
const pkgJson = JSON.parse(fs.readFileSync(path.join(repo, "package.json"), "utf8"));
const quickstarts = Object.entries(meta).filter(([, m]) => m.usage).map(([slug, m]) => ({ slug, usage: m.usage }));
fs.writeFileSync(
  "data/docs/ui-meta.generated.ts",
  `${banner}export const uiMeta = ${JSON.stringify(
    { version: pkgJson.version, components: count("src/components"), primitives: count("src/primitives"), skins: count("src/skins"), quickstarts },
    null,
    1,
  )} as const;\n`,
);
console.log(`${Object.keys(api).length} components, ${Object.keys(examples).length} examples`);
