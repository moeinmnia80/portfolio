"use client";

import { Scramble, Typewriter } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function ScrambleDemo() {
  return (
    <Stage className="grid gap-6 grid-cols-[minmax(0,1fr)] sm:grid-cols-[repeat(2,minmax(0,1fr))]">
      <div>
        <p className="label mb-3 text-dim">Hover it</p>
        <Scramble as="a" trigger="hover" className="inline-block cursor-pointer text-3xl font-semibold tracking-tight">
          Deploy to production
        </Scramble>
      </div>
      <div>
        <p className="label mb-3 text-dim">Typewriter</p>
        <Typewriter as="p" speed={35} className="font-mono text-lg text-accent-2">
          Headless, tiny, and fast.
        </Typewriter>
      </div>
    </Stage>
  );
}
