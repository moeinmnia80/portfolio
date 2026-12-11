"use client";

import { useEffect, useRef } from "react";

const scenes = {
  sphere: () => import("./scenes/sphere").then((m) => m.sphere),
  wave: () => import("./scenes/wave").then((m) => m.wave),
  warp: () => import("./scenes/warp").then((m) => m.warp),
  sea: () => import("./scenes/sea").then((m) => m.sea),
  silk: () => import("./scenes/silk").then((m) => m.silk),
  grain: () => import("./scenes/grain").then((m) => m.grain),
  terrain: () => import("./scenes/terrain").then((m) => m.terrain),
  ripple: () => import("./scenes/ripple").then((m) => m.ripple),
  mesh: () => import("./scenes/mesh").then((m) => m.mesh),
} as const;

export type SceneName = keyof typeof scenes;

/**
 * A decorative three.js stage. three.js is fetched only when the stage is near the viewport and
 * the browser is idle, so it never competes with the first paint. The canvas is aria-hidden.
 */
export function ThreeStage({
  scene,
  className = "",
}: {
  scene: SceneName;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    const start = async () => {
      const [{ mountScene }, factory] = await Promise.all([
        import("./runtime"),
        scenes[scene](),
      ]);
      if (cancelled) return;
      stop = mountScene(el, factory);
      el.dataset.ready = "true";
    };

    let idle = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        idle =
          typeof requestIdleCallback === "function"
            ? requestIdleCallback(start, { timeout: 1200 })
            : (setTimeout(start, 200) as unknown as number);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      else clearTimeout(idle);
      stop?.();
    };
  }, [scene]);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className={`canvas-in pointer-events-none absolute inset-0 ${className}`}
    />
  );
}
