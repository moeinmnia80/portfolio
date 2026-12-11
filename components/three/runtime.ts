import { Color, PerspectiveCamera, Scene, WebGLRenderer, type Object3D } from "three";

export type Palette = {
  /** accent, darkened: the deep end of the particle gradient */
  dark: Color;
  /** accent, lightened: the bright end */
  light: Color;
  accent: Color;
  accent2: Color;
  paper: Color;
  /** secondary text color: used for lines and quiet marks */
  dim: Color;
  /** the route background */
  ink: Color;
  /**
   * Three hues for scenes that paint a whole field instead of particles (the grain scene). A palette can set
   * --wash-1..3; without them the washes fall back to the accents, so every palette works with every scene.
   */
  wash: [Color, Color, Color];
};

export type SceneCtx = {
  scene: Scene;
  /** for scenes that render off screen first (the grain scene draws its field into a small target) */
  renderer: WebGLRenderer;
  camera: PerspectiveCamera;
  palette: Palette;
  /** smoothed pointer, -1..1 (x right, y up) */
  pointer: { x: number; y: number; active: number };
  /** CSS pixel size of the stage */
  size: { w: number; h: number };
  pixelRatio: number;
  /** phones / low core count: scenes use fewer particles */
  lite: boolean;
  reduced: boolean;
};

export type SceneInstance = {
  update: (time: number, dt: number) => void;
  /** stage resized (camera aspect is already updated) */
  resize?: (w: number, h: number) => void;
  /** pointer pressed over the stage, in ndc */
  pulse?: (x: number, y: number) => void;
  dispose: () => void;
};

export type SceneFactory = (ctx: SceneCtx) => SceneInstance;

/** deterministic random numbers: the same picture on every load */
export const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const readColor = (cs: CSSStyleDeclaration, name: string, fallback: string) =>
  new Color(cs.getPropertyValue(name).trim() || fallback);

export const disposeTree = (root: Object3D) => {
  root.traverse((o) => {
    const m = o as unknown as {
      geometry?: { dispose(): void };
      material?: { dispose(): void } | { dispose(): void }[];
    };
    m.geometry?.dispose();
    if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
    else m.material?.dispose();
  });
};

/**
 * Mounts a scene into `host`. The loop runs only while the host is on screen and the tab is
 * visible; with reduced motion one still frame is drawn. Colors come from the route palette
 * (CSS variables), so a scene is re-colored by changing the palette, never the scene.
 * Returns a cleanup that releases the WebGL context.
 */
export function mountScene(host: HTMLElement, factory: SceneFactory): () => void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
  } catch {
    return () => {}; // no WebGL: the page still works, the stage stays empty
  }

  const cs = getComputedStyle(host);
  const accent = readColor(cs, "--accent", "#ffc247");
  const palette: Palette = {
    accent,
    accent2: readColor(cs, "--accent-2", "#46d3c0"),
    paper: readColor(cs, "--paper", "#f3efe6"),
    dim: readColor(cs, "--dim", "#a3a09a"),
    dark: accent.clone().multiplyScalar(0.55),
    light: accent.clone().lerp(new Color("#ffffff"), 0.38),
    ink: readColor(cs, "--ink", "#0d0d0e"),
    wash: [
      readColor(cs, "--wash-1", cs.getPropertyValue("--accent-2").trim() || "#46d3c0"),
      readColor(cs, "--wash-2", cs.getPropertyValue("--accent").trim() || "#ffc247"),
      readColor(cs, "--wash-3", cs.getPropertyValue("--paper").trim() || "#f3efe6"),
    ],
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = matchMedia("(max-width: 640px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;

  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "display:block;width:100%;height:100%";
  host.append(canvas);

  const pointer = { x: 0, y: 0, active: 0 };
  const target = { x: 0, y: 0, inside: false };
  const size = { w: 1, h: 1 };
  const pixelRatio = Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 2);
  const ctx: SceneCtx = { scene, renderer, camera, palette, pointer, size, pixelRatio, lite, reduced };
  const instance = factory(ctx);

  const resize = () => {
    size.w = host.clientWidth || 1;
    size.h = host.clientHeight || 1;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h;
    camera.updateProjectionMatrix();
    instance.resize?.(size.w, size.h);
    camera.updateProjectionMatrix();
    if (reduced) renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const toNdc = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: -(((e.clientY - r.top) / r.height) * 2 - 1),
      inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom,
    };
  };
  const onMove = (e: PointerEvent) => {
    const p = toNdc(e);
    target.x = p.x;
    target.y = p.y;
    target.inside = p.inside;
  };
  const onLeave = () => {
    target.inside = false;
    target.x = target.y = 0;
  };
  const onDown = (e: PointerEvent) => {
    const p = toNdc(e);
    if (p.inside) instance.pulse?.(p.x, p.y);
  };
  if (!reduced) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
  }

  let raf = 0;
  let last = performance.now();
  let visible = true;
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const k = Math.min(dt * 4, 1);
    pointer.x += (target.x - pointer.x) * k;
    pointer.y += (target.y - pointer.y) * k;
    pointer.active += ((target.inside ? 1 : 0) - pointer.active) * Math.min(dt * 5, 1);
    instance.update(now / 1000, dt);
    renderer.render(scene, camera);
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (reduced || raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  if (reduced) {
    instance.update(2.5, 0);
    renderer.render(scene, camera);
  } else wake();

  const io = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) wake();
  });
  io.observe(host);
  document.addEventListener("visibilitychange", wake);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", wake);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    instance.dispose();
    disposeTree(scene);
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
