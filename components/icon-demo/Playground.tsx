"use client";

import { useEffect, useState } from "react";
import type { IconStyle } from "@moeinmnia/icon";

import { pill } from "./utils";
import { CopyAction } from "./CopyAction";
import { styleMeta } from "@/lib/icon-meta";
import { loadStyle, type IconSet } from "./loaders";

type Tint = "inherit" | "accent" | "accent-2" | "prop";

const tints: [Tint, string][] = [
  ["inherit", "Inherit"],
  ["accent", "text-accent"],
  ["accent-2", "text-accent-2"],
  ["prop", "color prop"],
];

/** Every prop of an icon on one stage, with the JSX that produces exactly what you see. */
export function Playground() {
  const [style, setStyle] = useState<IconStyle>(styleMeta[0]?.id ?? "linear");
  const [sets, setSets] = useState<Partial<Record<IconStyle, IconSet>>>({});
  const [size, setSize] = useState(48);
  const [stroke, setStroke] = useState(1.5);
  const [tint, setTint] = useState<Tint>("inherit");
  const [mirror, setMirror] = useState(false);
  const [titled, setTitled] = useState(false);

  const paint = styleMeta.find((s) => s.id === style)!.paint;
  const Heart = sets[style]?.Heart;

  // one chunk per style, loaded when it is first picked
  useEffect(() => {
    let live = true;
    loadStyle(style).then((mod) => live && setSets((prev) => (prev[style] ? prev : { ...prev, [style]: mod })));
    return () => {
      live = false;
    };
  }, [style]);
  const cls = tint === "accent" ? "text-accent" : tint === "accent-2" ? "text-accent-2" : undefined;
  const color = tint === "prop" ? "#f43f5e" : undefined;

  const attrs = [
    size !== 24 ? `size={${size}}` : "",
    paint === "stroke" && stroke !== 1.5 ? `strokeWidth={${stroke}}` : "",
    cls ? `className="${cls}"` : "",
    color ? `color="${color}"` : "",
    mirror ? "mirror" : "",
    titled ? 'title="Favorite"' : "",
  ].filter(Boolean);
  const code = `import { Heart } from "@moeinmnia/icon/${style}";\n\n<Heart${attrs.length ? ` ${attrs.join(" ")}` : ""} />`;

  return (
    <div className="min-w-0 border border-line">
      <div className="grid gap-4 border-b border-line bg-panel p-4">
        <div role="group" aria-label="Style" className="flex flex-wrap gap-1">
          {styleMeta.map((s) => (
            <button key={s.id} type="button" aria-pressed={style === s.id} onClick={() => setStyle(s.id)} className={pill(style === s.id)}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className="grid gap-1 text-xs text-dim">
            size · {size}
            <input type="range" min={16} max={96} step={4} value={size} onChange={(e) => setSize(Number(e.target.value))} className="accent-[var(--accent)]" />
          </label>
          <label className={`grid gap-1 text-xs ${paint === "stroke" ? "text-dim" : "text-dim/40"}`}>
            strokeWidth · {stroke}
            <input
              type="range"
              min={0.5}
              max={3}
              step={0.25}
              value={stroke}
              disabled={paint !== "stroke"}
              onChange={(e) => setStroke(Number(e.target.value))}
              className="accent-[var(--accent)]"
            />
          </label>
          <div role="group" aria-label="Color" className="flex flex-wrap items-center gap-1">
            {tints.map(([v, l]) => (
              <button key={v} type="button" aria-pressed={tint === v} onClick={() => setTint(v)} className={pill(tint === v)}>
                {l}
              </button>
            ))}
          </div>
          <button type="button" aria-pressed={mirror} onClick={() => setMirror((m) => !m)} className={pill(mirror)}>
            mirror
          </button>
          <button type="button" aria-pressed={titled} onClick={() => setTitled((m) => !m)} className={pill(titled)}>
            title
          </button>
        </div>
        {paint !== "stroke" && <p className="text-xs text-dim">{styleMeta.find((s) => s.id === style)!.label} is a filled style: strokeWidth has no effect on it.</p>}
      </div>
      <div className="grid min-h-48 place-items-center bg-ink p-8 text-paper">
        {Heart && <Heart size={size} strokeWidth={stroke} className={cls} color={color} mirror={mirror} title={titled ? "Favorite" : undefined} />}
      </div>
      <div className="flex items-stretch justify-between gap-3 border-t border-line bg-black/40">
        <pre className="min-w-0 flex-1 overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed">{code}</pre>
        <div className="p-3">
          <CopyAction getText={() => code}>Copy</CopyAction>
        </div>
      </div>
    </div>
  );
}
