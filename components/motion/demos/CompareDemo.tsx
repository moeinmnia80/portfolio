"use client";

import { CompareSlider } from "@moeinmnia/motion/react";

import { Stage, demoImages } from "./shared";

export function CompareDemo() {
  return (
    <Stage>
      <CompareSlider
        initial={50}
        className="mx-auto aspect-video max-w-2xl overflow-hidden"
        before={<img src={demoImages[1]} alt="Gold artwork" className="size-full object-cover" width={800} height={600} loading="lazy" />}
        after={<img src={demoImages[2]} alt="Pomegranate artwork" className="size-full object-cover" width={800} height={600} loading="lazy" />}
      />
    </Stage>
  );
}
