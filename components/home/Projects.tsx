"use client";

import { HoverRoll, Reveal, SplitText } from "@moeinmnia/motion/react";
import { useId, useRef, useState } from "react";

import { projects } from "@/data/projects";

import { CinmaxArt, WarehouseArt } from "./ProjectArt";

const art: Record<string, () => React.ReactNode> = { cinmax: CinmaxArt, warehouse: WarehouseArt };

/**
 * "Selected work": an explorer. The list on the left switches the stage on the right, which shows an
 * illustrated preview in the project's own palette, what was built, the stack and the links.
 * Real tabs: arrow keys move between them, the panel is labelled by its tab.
 */
export function Projects() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects[active]!;
  const Art = art[p.id];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = projects.length;
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="work" data-section="Work" aria-labelledby="work-title" className="wrap py-24 md:py-32">
      <p className="label text-accent">Selected work</p>
      <SplitText as="h2" id="work-title" by="words" variant="mask" step={45} className="h2 mt-6 text-[clamp(2.25rem,5vw,4.5rem)]">
        Things I have built.
      </SplitText>
      <Reveal as="p" className="mt-6 max-w-xl text-lg text-dim">
        Two products, live and open source. Pick one to explore.
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)]">
        <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="grid content-start gap-px self-start bg-line">
          {projects.map((it, i) => (
            <button
              key={it.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${uid}-tab-${it.id}`}
              aria-selected={active === i}
              aria-controls={`${uid}-panel`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group relative flex items-center gap-5 p-5 text-left transition md:p-6 ${
                active === i ? "bg-panel" : "bg-ink hover:bg-panel/60"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 origin-top bg-accent transition-transform duration-500 ${
                  active === i ? "scale-y-100" : "scale-y-0"
                }`}
              />
              <span className={`h2 text-4xl transition-colors md:text-5xl ${active === i ? "text-accent" : "text-paper/25"}`}>
                {it.index}
              </span>
              <span className="min-w-0">
                <span className="block text-xl font-semibold tracking-tight md:text-2xl">{it.name}</span>
                <span className="label mt-1 block text-dim">{it.kind}</span>
              </span>
              <span aria-hidden="true" className={`ml-auto text-accent transition ${active === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}>
                →
              </span>
            </button>
          ))}
          <a href="#contact" className="group flex items-center gap-5 bg-ink p-5 transition hover:bg-panel/60 md:p-6">
            <span aria-hidden="true" className="h2 text-4xl text-paper/25 md:text-5xl">
              {String(projects.length + 1).padStart(2, "0")}
            </span>
            <span>
              <span className="block text-xl font-semibold tracking-tight md:text-2xl">Yours?</span>
              <span className="label mt-1 block text-dim">Let’s build the next one</span>
            </span>
            <span aria-hidden="true" className="ml-auto text-accent transition group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* data-palette scopes this project's colors to the stage only */}
        <div
          key={p.id}
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${p.id}`}
          data-palette={p.palette}
          tabIndex={0}
          className="pj-enter min-w-0 border border-line bg-ink p-4 text-paper md:p-6"
        >
          {Art && <Art />}
          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
            <div>
              <p className="label text-accent">
                {p.role} · {p.period}
              </p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-3 text-dim">{p.summary}</p>
            </div>
            <div className="flex flex-wrap gap-3 md:flex-col">
              <a href={p.live} rel="noopener" className="btn-accent label text-center">
                <HoverRoll parent="a" step={10} to="Open it ↗">
                  Live site ↗
                </HoverRoll>
              </a>
              <a href={p.repo} rel="noopener" className="label border border-line px-6 py-4 text-center transition hover:border-accent hover:text-accent">
                <HoverRoll parent="a" step={10} to="Read code ↗">
                  Source ↗
                </HoverRoll>
              </a>
            </div>
          </div>
          <ul className="mt-5 grid gap-2 text-sm text-paper/90">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>
          <ul className="label mt-6 flex flex-wrap gap-2 text-paper/80" aria-label={`${p.name} stack`}>
            {p.stack.map((s) => (
              <li key={s} className="border border-line px-2.5 py-1.5">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
