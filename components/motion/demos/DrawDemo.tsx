"use client";

import { Draw } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function DrawDemo() {
  return (
    <Stage className="grid place-items-center">
      <Draw className="w-full max-w-md text-accent">
        <svg viewBox="0 0 220 120" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" role="img" aria-label="A hand-drawn loop">
          <path d="M10 90c30-80 60 40 90-20s50-50 70 0 30 40 40 20" />
          <circle cx="110" cy="60" r="34" />
        </svg>
      </Draw>
    </Stage>
  );
}
