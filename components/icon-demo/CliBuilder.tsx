"use client";

import { useId, useMemo, useState } from "react";
import type { IconStyle } from "@moeinmnia/icon";

import { hasStyles, styleIds, styleMeta, type CompactCatalog } from "@/lib/icon-meta";

import { CopyAction } from "./CopyAction";

const pill = (on: boolean) =>
  `border px-2.5 py-1 text-xs transition ${on ? "border-accent text-accent" : "border-line text-dim hover:text-paper"}`;

/** quote a shell argument only when it needs it */
const sh = (s: string) => (/^[\w./@:+-]+$/.test(s) ? s : `'${s.replace(/'/g, `'\\''`)}'`);

const DEFAULT_OUT = "src/components/icons";
const SUGGEST = 18;
const TREE_ICONS = 8; // icons listed per style in the file tree before it says "… N more"

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/** Pick icons and styles, get the exact command and the files it writes. Mirrors what bin/cli.mjs does. */
export function CliBuilder({ catalog }: { catalog: CompactCatalog }) {
  const [picked, setPicked] = useState<string[]>(() => catalog.entries.slice(0, 2).map((e) => e.slug));
  const [styles, setStyles] = useState<IconStyle[]>(["bold"]);
  const [out, setOut] = useState(DEFAULT_OUT);
  const [force, setForce] = useState(false);
  const [q, setQ] = useState("");
  const id = useId();

  const orderedStyles = styleIds.filter((s) => styles.includes(s));
  const bySlug = useMemo(() => new Map(catalog.entries.map((e) => [e.slug, e])), [catalog]);

  // the CLI looks an icon up in every style you ask for, so only icons present in all of them can be offered
  const offered = useMemo(() => {
    const n = q.trim().toLowerCase();
    return catalog.entries.filter((e) => hasStyles(e, orderedStyles) && (!n || e.slug.includes(n))).slice(0, SUGGEST);
  }, [catalog, orderedStyles, q]);

  const usable = picked.filter((slug) => {
    const e = bySlug.get(slug);
    return e && hasStyles(e, orderedStyles);
  });
  const dropped = picked.filter((slug) => !usable.includes(slug));

  const dir = out.trim() || DEFAULT_OUT;
  const styleFlag = orderedStyles.length === styleIds.length ? "all" : orderedStyles.join(",");
  const ready = usable.length > 0 && orderedStyles.length > 0;
  const command = ready
    ? `npx @moeinmnia/icon add ${usable.map(sh).join(" ")} --style=${styleFlag}${dir !== DEFAULT_OUT ? ` --out=${sh(dir)}` : ""}${force ? " --force" : ""}`
    : "";

  const files = ready
    ? [
        `${dir}/`,
        "├─ icon-base.ts",
        ...orderedStyles.flatMap((s, si) => {
          const last = si === orderedStyles.length - 1;
          const pad = last ? "   " : "│  ";
          const sorted = [...usable].sort();
          const names = [
            ...sorted.slice(0, TREE_ICONS).map((p) => `${p}.ts`),
            ...(sorted.length > TREE_ICONS ? [`… ${sorted.length - TREE_ICONS} more`] : []),
            "index.ts",
          ];
          return [`${last ? "└─" : "├─"} ${s}/`, ...names.map((f, i) => `${pad}${i === names.length - 1 ? "└─" : "├─"} ${f}`)];
        }),
      ].join("\n")
    : "";

  return (
    <div className="min-w-0 border border-line">
      <div className="grid gap-5 border-b border-line bg-panel p-4">
        <div className="grid gap-2">
          <p className="label text-dim">Styles</p>
          <div role="group" aria-label="Styles to copy" className="flex flex-wrap gap-1">
            {styleMeta.map((s) => (
              <button key={s.id} type="button" aria-pressed={styles.includes(s.id)} onClick={() => setStyles((l) => toggle(l, s.id))} className={pill(styles.includes(s.id))}>
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${id}-q`} className="label text-dim">
            Icons · {usable.length} picked
          </label>
          <input
            id={`${id}-q`}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="filter…"
            autoComplete="off"
            className="w-52 border border-line bg-ink px-2.5 py-1.5 text-sm text-paper placeholder:text-dim/60"
          />
          <div role="group" aria-label="Icons to copy" className="flex flex-wrap gap-1">
            {[...usable.filter((p) => !offered.some((o) => o.slug === p)).map((slug) => ({ slug })), ...offered].map((e) => (
              <button key={e.slug} type="button" aria-pressed={usable.includes(e.slug)} onClick={() => setPicked((l) => toggle(l, e.slug))} className={pill(usable.includes(e.slug))}>
                {e.slug}
              </button>
            ))}
          </div>
          {dropped.length > 0 && (
            <p className="text-xs text-dim">
              Left out, because not every chosen style has {dropped.length === 1 ? "it" : "them"}: {dropped.join(", ")}.
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <label htmlFor={`${id}-out`} className="grid gap-1 text-xs text-dim">
            --out
            <input id={`${id}-out`} value={out} onChange={(e) => setOut(e.target.value)} spellCheck={false} className="w-64 border border-line bg-ink px-2.5 py-1.5 font-mono text-sm text-paper" />
          </label>
          <button type="button" aria-pressed={force} onClick={() => setForce((f) => !f)} className={pill(force)}>
            --force
          </button>
        </div>
      </div>
      {ready ? (
        <div className="bg-black/40">
          <div className="flex items-stretch justify-between gap-3">
            <pre className="min-w-0 flex-1 overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed">{command}</pre>
            <div className="p-3">
              <CopyAction getText={() => command}>Copy</CopyAction>
            </div>
          </div>
          <pre aria-label="Files that will be written" className="overflow-x-auto border-t border-line px-5 py-4 font-mono text-[13px] leading-relaxed text-dim">
            {files}
          </pre>
        </div>
      ) : (
        <p className="bg-black/40 px-5 py-6 text-sm text-dim">Pick at least one icon and one style.</p>
      )}
    </div>
  );
}
