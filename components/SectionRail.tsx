"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Item = { id: string; title: string };

/**
 * Right-edge progress rail. Every `<section data-section="Title" id="…">` inside <main> becomes a
 * numbered marker. The line fills as you scroll and reaches each number exactly when its section
 * reaches the reading line; the current number lights up. Hidden below `lg` (the top progress bar
 * remains). Scroll work is one rAF-throttled handler that writes a CSS variable: no React re-render
 * per frame, only when the active section changes.
 */
export function SectionRail() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const rail = useRef<HTMLElement>(null);
  const tops = useRef<number[]>([]);
  const activeRef = useRef(0);

  useEffect(() => {
    let timer = 0;
    const collect = () => {
      const els = [
        ...document.querySelectorAll<HTMLElement>("main [data-section]"),
      ].filter((e) => e.id);
      const next = els.map((e) => ({
        id: e.id,
        title: e.dataset.section ?? e.id,
      }));
      setItems((prev) =>
        prev.length === next.length &&
        prev.every((p, i) => p.id === next[i]!.id)
          ? prev
          : next,
      );
      tops.current = els.map(
        (e) => e.getBoundingClientRect().top + window.scrollY,
      );
      onScroll();
    };
    const schedule = () => {
      clearTimeout(timer);
      timer = window.setTimeout(collect, 120);
    };

    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const t = tops.current;
        const n = t.length;
        if (n === 0) return;
        const probe = window.scrollY + window.innerHeight * 0.4;
        const atEnd =
          window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 4;
        let i = -1;
        for (let k = 0; k < n; k++) if (t[k]! <= probe) i = k;
        let p = 0;
        if (atEnd) {
          i = n - 1;
          p = 1;
        } else if (i >= 0 && n > 1) {
          const next = t[i + 1];
          const frac =
            next === undefined
              ? 0
              : Math.min(Math.max((probe - t[i]!) / (next - t[i]!), 0), 1);
          p = (i + frac) / (n - 1);
        }
        rail.current?.style.setProperty("--p", p.toFixed(4));
        const idx = Math.max(i, 0);
        if (idx !== activeRef.current) {
          activeRef.current = idx;
          setActive(idx);
        }
      });
    }

    collect();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    const main = document.querySelector("main");
    const mo = new MutationObserver(schedule);
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  if (items.length < 2) return null;
  const n = items.length;

  return (
    <nav
      ref={rail}
      aria-label="Page sections"
      className="srail hidden lg:block"
    >
      <span className="srail-line" aria-hidden="true">
        <span className="srail-fill" />
      </span>
      {items.map((it, i) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          style={{ ["--t" as string]: `${(i / (n - 1)) * 100}%` }}
          aria-current={active === i ? "true" : undefined}
          data-passed={i < active}
          aria-label={`${i + 1}. ${it.title}`}
        >
          <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <span className="srail-tip" aria-hidden="true">
            {it.title}
          </span>
        </a>
      ))}
    </nav>
  );
}
