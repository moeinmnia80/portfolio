"use client";

import { HoverRoll } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function HoverRollDemo() {
  const linkCls = "inline-block border-b border-line pb-1 text-2xl font-semibold tracking-tight transition-colors hover:border-accent";
  return (
    <Stage className="grid gap-x-10 gap-y-7 grid-cols-[minmax(0,1fr)] sm:grid-cols-[repeat(2,minmax(0,1fr))]">
      {(
        [
          ["Same word, up", <HoverRoll key="a" parent="a">Selected work</HoverRoll>],
          ["Another word", <HoverRoll key="b" parent="a" to="See projects">Selected work</HoverRoll>],
          ["Direction down", <HoverRoll key="c" parent="a" direction="down" to="Go on">Selected work</HoverRoll>],
          ["Flip", <HoverRoll key="d" parent="a" effect="flip" to="Open it">Selected work</HoverRoll>],
          ["Blur", <HoverRoll key="e" parent="a" effect="blur" to="Say hello">Contact me</HoverRoll>],
          ["Center out, by word", <HoverRoll key="f" parent="a" from="center" by="words" step={90} to="Read more now">Read the story</HoverRoll>],
        ] as const
      ).map(([label, node]) => (
        <div key={label}>
          <p className="label mb-3 text-dim">{label}</p>
          <a href="#hover-roll" className={linkCls}>
            {node}
          </a>
        </div>
      ))}
    </Stage>
  );
}
