"use client";

import { ImageReveal } from "@moeinmnia/motion/react";
import { useState } from "react";

import { Choice, Replay, Stage, demoImages } from "./shared";

export function ImageRevealDemo() {
  const [axis, setAxis] = useState<"y" | "x">("y");
  const [strips, setStrips] = useState(7);
  const [run, setRun] = useState(0);
  return (
    <Stage className="grid gap-6">
      <div className="bg-panel p-4 md:p-8">
        <ImageReveal
          key={`${axis}-${strips}-${run}`}
          src={demoImages[0]!}
          alt="Abstract turquoise and lapis artwork"
          axis={axis}
          strips={strips}
          once={false}
          className="mx-auto aspect-video w-full max-w-2xl"
          imgProps={{ width: 800, height: 600 }}
        />
      </div>
      <div className="grid gap-3">
        <Choice label="axis" value={axis} options={["y", "x"] as const} onChange={setAxis} />
        <Choice label="strips" value={strips} options={[5, 7, 10] as const} onChange={setStrips} />
        <div>
          <Replay onClick={() => setRun((n) => n + 1)} />
        </div>
      </div>
    </Stage>
  );
}
