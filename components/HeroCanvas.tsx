"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const DotField = dynamic(() => import("./DotField"), {
  ssr: false,
});

/** The WebGL chunk is fetched only after the page is idle, so it never touches LCP. */
export function HeroCanvas() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const show = () => setReady(true);
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(show);
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(show, 300);
    return () => clearTimeout(id);
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0">
      {ready && <DotField />}
    </div>
  );
}
