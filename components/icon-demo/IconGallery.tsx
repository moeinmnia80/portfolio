"use client";

import { DocumentDownload } from "@moeinmnia/icon/linear";
import type { IconComponent, IconStyle } from "@moeinmnia/icon";
import { memo, useId, useRef, useMemo, useState, useEffect, useDeferredValue } from "react";

import { loadStyle, type IconSet } from "./loaders";
import { downloadSvg, kebab, pill, rawSvg } from "./utils";
import { hasStyle, styleMeta, type IconEntry, type CompactCatalog } from "@/lib/icon-meta";

const PAGE = 96;

type Flash = "copied" | "failed" | "saved" | null;

type CardProps = {
  entry: IconEntry;
  Icon: IconComponent;
  size: number;
  file: string;
};

const IconCard = memo(function IconCard({
  entry,
  Icon,
  size,
  file,
}: CardProps) {
  const glyph = useRef<HTMLDivElement>(null);
  const [flash, setFlash] = useState<Flash>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (f: Flash) => {
    setFlash(f);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFlash(null), 1400);
  };

  const copy = async () => {
    const svg = rawSvg(glyph.current?.querySelector("svg"));
    if (!svg) return;
    try {
      await navigator.clipboard.writeText(svg);
      show("copied");
    } catch {
      show("failed");
    }
  };

  const save = () => {
    const svg = rawSvg(glyph.current?.querySelector("svg"));
    if (!svg) return;
    downloadSvg(file, svg);
    show("saved");
  };

  const btn =
    "label flex-1 border border-line h-8 text-[10px] text-dim transition hover:border-accent hover:text-paper";

  return (
    <li className="flex flex-col justify-between gap-3 bg-ink p-3 aspect-3/4">
      <div
        ref={glyph}
        className="grid h-20 place-items-center border border-line bg-panel text-paper"
      >
        <Icon size={size} strokeWidth={1} />
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm" title={entry.slug}>
          {entry.slug}
        </p>
        <p
          className="truncate font-mono text-[11px] text-dim"
          title={entry.name}
        >
          {entry.name}
        </p>
      </div>
      <div className="flex gap-1">
        <button
          type="button"
          onClick={copy}
          className={btn}
          aria-label={`Copy SVG of ${entry.slug}`}
        >
          {flash === "copied"
            ? "Copied"
            : flash === "failed"
              ? "Failed"
              : "Copy SVG"}
        </button>
        <button
          type="button"
          onClick={save}
          className="flex items-center justify-center size-8 border border-line text-[10px] text-dim transition hover:border-accent hover:text-paper"
          aria-label={`Download ${file}`}
        >
          <DocumentDownload size={15} />
        </button>
      </div>
    </li>
  );
});

export function IconGallery({ catalog }: { catalog: CompactCatalog }) {
  const [style, setStyle] = useState<IconStyle>(styleMeta[0]?.id ?? "linear");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [sets, setSets] = useState<Partial<Record<IconStyle, IconSet>>>({});
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const searchId = useId();

  const meta = styleMeta.find((s) => s.id === style);
  const set = sets[style];

  useEffect(() => {
    let live = true;
    setFailed(false);
    loadStyle(style).then(
      (mod) =>
        live &&
        setSets((prev) => (prev[style] ? prev : { ...prev, [style]: mod })),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [style, attempt]);

  const entries = useMemo(
    () => catalog.entries.filter((e) => hasStyle(e, style)),
    [catalog, style],
  );
  const categories = useMemo(
    () => [...new Set(entries.map((e) => e.category))].sort(),
    [entries],
  );
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = kebab(deferredQuery);
    return entries.filter(
      (e) =>
        (!category || e.category === category) &&
        (!q || e.slug.includes(q) || kebab(e.name).includes(q)),
    );
  }, [entries, deferredQuery, category]);
  const visible = useMemo(() => filtered.slice(0, limit), [filtered, limit]);

  const reset = (fn: () => void) => {
    fn();
    setLimit(PAGE);
  };

  // with several styles in the package the file name says which one it is
  const fileFor = (slug: string) =>
    styleMeta.length > 1 ? `${slug}-${style}.svg` : `${slug}.svg`;

  return (
    <div className="min-w-0 border border-line">
      <div className="grid gap-4 border-b border-line bg-panel p-4">
        {styleMeta.length > 1 && (
          <div
            role="group"
            aria-label="Icon style"
            className="flex flex-wrap items-center gap-1"
          >
            {styleMeta.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={style === s.id}
                onClick={() => reset(() => setStyle(s.id))}
                className={pill(style === s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
          <label htmlFor={searchId} className="grid gap-1 text-xs text-dim">
            Search by name
            <input
              id={searchId}
              type="search"
              value={query}
              placeholder="wallet, heart, bitcoin…"
              autoComplete="off"
              onChange={(e) => reset(() => setQuery(e.target.value))}
              className="w-64 border border-line bg-ink px-2.5 py-1.5 text-sm text-paper placeholder:text-dim/60"
            />
          </label>
          {categories.length > 1 && (
            <label className="grid gap-1 text-xs text-dim">
              Category
              <select
                value={category}
                onChange={(e) => reset(() => setCategory(e.target.value))}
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
        </div>
        <p className="text-xs text-dim" aria-live="polite">
          {meta?.label} · {filtered.length} of {entries.length} icons. Copy SVG
          puts the raw markup on your clipboard; Download saves it as a .svg
          file.
        </p>
      </div>

      {failed ? (
        <div className="grid min-h-48 place-content-center gap-3 p-6 text-center text-sm text-dim">
          <p>The icons could not be loaded.</p>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className={pill(false)}
          >
            Try again
          </button>
        </div>
      ) : !set ? (
        <p
          className="grid min-h-48 place-content-center text-sm text-dim"
          role="status"
        >
          Loading icons…
        </p>
      ) : filtered.length === 0 ? (
        <p className="grid min-h-48 place-content-center p-6 text-center text-sm text-dim">
          No icon matches “{query}”.
        </p>
      ) : (
        <>
          <ul
            aria-label="Icons"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-px bg-line p-px"
          >
            {visible.map((e) => {
              const Icon = set[e.name];
              return Icon ? (
                <IconCard
                  key={e.slug}
                  entry={e}
                  Icon={Icon}
                  size={32}
                  file={fileFor(e.slug)}
                />
              ) : null;
            })}
          </ul>
          {filtered.length > limit && (
            <div className="flex justify-center border-t border-line p-3">
              <button
                type="button"
                onClick={() => setLimit((n) => n + PAGE)}
                className={pill(false)}
              >
                Show {Math.min(PAGE, filtered.length - limit)} more
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
