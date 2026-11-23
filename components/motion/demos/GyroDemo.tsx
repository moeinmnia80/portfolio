"use client";

import { GyroCard3D, Tilt } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function GyroDemo() {
  return (
    <Stage className="grid gap-4 grid-cols-[minmax(0,1fr)] md:grid-cols-[repeat(3,minmax(0,1fr))]">
      {[
        ["Layers", "Z 48px"],
        ["Glare", "specular"],
        ["Tilt", "±15°"],
      ].map(([title, tag]) => (
        <GyroCard3D key={title} maxTilt={15} className="flex min-h-56 flex-col justify-between border border-line bg-panel p-6">
          <div data-gyro3d-layer="" style={{ ["--z" as string]: "24px" }} className="label flex justify-between text-dim">
            <span>depth</span>
            <span className="text-accent">{tag}</span>
          </div>
          <h3 data-gyro3d-layer="" style={{ ["--z" as string]: "48px" }} className="text-3xl font-semibold tracking-tight">
            {title}
          </h3>
        </GyroCard3D>
      ))}
    </Stage>
  );
}
