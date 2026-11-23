"use client";

import { ScrollFill } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function ScrollFillDemo() {
  return (
    <Stage>
      <ScrollFill as="p" className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
        Words light up one by one as this paragraph moves through the screen, and everything runs from a single scroll variable.
      </ScrollFill>
    </Stage>
  );
}
