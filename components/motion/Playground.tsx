"use client";

import { useMemo, useState } from "react";

import { demos } from "./demos";
import { categories, type Category, type Entry } from "./registry";

export type PlaygroundItem = Entry & { html: string };

/** demos that need the full width; the rest sit two per row on large screens */
const wide = new Set([
  "split-text",
  "hover-roll",
  "image-reveal",
  "cursor",
  "spring",
  "carousel3d",
  "gyro",
  "scroll-fill",
  "tilt",
  "compare",
  "text-utils",
]);

/** `like this` in the registry text becomes <code> */
const withCode = (text: string) =>
  text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="font-mono text-paper">
        {part}
      </code>
    ) : (
      part
    ),
  );

/**
 * Live examples, grouped by family. Each family is a page section (numbered on the right rail),
 * demos sit in a two-column grid so the page stays compact. Code is highlighted on the server.
 */
export function Playground({ items }: { items: PlaygroundItem[] }) {
  const [cat, setCat] = useState<Category | "all">("all");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return categories
      .filter(
        (c): c is { id: Category; label: string } =>
          c.id !== "all" && (cat === "all" || cat === c.id),
      )
      .map((c) => ({
        ...c,
        items: items.filter(
          (e) =>
            e.category === c.id &&
            (!needle ||
              `${e.title} ${e.primitive} ${e.usage}`
                .toLowerCase()
                .includes(needle)),
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [items, cat, q]);

  const total = groups.reduce((n, g) => n + g.items.length, 0);

  const copy = async (e: Entry) => {
    await navigator.clipboard?.writeText(e.code);
    setCopied(e.id);
    setTimeout(() => setCopied((c) => (c === e.id ? null : c)), 1400);
  };

  return (
    <>
      <header className="pb-6">
        <p className="label text-accent">Examples</p>
        <h1 className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]">
          Every effect, running.
        </h1>
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div
            role="group"
            aria-label="Filter by family"
            className="label flex flex-wrap gap-2"
          >
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`px-4 py-3 transition ${
                  cat === c.id
                    ? "bg-accent text-on-accent"
                    : "border border-line text-dim hover:text-paper"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2 sm:w-80">
            <label htmlFor="effect-search" className="label text-dim">
              Search effects
            </label>
            <input
              id="effect-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="cursor, hover, image…"
              className="border border-line bg-panel px-4 py-3 text-paper placeholder:text-dim"
            />
          </div>
        </div>
        <p className="label mt-5 text-dim" aria-live="polite">
          {total} of {items.length} examples
        </p>
      </header>

      {groups.map((g) => (
        <section
          key={g.id}
          id={`cat-${g.id}`}
          data-section={g.label}
          aria-labelledby={`cat-${g.id}-h`}
          className="scroll-mt-24 border-t border-line py-10 md:py-12"
        >
          <h2
            id={`cat-${g.id}-h`}
            className="h2 text-[clamp(1.75rem,3.5vw,3rem)]"
          >
            {g.label}
          </h2>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
            {g.items.map((e) => {
              const Demo = demos[e.id];
              return (
                <article
                  key={e.id}
                  id={e.id}
                  aria-labelledby={`${e.id}-t`}
                  className={`min-w-0 border border-line bg-panel p-5 md:p-6 ${wide.has(e.id) ? "xl:col-span-2" : ""}`}
                >
                  <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="min-w-0">
                      <h3
                        id={`${e.id}-t`}
                        className="text-xl font-semibold tracking-tight"
                      >
                        {e.title}
                      </h3>
                      <p className="mt-1.5 max-w-3xl text-sm text-dim">
                        {withCode(e.usage)}
                      </p>
                    </div>
                    <code className="label shrink-0 border border-accent-2/40 px-2.5 py-1 text-accent-2">
                      {e.primitive}
                    </code>
                  </header>
                  <div className="mt-5">{Demo ? <Demo /> : null}</div>
                  <details className="group mt-4 border border-line bg-black/30">
                    <summary className="label flex min-h-11 cursor-pointer items-center justify-between px-4 text-dim hover:text-paper">
                      Code
                      <span
                        aria-hidden="true"
                        className="text-accent transition group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div
                      className="code border-t border-line"
                      dangerouslySetInnerHTML={{ __html: e.html }}
                    />
                    <div className="flex justify-end border-t border-line">
                      <button
                        type="button"
                        onClick={() => copy(e)}
                        className="label px-4 py-3 text-dim transition hover:text-paper"
                      >
                        {copied === e.id ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </details>
                </article>
              );
            })}
          </div>
        </section>
      ))}
      {groups.length === 0 && (
        <p className="py-16 text-dim">No example matches “{q}”.</p>
      )}
    </>
  );
}
