import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  LinearFilter,
  Mesh,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderTarget,
} from "three";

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

const HASH = /* glsl */ `
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }`;

/**
 * Grain field, in two passes.
 *   1. The field: a slow, domain-warped gradient (fbm warped by fbm) in the palette's washes, drawn into a small
 *      render target. It is smooth by nature, so it needs a fraction of the screen's pixels, and it is the
 *      expensive part (about 20 noise lookups per pixel).
 *   2. The screen: that texture stretched over the canvas (bilinear), plus film grain that is re-rolled ~16
 *      times a second, one cell per CSS pixel. Cheap, and sharp at any pixel ratio.
 * This is ~15x fewer expensive pixels than doing everything at full resolution on a 2x display.
 *
 * - hover: the field bends around the pointer and a soft light follows it, the grain gets a little rougher
 * - click: a ripple ring runs out from the cursor and warps the field as it passes
 * The field is mixed in linear light and converted once, so the blends stay clean.
 */
export const grain: SceneFactory = ({ scene, renderer, camera, palette, pointer, pixelRatio, lite }) => {
  // the field is drawn at this fraction of the canvas' CSS size (not multiplied by the pixel ratio)
  const FIELD_SCALE = lite ? 0.3 : 0.45;

  const target = new WebGLRenderTarget(2, 2, {
    depthBuffer: false,
    generateMipmaps: false,
    minFilter: LinearFilter,
    magFilter: LinearFilter,
  });

  const fieldGeo = triangle();
  const fieldMat = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uRes: { value: new Vector2(1, 1) },
      uPointer: { value: new Vector2() },
      uActive: { value: 0 },
      uPulse: { value: 0 },
      uPulseAt: { value: new Vector2() },
      uInk: { value: rgb(palette.ink) },
      uA: { value: rgb(palette.wash[0]) },
      uB: { value: rgb(palette.wash[1]) },
      uC: { value: rgb(palette.wash[2]) },
    },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform float uTime, uActive, uPulse;
      uniform vec2 uRes, uPointer, uPulseAt;
      uniform vec3 uInk, uA, uB, uC;
      varying vec2 vUv;
      ${HASH}
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < ${lite ? 3 : 4}; i++) {
          v += a * noise(p);
          p = p * 2.03 + vec2(17.1, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 asp = vec2(uRes.x / uRes.y, 1.0);
        vec2 p = (vUv - 0.5) * asp;
        vec2 m = uPointer * 0.5 * asp;

        // the field bends around the pointer
        vec2 d = p - m;
        float r2 = dot(d, d);
        float lens = exp(-r2 * 7.0) * uActive;
        p -= d * lens * 0.45;

        // click: a ring runs outward and pushes the field as it passes
        vec2 pd = p - uPulseAt * 0.5 * asp;
        float pr = length(pd);
        float ring = exp(-pow((pr - (1.0 - uPulse) * 1.3) * 7.0, 2.0)) * uPulse;
        p += pd / (pr + 0.0001) * ring * 0.12;

        float t = uTime * 0.05;
        vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, 1.3) - t));
        vec2 r = vec2(fbm(p * 1.3 + 2.2 * q + vec2(1.7, 9.2) + t * 1.3),
                      fbm(p * 1.3 + 2.2 * q + vec2(8.3, 2.8) - t));
        float f = fbm(p * 1.1 + 2.4 * r);

        vec3 col = mix(uInk, uA, smoothstep(0.28, 0.62, f));
        col = mix(col, uB, smoothstep(0.42, 0.72, r.x) * 0.85);
        col = mix(col, uC, smoothstep(0.35, 0.8, q.y * f * 2.4) * 0.7);
        col += uC * exp(-r2 * 8.0) * uActive * 0.25; // the light that follows the pointer

        // keep the text corner (bottom left) calm
        col *= 0.62 + 0.38 * smoothstep(0.05, 1.2, vUv.x + vUv.y * 0.9);

        // stored display-ready: the target is 8 bit, and linear values would band in the darks
        gl_FragColor = vec4(pow(max(col, 0.0), vec3(1.0 / 2.2)), 1.0);
      }`,
  });
  const fieldScene = new Scene();
  const fieldMesh = new Mesh(fieldGeo, fieldMat);
  fieldMesh.frustumCulled = false;
  fieldScene.add(fieldMesh);

  const screenGeo = triangle();
  const screenMat = new ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uField: { value: target.texture },
      uTime: { value: 0 },
      uPx: { value: pixelRatio },
      uActive: { value: 0 },
    },
    vertexShader: VERT,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D uField;
      uniform float uTime, uPx, uActive;
      varying vec2 vUv;
      ${HASH}
      void main() {
        vec3 col = texture2D(uField, vUv).rgb;
        // grain: one cell per CSS pixel, re-rolled 16 times a second. It also dithers the 8 bit field.
        vec2 g = floor(gl_FragCoord.xy / uPx);
        float ft = floor(uTime * 16.0);
        vec3 n = vec3(hash(g + ft * 1.7), hash(g + ft * 2.3 + 11.0), hash(g + ft * 3.1 + 23.0));
        col += (mix(vec3(dot(n, vec3(0.3333))), n, 0.4) - 0.5) * (0.26 + 0.08 * uActive);
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const screenMesh = new Mesh(screenGeo, screenMat);
  screenMesh.frustumCulled = false;
  scene.add(screenMesh);

  let px = 0;
  let py = 0;
  let pulse = 0;

  return {
    resize(w, h) {
      (fieldMat.uniforms.uRes!.value as Vector2).set(w, h);
      target.setSize(Math.max(2, Math.round(w * FIELD_SCALE)), Math.max(2, Math.round(h * FIELD_SCALE)));
    },
    update(t, dt) {
      // a second, slower smoothing so the light trails the cursor a little
      const k = Math.min(dt * 3, 1);
      px += (pointer.x - px) * k;
      py += (pointer.y - py) * k;
      pulse *= Math.exp(-dt * 1.4);

      const f = fieldMat.uniforms;
      f.uTime!.value = t;
      (f.uPointer!.value as Vector2).set(px, py);
      f.uActive!.value = pointer.active;
      f.uPulse!.value = pulse;

      const s = screenMat.uniforms;
      s.uTime!.value = t;
      s.uActive!.value = pointer.active;

      // pass 1 into the small target; the runtime then draws pass 2 to the canvas
      renderer.setRenderTarget(target);
      renderer.render(fieldScene, camera);
      renderer.setRenderTarget(null);
    },
    pulse(x, y) {
      pulse = 1;
      (fieldMat.uniforms.uPulseAt!.value as Vector2).set(x, y);
    },
    dispose() {
      target.dispose();
      fieldGeo.dispose();
      fieldMat.dispose();
      screenGeo.dispose();
      screenMat.dispose();
    },
  };
};
