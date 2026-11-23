"use client";

import { Marquee } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function MarqueeDemo() {
  return (
    <Stage className="p-0 py-6">
      <Marquee speed={55} gap={40}>
        {["React", "TypeScript", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "Three.js", "Vitest"].map((t) => (
          <span key={t} className="text-3xl font-semibold tracking-tight text-paper/80">
            {t}
          </span>
        ))}
      </Marquee>
    </Stage>
  );
}

/* --------------------------------- pointer --------------------------------- */
