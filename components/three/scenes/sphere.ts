import {
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Points,
  ShaderMaterial,
  Vector2,
} from "three";

import { rng, type SceneFactory } from "../runtime";

/**
 * Particle sphere: a Fibonacci lattice of 12 000 points (6 500 on phones).
 * - rotates on its own and follows the pointer (yaw + tilt)
 * - click: a shock ring runs across the sphere from the click point
 * No glow: flat, opaque dots, so the sphere reads as a solid object instead of a light effect.
 * Everything is in the vertex shader: one draw call, no per-frame JS per particle.
 */
export const sphere: SceneFactory = ({ scene, camera, palette, pointer, size, pixelRatio, lite }) => {
  const N = lite ? 6500 : 12000;
  const rand = rng(21);
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N);
  const GOLDEN = 2.399963;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * GOLDEN;
    pos[i * 3] = Math.cos(th) * r;
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = Math.sin(th) * r;
    seed[i] = rand() ** 3; // mostly fine dust with a few bright stars
  }

  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("aS", new Float32BufferAttribute(seed, 1));

  const mat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uAspect: { value: 1 },
      uShockPos: { value: new Vector2() },
      uShock: { value: 2 },
      uPx: { value: pixelRatio },
      uDark: { value: palette.dark },
      uLight: { value: palette.light },
    },
    vertexShader: /* glsl */ `
      attribute float aS;
      uniform vec2 uShockPos;
      uniform float uAspect, uShock, uPx;
      varying float vA, vC, vGlow;

      vec2 ndcOf(vec3 p) {
        vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        return c.xy / c.w;
      }

      void main() {
        vec3 n = normalize(position);
        vec2 ndc = ndcOf(position);
        // only the camera-facing side reacts
        float facing = smoothstep(-0.15, 0.55, (modelViewMatrix * vec4(n, 0.0)).z);

        vec2 sd = (ndc - uShockPos) * vec2(uAspect, 1.0);
        float ring = exp(-pow((length(sd) - uShock * 1.7) * 6.5, 2.0)) * (1.0 - clamp(uShock / 1.3, 0.0, 1.0)) * facing;

        vec3 p = position + n * (ring * 0.22);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);

        float z = (modelMatrix * vec4(p, 1.0)).z;       // -1 back .. +1 front
        vA = 0.3 + 0.7 * smoothstep(-1.0, 1.0, z);
        vC = clamp(aS + ring * 0.35, 0.0, 1.0);
        vGlow = ring;

        gl_PointSize = (0.6 + aS * 1.0) * uPx * (0.7 + 0.3 * vA) * (6.2 / -mv.z) * (1.0 + ring * 1.0);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uDark, uLight;
      varying float vA, vC, vGlow;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        vec3 c = mix(uDark, uLight, vC);
        gl_FragColor = vec4(c, min(1.0, vA * 1.25));
      }`,
  });

  const group = new Group();
  group.add(new Points(geo, mat));
  scene.add(group);
  camera.position.set(0, 0, 3.35);

  let yaw = 0;
  let shockAt = -10;
  let now = 0;

  return {
    resize(w, h) {
      mat.uniforms.uAspect!.value = w / h;
      // keep the whole sphere visible on tall (phone) stages
      camera.position.z = w / h < 1 ? 3.35 / Math.max(w / h, 0.7) : 3.35;
      size.w = w;
      size.h = h;
    },
    update(t, dt) {
      now = t;
      yaw += dt * 0.18;
      group.rotation.y = yaw + pointer.x * 0.6;
      group.rotation.x = -pointer.y * 0.35;
      const u = mat.uniforms;
      u.uShock!.value = Math.min(t - shockAt, 2);
    },
    pulse(x, y) {
      (mat.uniforms.uShockPos!.value as Vector2).set(x, y);
      shockAt = now || performance.now() / 1000;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
};
