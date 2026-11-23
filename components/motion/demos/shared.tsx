"use client";

import { type ReactNode } from "react";

export function Choice<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="label flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-dim">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`px-3 py-2 transition ${
            value === o ? "bg-accent text-on-accent" : "border border-line text-dim hover:text-paper"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export const Replay = ({ onClick }: { onClick: () => void }) => (
  <button type="button" onClick={onClick} className="label border border-line px-3 py-2 text-dim transition hover:text-paper">
    ↻ Replay
  </button>
);

export const Stage = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`border border-line bg-ink p-5 md:p-7 ${className}`}>{children}</div>
);

/* ---------------------------------- text ---------------------------------- */

/** placeholder images of the demos */
export const demoImages = ["/demo/firouzeh.svg", "/demo/zar.svg", "/demo/anari.svg"];
