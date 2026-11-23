"use client";

import { FloatingDock } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function DockDemo() {
  return (
    <Stage className="grid place-items-center py-10">
      <FloatingDock className="flex-wrap items-end justify-center gap-2 sm:gap-3" aria-label="Formatting">
        {["B", "I", "</>", "🔗", "∑", "▦"].map((t) => (
          <button
            key={t}
            type="button"
            data-dock-item=""
            aria-label={`Format ${t}`}
            className="grid size-11 place-items-center border border-line bg-panel font-mono text-sm sm:size-12"
          >
            {t}
          </button>
        ))}
      </FloatingDock>
    </Stage>
  );
}
