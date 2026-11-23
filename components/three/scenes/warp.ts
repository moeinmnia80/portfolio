import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Mesh,
  ShaderMaterial,
  Uint16BufferAttribute,
  Vector2,
} from "three";

import { rng, type SceneFactory } from "../runtime";

/**
 * Warp field: 320 light streaks flying at the viewer (180 on phones), 70% in the accent color and
 * 30% cool white, with the same 1600-unit depth, perspective and tail-length rules as the original.
 * - hover: the vanishing point follows the pointer, so you steer through the field
 * - click: hyperspace. Speed and streak length surge, then ease back
 * Streaks are camera-facing quads built in the vertex shader (real thickness, one draw call).
 */
export const warp: SceneFactory = ({ scene, palette, pointer, size, pixelRatio, lite }) => {
  const N = lite ? 180 : 320;
  const rand = rng(33);

  // 4 corners per streak: position.x = 0 head / 1 tail, position.y = -1 / +1 side
  const corners = new Float32Array(N * 4 * 3);
  const xy = new Float32Array(N * 4 * 2);
  const meta = new Float32Array(N * 4 * 3); // z0, tail factor, accent(1) / cool(0)
  const index = new Uint16Array(N * 6);
  for (let i = 0; i < N; i++) {
    const x = (rand() - 0.5) * 2400;
    const y = (rand() - 0.5) * 2400;
    const z0 = rand() * 1590;
    const len = 1.4 + rand() * 1.8;
    const gold = rand() > 0.3 ? 1 : 0;
    for (let c = 0; c < 4; c++) {
      const v = i * 4 + c;
      corners.set([c < 2 ? 0 : 1, c % 2 ? 1 : -1, 0], v * 3);
      xy.set([x, y], v * 2);
      meta.set([z0, len, gold], v * 3);
    }
    index.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2], i * 6);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(corners, 3));
  geo.setAttribute("aXY", new Float32BufferAttribute(xy, 2));
  geo.setAttribute("aMeta", new Float32BufferAttribute(meta, 3));
  geo.setIndex(new Uint16BufferAttribute(index, 1));

  const cool = new Color().copy(palette.paper).lerp(palette.accent2, 0.35);
  const mat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    uniforms: {
      uTravel: { value: 0 },
      uStretch: { value: 1 },
      uFov: { value: 420 },
      uHalf: { value: new Vector2(400, 300) },
      uCenter: { value: new Vector2() },
      uPx: { value: 1 },
      uGold: { value: palette.light },
      uCool: { value: cool },
    },
    vertexShader: /* glsl */ `
      attribute vec2 aXY;
      attribute vec3 aMeta;
      uniform float uTravel, uStretch, uFov, uPx;
      uniform vec2 uHalf, uCenter;
      varying float vT, vAlpha, vGold;

      void main() {
        float range = 1590.0;
        float z = mod(aMeta.x - uTravel, range) + 10.0;
        float zt = z + 240.0 * aMeta.y * uStretch;

        vec2 head = uCenter + aXY / z * uFov;
        vec2 tail = uCenter + aXY / zt * uFov;
        vec2 dir = tail - head;
        dir = length(dir) > 0.0001 ? normalize(dir) : vec2(0.0, 1.0);

        float depth = max(0.0, 1.0 - z / 1600.0);
        float thick = max(0.8, depth * 2.4);
        vec2 p = mix(head, tail, position.x) + vec2(-dir.y, dir.x) * position.y * thick * 0.5;

        vT = position.x;
        vAlpha = min(0.95, depth * 1.2);
        vGold = aMeta.z;
        gl_Position = vec4(p.x / uHalf.x, -p.y / uHalf.y, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uGold, uCool;
      varying float vT, vAlpha, vGold;
      void main() {
        // bright head, 45% at 40% of the tail, gone at the end
        float fade = vT < 0.4 ? mix(1.0, 0.45, vT / 0.4) : mix(0.45, 0.0, (vT - 0.4) / 0.6);
        gl_FragColor = vec4(mix(uCool, uGold, vGold), vAlpha * fade);
      }`,
  });
  void pixelRatio;

  const mesh = new Mesh(geo, mat);
  mesh.frustumCulled = false; // positions are computed in the shader
  scene.add(mesh);

  let travel = 0;
  let boost = 0;
  let curX = 0;
  let curY = 0;

  return {
    resize(w, h) {
      (mat.uniforms.uHalf!.value as Vector2).set(w / 2, h / 2);
      // keep the tunnel proportions on very large or very small stages
      mat.uniforms.uFov!.value = 420 * Math.min(Math.max(Math.min(w, h) / 620, 0.8), 1.7);
      size.w = w;
      size.h = h;
    },
    update(t, dt) {
      boost *= Math.exp(-dt * 1.6);
      travel += 1150 * (1 + boost * 3.2) * dt;
      // vanishing point steers away from the pointer, like the original (up to 200px)
      curX += (pointer.x * 200 * pointer.active - curX) * Math.min(dt * 3.5, 1);
      curY += (-pointer.y * 200 * pointer.active - curY) * Math.min(dt * 3.5, 1);
      const u = mat.uniforms;
      u.uTravel!.value = t === 2.5 && dt === 0 ? 800 : travel;
      u.uStretch!.value = 1 + boost * 1.6;
      (u.uCenter!.value as Vector2).set(-curX, -curY);
    },
    pulse() {
      boost = 1;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
};
