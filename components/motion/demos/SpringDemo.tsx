"use client";

import { spring, type Spring } from "@moeinmnia/motion/core";
import { useEffect, useRef, useState } from "react";

import { Stage } from "./shared";

const ranges = [
  ["stiffness", 20, 600, 1],
  ["damping", 2, 60, 1],
  ["mass", 0.5, 5, 0.1],
] as const;

export function SpringDemo() {
  const [p, setP] = useState({ stiffness: 200, damping: 18, mass: 1 });
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<Spring | null>(null);
  const pos = useRef<[number, number]>([0, 0]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const s = spring(
      pos.current,
      (v) => {
        pos.current = [v[0] ?? 0, v[1] ?? 0];
        el.style.translate = `${pos.current[0]}px ${pos.current[1]}px`;
      },
      p,
    );
    api.current = s;
    return () => s.stop();
  }, [p]);

  return (
    <Stage className="grid gap-6">
      <div
        className="relative h-64 cursor-crosshair border border-line bg-panel"
        onPointerDown={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          api.current?.set([e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]);
        }}
      >
        <div ref={box} className="absolute left-1/2 top-1/2 -ml-8 -mt-8 size-16 bg-accent" />
        <span className="label pointer-events-none absolute bottom-3 left-4 text-dim">Click anywhere</span>
      </div>
      <div className="grid gap-3">
        {ranges.map(([key, min, max, step]) => (
          <label key={key} className="grid grid-cols-[6rem_1fr_3rem] items-center gap-4 text-sm text-dim">
            {key}
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={p[key]}
              className="accent-(--accent)"
              onChange={(e) => setP({ ...p, [key]: Number(e.target.value) })}
            />
            <span className="text-right font-mono text-paper">{p[key]}</span>
          </label>
        ))}
      </div>
    </Stage>
  );
}

/* ---------------------------------- css 3d ---------------------------------- */
