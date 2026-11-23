"use client";

import { useEffect, useRef } from "react";

const GAP = 30;
const R = 170;

/** Dot grid that swells and drifts away from the cursor. The frame loop sleeps once everything is at rest. */
export default function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // colors come from the active palette (globals.css): no color is hard-coded here
    const css = getComputedStyle(canvas);
    const HOT = css.getPropertyValue("--accent").trim() || "#ffc000";
    const BASE = css.getPropertyValue("--paper").trim() || "#f2f0ea";

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0,
      h = 0,
      dpr = 1,
      cols = 0,
      rows = 0,
      ox = 0,
      raf = 0;
    let state = new Float32Array(0); // per dot: dx, dy, swell
    const mouse = { x: -1e4, y: -1e4 };
    const t0 = performance.now();
    let touched = false;

    const tick = (now: number) => {
      raf = 0;
      const intro = !reduce && !touched && now - t0 < 1800;
      if (intro) {
        mouse.x = (w * (now - t0)) / 1800;
        mouse.y = h * 0.42;
      } else if (!touched) {
        mouse.x = mouse.y = -1e4;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const base = new Path2D();
      const hot = new Path2D();
      let moving = intro;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = (r * cols + c) * 3;
          const x = ox + c * GAP;
          const y = r * GAP + GAP / 2;
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.hypot(dx, dy);
          const k = d < R ? (1 - d / R) ** 2 : 0;
          const tx = d > 0 ? (dx / d) * k * 26 : 0;
          const ty = d > 0 ? (dy / d) * k * 26 : 0;
          const px = state[i]!,
            py = state[i + 1]!,
            ps = state[i + 2]!;
          state[i] = px + (tx - px) * 0.16;
          state[i + 1] = py + (ty - py) * 0.16;
          state[i + 2] = ps + (k - ps) * 0.16;
          if (
            Math.abs(tx - px) > 0.02 ||
            Math.abs(ty - py) > 0.02 ||
            Math.abs(k - ps) > 0.002
          )
            moving = true;

          const rad = 1.2 + state[i + 2]! * 2.8;
          const path = state[i + 2]! > 0.08 ? hot : base;
          path.moveTo(x + state[i]! + rad, y + state[i + 1]!);
          path.arc(x + state[i]!, y + state[i + 1]!, rad, 0, 6.2832);
        }
      }
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = BASE;
      ctx.fill(base);
      ctx.globalAlpha = 1;
      ctx.fillStyle = HOT;
      ctx.fill(hot);
      if (moving) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      cols = Math.floor(w / GAP) + 1;
      rows = Math.floor(h / GAP) + 1;
      ox = (w - (cols - 1) * GAP) / 2;
      state = new Float32Array(cols * rows * 3);
      wake();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      touched = true;
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      wake();
    };
    const onLeave = () => {
      mouse.x = mouse.y = -1e4;
      wake();
    };

    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    size();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="canvas-in absolute inset-0 h-full w-full"
    />
  );
}
