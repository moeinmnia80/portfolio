"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Copy text to the clipboard; `copied` stays true for `resetMs`. A blocked clipboard fails silently (the text is still on screen). */
export function useCopy(resetMs = 1500) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), resetMs);
      } catch {
        /* clipboard unavailable */
      }
    },
    [resetMs],
  );
  return { copied, copy };
}
