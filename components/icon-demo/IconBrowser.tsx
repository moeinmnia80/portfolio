"use client";

import {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { IconComponent, IconStyle } from "@moeinmnia/icon";

import { hasStyle, styleLabel, styleMeta, type CompactCatalog, type IconEntry } from "@/lib/icon-meta";

import { CopyAction } from "./CopyAction";
import { loadStyle, type IconSet } from "./loaders";

const PAGE = 120;

const kebab = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const pill = (on: boolean) =>
  `border px-2.5 py-1 text-xs transition ${on ? "border-accent text-accent" : "border-line text-dim hover:text-paper"}`;

/** the SVG as a person would paste it: without the attributes that only make sense inside a React app */
function cleanSvg(svg: SVGSVGElement | null | undefined) {
  if (!svg) return null;
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.removeAttribute("aria-hidden");
  copy.removeAttribute("focusable");
  return copy.outerHTML;
}

type CellProps = {
  entry: IconEntry;
  Icon: IconComponent;
  size: number;
  stroke: number;
  selected: boolean;
  tabbable: boolean;
  onSelect: (slug: string) => void;
  onFocusCell: (slug: string) => void;
};

/**
 * One icon of the grid. Memoized: moving a slider or selecting an icon re-renders only the cells whose own
 * props changed, instead of every cell on the page.
 */
const IconCell = memo(function IconCell({ entry, Icon, size, stroke, selected, tabbable, onSelect, onFocusCell }: CellProps) {
  return (
    <li className="bg-ink">
      <button
        type="button"
        data-slug={entry.slug}
        aria-pressed={selected}
        aria-label={entry.name}
        tabIndex={tabbable ? 0 : -1}
        onClick={() => onSelect(entry.slug)}
        onFocus={() => onFocusCell(entry.slug)}
        className={`grid h-24 w-full place-items-center gap-1 px-1 pt-3 pb-2 transition hover:bg-panel ${selected ? "bg-panel text-accent" : "text-paper"}`}
      >
        <Icon size={size} strokeWidth={stroke} />
        <span aria-hidden="true" className="w-full truncate text-center text-[11px] text-dim">
          {entry.slug}
        </span>
      </button>
    </li>
  );
});

/**
 * Every icon of the package, live. The style's module is loaded on demand (one chunk per style), the grid is
 * rendered in pages so a set of thousands stays cheap, cells are memoized, and the grid is one tab stop with
 * arrow-key navigation. Search matches exactly what the CLI's `search` does.
 */
export function IconBrowser({ catalog }: { catalog: CompactCatalog }) {
  const [style, setStyle] = useState<IconStyle>("linear");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [size, setSize] = useState(32);
  const [stroke, setStroke] = useState(1.5);
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState<string | null>(null);
  const [focusSlug, setFocusSlug] = useState<string | null>(null);
  const [sets, setSets] = useState<Partial<Record<IconStyle, IconSet>>>({});
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const searchId = useId();

  const meta = styleMeta.find((s) => s.id === style)!;
  const set = sets[style];

  // loadStyle caches per style, so re-running this for a loaded style is free
  useEffect(() => {
    let live = true;
    setFailed(false);
    loadStyle(style).then(
      (mod) => live && setSets((prev) => (prev[style] ? prev : { ...prev, [style]: mod })),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [style, attempt]);

  const bySlug = useMemo(() => new Map(catalog.entries.map((e) => [e.slug, e])), [catalog]);
  const entries = useMemo(() => catalog.entries.filter((e) => hasStyle(e, style)), [catalog, style]);
  const categories = useMemo(() => [...new Set(entries.map((e) => e.category))].sort(), [entries]);

  const deferredQuery = useDeferredValue(query);
  // sliders stay responsive: the grid follows a beat behind instead of re-rendering on every input event
  const dSize = useDeferredValue(size);
  const dStroke = useDeferredValue(stroke);

  const filtered = useMemo(() => {
    const q = kebab(deferredQuery);
    return entries.filter(
      (e) => (!category || e.category === category) && (!q || e.slug.includes(q) || kebab(e.category).includes(q)),
    );
  }, [entries, deferredQuery, category]);
  const visible = useMemo(() => filtered.slice(0, limit), [filtered, limit]);

  const current = selected ? bySlug.get(selected) : undefined;
  const Selected = current && set ? set[current.name] : undefined;
  const importLine = current ? `import { ${current.name} } from "@moeinmnia/icon/${style}";` : "";
  const cliLine = current ? `npx @moeinmnia/icon add ${current.slug} --style=${style}` : "";
  const props = [
    size !== 24 ? `size={${size}}` : "",
    meta.paint === "stroke" && stroke !== 1.5 ? `strokeWidth={${stroke}}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  // the one cell that is a tab stop: the last focused one, or the first one shown
  const tabSlug = visible.some((e) => e.slug === focusSlug) ? focusSlug : (visible[0]?.slug ?? null);

  const onSelect = useCallback((slug: string) => setSelected((cur) => (cur === slug ? null : slug)), []);
  const onFocusCell = useCallback((slug: string) => setFocusSlug(slug), []);

  const pick = (fn: () => void) => {
    fn();
    setLimit(PAGE);
  };

  /** arrow keys move through the grid; the number of columns is read from the layout, so it follows the width */
  const onGridKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (!keys.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
    const cells = [...(grid.current?.querySelectorAll<HTMLButtonElement>("button[data-slug]") ?? [])];
    const at = cells.findIndex((c) => c === document.activeElement);
    if (at === -1 || !cells[0]) return;
    const top = cells[0].getBoundingClientRect().top;
    const cols = Math.max(1, cells.filter((c) => Math.abs(c.getBoundingClientRect().top - top) < 2).length);
    const next =
      e.key === "ArrowLeft" ? at - 1
      : e.key === "ArrowRight" ? at + 1
      : e.key === "ArrowUp" ? at - cols
      : e.key === "ArrowDown" ? at + cols
      : e.key === "Home" ? 0
      : cells.length - 1;
    e.preventDefault();
    cells[Math.min(Math.max(next, 0), cells.length - 1)]?.focus();
  };

  return (
    <div className="min-w-0 border border-line">
      <div className="grid gap-4 border-b border-line bg-panel p-4">
        <div role="group" aria-label="Icon style" className="flex flex-wrap items-center gap-1">
          {styleMeta.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={style === s.id}
              onClick={() => pick(() => setStyle(s.id))}
              className={pill(style === s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
          <label htmlFor={searchId} className="grid gap-1 text-xs text-dim">
            Search
            <input
              id={searchId}
              type="search"
              value={query}
              placeholder="heart, camera…"
              autoComplete="off"
              onChange={(e) => pick(() => setQuery(e.target.value))}
              className="w-52 border border-line bg-ink px-2.5 py-1.5 text-sm text-paper placeholder:text-dim/60"
            />
          </label>
          {categories.length > 1 && (
            <label className="grid gap-1 text-xs text-dim">
              Category
              <select
                value={category}
                onChange={(e) => pick(() => setCategory(e.target.value))}
                className="border border-line bg-ink px-2 py-1.5 text-sm text-paper"
              >
                <option value="">All</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="grid gap-1 text-xs text-dim">
            Size · {size}px
            <input type="range" min={16} max={64} step={2} value={size} onChange={(e) => setSize(Number(e.target.value))} className="accent-[var(--accent)]" />
          </label>
          {meta.paint === "stroke" && (
            <label className="grid gap-1 text-xs text-dim">
              Stroke · {stroke}
              <input type="range" min={0.5} max={3} step={0.25} value={stroke} onChange={(e) => setStroke(Number(e.target.value))} className="accent-[var(--accent)]" />
            </label>
          )}
        </div>
        <p className="text-xs text-dim" aria-live="polite">
          {meta.text} {filtered.length} of {entries.length} icons.
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 p-px">
          {failed ? (
            <div className="grid min-h-48 place-content-center gap-3 p-6 text-center text-sm text-dim">
              <p>The {meta.label} icons could not be loaded.</p>
              <button type="button" onClick={() => setAttempt((n) => n + 1)} className={pill(false)}>
                Try again
              </button>
            </div>
          ) : !set ? (
            <p className="grid min-h-48 place-content-center text-sm text-dim" role="status">
              Loading {meta.label} icons…
            </p>
          ) : filtered.length === 0 ? (
            <p className="grid min-h-48 place-content-center p-6 text-center text-sm text-dim">No icon matches “{query}”.</p>
          ) : (
            <>
              <ul
                ref={grid}
                onKeyDown={onGridKeyDown}
                aria-label={`${meta.label} icons`}
                className="grid grid-cols-[repeat(auto-fill,minmax(6rem,1fr))] gap-px bg-line"
              >
                {visible.map((e) => {
                  const Icon = set[e.name];
                  return Icon ? (
                    <IconCell
                      key={e.slug}
                      entry={e}
                      Icon={Icon}
                      size={dSize}
                      stroke={dStroke}
                      selected={e.slug === selected}
                      tabbable={e.slug === tabSlug}
                      onSelect={onSelect}
                      onFocusCell={onFocusCell}
                    />
                  ) : null;
                })}
              </ul>
              {filtered.length > limit && (
                <div className="flex justify-center border-t border-line p-3">
                  <button type="button" onClick={() => setLimit((n) => n + PAGE)} className={pill(false)}>
                    Show {Math.min(PAGE, filtered.length - limit)} more
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        <aside aria-label="Selected icon" className="border-t border-line bg-panel p-5 lg:border-l lg:border-t-0">
          <p role="status" className="sr-only">
            {current ? `${current.name} selected` : ""}
          </p>
          {current && Selected ? (
            <div className="grid gap-4">
              <div ref={preview} className="grid h-36 place-items-center border border-line bg-ink text-paper">
                <Selected size={Math.max(size, 64)} strokeWidth={stroke} />
              </div>
              <div>
                <p className="font-mono text-lg">{current.name}</p>
                <p className="label mt-1 text-dim">
                  {styleLabel(style)} · {current.category}
                </p>
              </div>
              <div className="grid gap-2">
                <p className="label text-dim">Import</p>
                <code className="block overflow-x-auto border border-line bg-ink px-3 py-2 font-mono text-xs">{importLine}</code>
                <code className="block overflow-x-auto border border-line bg-ink px-3 py-2 font-mono text-xs">
                  {`<${current.name}${props ? ` ${props}` : ""} />`}
                </code>
                <code className="block overflow-x-auto border border-line bg-ink px-3 py-2 font-mono text-xs">{cliLine}</code>
              </div>
              <div className="flex flex-wrap gap-2">
                <CopyAction getText={() => importLine}>Copy import</CopyAction>
                <CopyAction getText={() => cliLine}>Copy CLI</CopyAction>
                <CopyAction getText={() => cleanSvg(preview.current?.querySelector("svg"))}>Copy SVG</CopyAction>
              </div>
            </div>
          ) : (
            <p className="text-sm text-dim">Select an icon to see how to import it, the command that copies it into your repo, and its SVG.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
