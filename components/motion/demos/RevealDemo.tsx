"use client";

import { useState } from "react";
import { Stagger } from "@moeinmnia/motion/react";

import { Choice, Stage } from "./shared";

const revealVariants = ["up", "zoom", "blur", "flip", "rotate", "clip-left"] as const;

export function RevealDemo() {
  const [v, setV] = useState<(typeof revealVariants)[number]>("up");
  return (
    <Stage className="grid gap-6">
      <Stagger key={v} variant={v} step={90} className="grid grid-cols-3 gap-3 md:gap-4">
        <div className="aspect-[4/5] bg-accent" />
        <div className="aspect-[4/5] bg-accent-2" />
        <div className="aspect-[4/5] bg-paper" />
      </Stagger>
      <Choice label="variant" value={v} options={revealVariants} onChange={setV} />
    </Stage>
  );
}
