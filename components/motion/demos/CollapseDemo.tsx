"use client";

import { useState } from "react";
import { Collapse } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

const faq = [
  ["Why is it smooth?", "It animates grid-template-rows from 0fr to 1fr, so nothing is measured in JavaScript."],
  ["Does it cause layout thrash?", "No. Everything else animates transform and opacity on the compositor."],
  ["And with reduced motion?", "Transitions are switched off and every state is still reachable."],
];

export function CollapseDemo() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Stage className="grid gap-2">
      {faq.map(([q, a], i) => (
        <div key={q} className="border border-line bg-panel">
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className="flex min-h-12 w-full items-center justify-between px-4 text-left font-semibold"
          >
            {q}
            <span aria-hidden="true" className="text-accent">
              {open === i ? "–" : "+"}
            </span>
          </button>
          <Collapse open={open === i}>
            <p className="border-t border-line px-4 py-3 text-dim">{a}</p>
          </Collapse>
        </div>
      ))}
    </Stage>
  );
}
