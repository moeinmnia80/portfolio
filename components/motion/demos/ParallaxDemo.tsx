"use client";

import { Parallax } from "@moeinmnia/motion/react";

import { Stage, demoImages } from "./shared";

export function ParallaxDemo() {
  return (
    <Stage className="p-0">
      <div className="relative h-72 overflow-hidden">
        <Parallax speed={0.3} className="absolute inset-x-0 -inset-y-12">
          <img src={demoImages[0]} alt="" className="h-96 w-full object-cover" width={800} height={600} loading="lazy" />
        </Parallax>
        <p className="label absolute bottom-4 left-5 bg-ink px-3 py-2">Scroll the page</p>
      </div>
    </Stage>
  );
}

/* ---------------------------------- scroll ---------------------------------- */
