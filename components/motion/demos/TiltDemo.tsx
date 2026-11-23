"use client";

import { Spotlight, Tilt } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function TiltDemo() {
  return (
    <Stage className="grid gap-6 grid-cols-[minmax(0,1fr)] md:grid-cols-[repeat(2,minmax(0,1fr))]">
      <Tilt max={12} className="grid min-h-44 place-items-center border border-line bg-panel p-6 text-center">
        <span className="text-2xl font-semibold tracking-tight">Tilt me</span>
      </Tilt>
      <Spotlight selector=".spot" className="grid grid-cols-2 gap-px bg-line">
        {["One", "Glow", "Across", "Cards"].map((t) => (
          <div key={t} className="spot grid min-h-20 place-items-center bg-ink font-mono text-sm">
            {t}
          </div>
        ))}
      </Spotlight>
    </Stage>
  );
}
