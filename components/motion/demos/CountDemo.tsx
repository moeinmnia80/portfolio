"use client";

import { CountUp } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function CountDemo() {
  return (
    <Stage className="grid grid-cols-2 gap-4 text-center">
      <div>
        <CountUp to={12840} suffix="+" className="h2 block text-5xl text-accent md:text-7xl" />
        <p className="label mt-2 text-dim">downloads</p>
      </div>
      <div>
        <CountUp to={99} suffix="%" className="h2 block text-5xl text-accent-2 md:text-7xl" />
        <p className="label mt-2 text-dim">Lighthouse</p>
      </div>
    </Stage>
  );
}
