"use client";

import { ScrollVelocity, Shimmer } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function ShimmerDemo() {
  return (
    <Stage className="grid gap-5">
      <div className="grid gap-3" role="status" aria-label="Loading">
        <Shimmer className="h-6 w-2/3 bg-panel" />
        <Shimmer className="h-4 w-full bg-panel" />
        <Shimmer className="h-4 w-5/6 bg-panel" />
      </div>
      <ScrollVelocity maxSkew={5}>
        <p className="text-3xl font-semibold tracking-tight md:text-4xl">Skews while you scroll.</p>
      </ScrollVelocity>
    </Stage>
  );
}
