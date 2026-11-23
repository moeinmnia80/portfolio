"use client";

import { Magnetic, Ripple } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function MagneticDemo() {
  return (
    <Stage className="flex flex-wrap items-center justify-center gap-8 py-10">
      <Magnetic>
        <button type="button" className="btn-accent label">
          Magnetic
        </button>
      </Magnetic>
      <Ripple as="button" color="rgb(0 0 0 / 0.25)" className="btn-accent label relative overflow-hidden">
        Click for ripple
      </Ripple>
    </Stage>
  );
}
