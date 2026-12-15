"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** the look of every action button of the icon demos (copy, download) */
export const actionClass = "label border border-line px-3 py-2 text-dim transition hover:border-accent hover:text-paper";

/**
 * A copy button whose text is produced at click time (the SVG of an icon lives in the DOM, not in a string).
 * Clipboard access can be refused (insecure context, permissions): then the label says so instead of lying.
 */
export function CopyAction({
  getText,
  children,
  className = "",
}: {
  getText: () => string | null | undefined;
  children: ReactNode;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      type="button"
      className={`${actionClass} ${className}`}
      onClick={async () => {
        const text = getText();
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          setState("done");
        } catch {
          setState("failed");
        }
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 1500);
      }}
    >
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Copy failed" : children}</span>
    </button>
  );
}
