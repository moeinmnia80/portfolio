"use client";

import { useCopy } from "@/lib/use-copy";

export function CopyChip({ text, label, className = "" }: { text: string; label: string; className?: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      className={`label border border-line bg-ink/70 px-3 py-2 text-dim backdrop-blur transition hover:border-accent hover:text-paper ${className}`}
      aria-label={`Copy ${label}`}
      onClick={() => copy(text)}
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
