"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { LAZY_ROOT_MARGIN } from "@/constants/demo";
import { Skeleton } from "@/components/ui-lib/skeleton";

/**
 * Renders its children once the box is near the viewport, and keeps them mounted after that. A docs page can hold
 * dozens of live examples; only the ones you scroll to cost JavaScript, hydration and layout.
 */
export function LazyMount({ children, minHeight = "11rem" }: { children: ReactNode; minHeight?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: LAZY_ROOT_MARGIN },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  return (
    <div ref={ref} className="flex w-full flex-wrap items-center justify-center gap-4">
      {seen ? children : <Skeleton aria-hidden="true" style={{ minHeight, width: "100%" }} />}
    </div>
  );
}
