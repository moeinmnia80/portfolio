"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { skillGroups } from "@/data/site";

const order = ["core", "state", "ui", "forms", "backend", "tooling", "architecture", "performance", "testing"];
const groups = order.map((id) => skillGroups.find((g) => g.id === id)!);
const N = groups.length;

/** 0..1 inside a group = how far the strip has slid; the middle of each step is a plateau so a panel stays readable */
const plateau = (f: number) => {
  const a = 0.28;
  const b = 1 - a;
  if (f <= a) return 0;
  if (f >= b) return 1;
  const t = (f - a) / (b - a);
  return t * t * (3 - 2 * t);
};

/**
 * Pinned, full-width skills strip. Vertical scroll drives a horizontal track of panels: each
 * group fills the screen, then slides left to reveal the next one. Only transform and opacity
 * change. A wheel notch is a jump, so the track does not copy the scroll position directly: it
 * eases towards it (about 110 ms), which makes every scroll step glide. The loop runs only while
 * the track is still moving. With reduced motion (or a short screen) the panels simply stack.
 */
export function Skills() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const activeRef = useRef(0);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce), (max-height: 520px)");
    let raf = 0;
    let on = false;
    let target = 0; // where the scroll says the track should be (0..N-1, in panels)
    let shown = 0; // where it is drawn
    let last = 0;

    const read = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 0;
      const t = p * (N - 1);
      const i = Math.min(Math.floor(t), N - 2);
      target = i + plateau(t - i);
    };
    const draw = () => {
      tr.style.transform = `translate3d(${(-shown * 100) / N}%,0,0)`;
      const idx = Math.min(Math.max(Math.round(shown), 0), N - 1);
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }
    };
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      read();
      shown += (target - shown) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - shown) < 0.0008) shown = target;
      else raf = requestAnimationFrame(frame);
      draw();
    };
    const onScroll = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const setup = () => {
      const next = !mq.matches;
      if (next === on) return;
      on = next;
      setPinned(next);
      if (next) {
        addEventListener("scroll", onScroll, { passive: true });
        addEventListener("resize", onScroll, { passive: true });
        read();
        shown = target; // first paint: no glide from the start
        draw();
      } else {
        removeEventListener("scroll", onScroll);
        removeEventListener("resize", onScroll);
        tr.style.transform = "";
      }
    };
    setup();
    mq.addEventListener("change", setup);
    return () => {
      mq.removeEventListener("change", setup);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = useCallback((i: number) => {
    const el = root.current;
    if (!el) return;
    const span = el.offsetHeight - innerHeight;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (span * i) / (N - 1) + 2, behavior: "smooth" });
  }, []);

  return (
    <section
      ref={root}
      id="skills"
      data-section="Skills"
      aria-labelledby="skills-title"
      data-pinned={pinned}
      style={{ height: pinned ? `${N * 100}svh` : undefined }}
      className="relative border-y border-line"
    >
      <div className={pinned ? "sticky top-0 flex h-svh flex-col overflow-hidden pt-24" : "py-20"}>
        <div className="wrap flex w-full flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label text-accent">Skills</p>
            <h2 id="skills-title" className="h2 mt-3 text-[clamp(2rem,4.5vw,3.75rem)]">
              The toolbox.
            </h2>
          </div>
          <p className="label flex items-center gap-x-6 text-dim">
            <span className="flex items-center gap-2">
              <i aria-hidden="true" className="block h-3.5 w-6 border border-paper/60" /> Used in projects
            </span>
            <span className="flex items-center gap-2">
              <i aria-hidden="true" className="block h-3.5 w-6 border border-dashed border-paper/50" /> Familiar
            </span>
          </p>
        </div>

        {/* tabs: they follow the scroll and also work as buttons */}
        <div className="wrap mt-6 w-full">
          <ul className="flex gap-px overflow-x-auto border border-line bg-line" aria-label="Skill groups">
            {groups.map((g, i) => (
              <li key={g.id} className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => (pinned ? go(i) : document.getElementById(`skill-${g.id}`)?.scrollIntoView())}
                  aria-current={i === active ? "true" : undefined}
                  className={`label block w-full truncate px-3 py-3 text-left transition-colors ${
                    i === active ? "bg-accent text-on-accent" : "bg-ink text-dim hover:text-paper"
                  }`}
                >
                  <span className="opacity-60">{String(i + 1).padStart(2, "0")}</span>{" "}
                  <span className="hidden sm:inline">{g.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* the strip: N full-width panels side by side */}
        <div className={pinned ? "relative mt-2 min-h-0 flex-1 overflow-hidden" : "mt-8"}>
          <div
            ref={track}
            className={pinned ? "flex h-full will-change-transform" : "grid gap-px bg-line"}
            style={pinned ? { width: `${N * 100}%` } : undefined}
          >
            {groups.map((g, i) => (
              <article
                key={g.id}
                id={`skill-${g.id}`}
                aria-label={g.title}
                data-on={i === active || !pinned}
                className={`skill-panel relative flex flex-col justify-center overflow-hidden ${
                  pinned ? "h-full" : "bg-ink py-12"
                }`}
                style={pinned ? { width: `${100 / N}%` } : undefined}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[4vw] top-1/2 -z-0 -translate-y-1/2 select-none text-[clamp(12rem,32vw,30rem)] font-semibold leading-none tracking-tighter text-transparent"
                  style={{ WebkitTextStroke: "1px var(--line)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="wrap relative">
                  <h3 className="skill-in text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-tighter" style={{ ["--d" as string]: "0ms" }}>
                    {g.title}
                  </h3>
                  <p className="skill-in mt-4 max-w-xl text-lg text-dim" style={{ ["--d" as string]: "80ms" }}>
                    {g.blurb}
                  </p>
                  <ul className="mt-8 flex max-w-4xl flex-wrap gap-3">
                    {g.items.map((s, k) => (
                      <li
                        key={s.name}
                        style={{ ["--d" as string]: `${160 + k * 55}ms` }}
                        className={`skill-in px-4 py-3 text-base md:text-lg ${
                          s.familiar ? "border border-dashed border-paper/40 text-paper/75" : "border border-paper/30 text-paper"
                        }`}
                      >
                        {s.name}
                        {s.familiar && <span className="sr-only"> (familiar)</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
