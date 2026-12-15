"use client";

import { useCopy } from "@/lib/use-copy";

interface Props {
  text: string;
}

export function CopyButton({ text }: Props) {
  const { copied, copy } = useCopy();

  return (
    <button type="button" aria-label="Copy to clipboard" className="label border-l border-line px-4 py-3.5 text-dim transition hover:text-paper" onClick={() => copy(text)}>
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
