"use client";

import { TypeLoop } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function TypeLoopDemo() {
  return (
    <Stage>
      <p className="text-3xl font-semibold tracking-tight md:text-5xl">
        I{" "}
        <TypeLoop
          className="text-accent"
          words={["design interfaces.", "build APIs.", "ship AI agents.", "publish tiny packages."]}
          speed={55}
          pause={1500}
        />
      </p>
    </Stage>
  );
}
