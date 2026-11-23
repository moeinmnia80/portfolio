"use client";

import { Shimmer } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function TextUtilsDemo() {
  return (
    <Stage className="grid gap-6 p-0 grid-cols-[minmax(0,1fr)] md:grid-cols-[repeat(2,minmax(0,1fr))]">
      <div
        className="grid min-h-48 place-items-center bg-linear-to-r from-accent via-paper to-accent-2 p-6"
        style={{ isolation: "isolate" }}
      >
        <h3 data-blend="" className="text-center text-4xl font-semibold tracking-tight">
          Blends with the background
        </h3>
      </div>
      <div className="grid min-h-48 place-items-center p-6">
        <h3
          data-text-shimmer=""
          className="text-center text-5xl font-semibold tracking-tight"
          style={{ ["--shimmer-from" as string]: "var(--paper)", ["--shimmer-to" as string]: "var(--accent)" }}
        >
          Shimmer
        </h3>
      </div>
    </Stage>
  );
}

/* ---------------------------------- image ---------------------------------- */
