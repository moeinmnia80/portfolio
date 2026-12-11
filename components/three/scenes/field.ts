import { BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, Vector2, Vector3, type Color } from "three";

import type { SceneFactory } from "../runtime";

const rgb = (c: Color) => new Vector3(c.r, c.g, c.b);

/** a full-screen triangle: three vertices cover the screen, and the vertex shader ignores the camera */
const triangle = () => {
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  return geo;
};

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`;

/**
 * Builds a scene from one fragment shader (see shaders.ts for the uniform contract). One draw call, one
 * triangle, no per-frame JS beyond a handful of uniforms; phones get fewer noise octaves. The pointer is
 * passed in 0..1, a click restarts `uPulse` at the click point.
 */
export const field =
  (fragmentShader: string): SceneFactory =>
  ({ scene, palette, pointer, lite }) => {
    const geo = triangle();
    const mat = new ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      defines: { OCT: lite ? 3 : 5 },
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: 1 },
        uPointer: { value: new Vector2(0.5, 0.5) },
        uActive: { value: 0 },
        uPulse: { value: 9 },
        uPulseAt: { value: new Vector2(0.5, 0.5) },
        uInk: { value: rgb(palette.ink) },
        uAccent: { value: rgb(palette.accent) },
        uAccent2: { value: rgb(palette.accent2) },
        uPaper: { value: rgb(palette.paper) },
      },
      vertexShader: VERT,
      fragmentShader,
    });
    const mesh = new Mesh(geo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);

    let pulseAt = -10;
    let now = 0;
    const u = mat.uniforms;

    return {
      resize(w, h) {
        u.uAspect!.value = w / h;
      },
      update(t) {
        now = t;
        u.uTime!.value = t;
        (u.uPointer!.value as Vector2).set(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5);
        u.uActive!.value = pointer.active;
        u.uPulse!.value = Math.min(t - pulseAt, 9);
      },
      pulse(x, y) {
        (u.uPulseAt!.value as Vector2).set(x * 0.5 + 0.5, y * 0.5 + 0.5);
        pulseAt = now || performance.now() / 1000;
      },
      dispose() {
        geo.dispose();
        mat.dispose();
      },
    };
  };
