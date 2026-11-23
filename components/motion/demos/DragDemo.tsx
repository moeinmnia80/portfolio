"use client";

import { Drag } from "@moeinmnia/motion/react";

import { Stage } from "./shared";

export function DragDemo() {
  const cards = [
    ["-9deg", "bg-accent-2 text-on-accent-2"],
    ["0deg", "bg-accent text-on-accent"],
    ["9deg", "bg-paper text-ink"],
  ] as const;
  return (
    <Stage className="grid h-80 place-items-center overflow-hidden">
      <div className="flex">
        {cards.map(([rotate, color]) => (
          <Drag key={color} className={`${color} -mx-3 grid h-48 w-36 place-items-end p-4 shadow-2xl`} style={{ rotate }}>
            <span className="label opacity-70">drag me</span>
          </Drag>
        ))}
      </div>
    </Stage>
  );
}
