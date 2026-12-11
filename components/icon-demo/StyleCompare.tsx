import { styleMeta } from "@/lib/icon-meta";

import { specimens } from "./specimens";

/** The same two icons in all six styles. A server component: the icons arrive as plain SVG, no client JavaScript. */
export function StyleCompare() {
  return (
    <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {styleMeta.map((s) => {
        const { Heart, Camera } = specimens[s.id];
        return (
          <li key={s.id} className="grid gap-4 bg-ink p-5">
            <div className="flex items-center justify-center gap-6 border border-line bg-panel py-6 text-paper">
              <Heart size={40} />
              <Camera size={40} />
            </div>
            <div>
              <p className="flex items-baseline justify-between gap-2">
                <span className="text-lg font-semibold">{s.label}</span>
                <span className="label text-dim">{s.paint === "stroke" ? "stroked" : "filled"}</span>
              </p>
              <p className="mt-1 text-sm text-dim">{s.text}</p>
              <code className="mt-3 block overflow-x-auto font-mono text-xs text-accent">@moeinmnia/icon/{s.id}</code>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
