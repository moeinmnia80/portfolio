import { AdditiveBlending, BufferGeometry, Float32BufferAttribute, Group, Points, ShaderMaterial } from "three";

import { rng, type SceneFactory } from "../runtime";

/**
 * Sea: one flat sheet of fine particles (210 x 100 jittered grid, 120 x 60 on phones) lying like open
 * water, three swells travelling towards the viewer. Seen from a low angle, so the far rows meet at a
 * soft horizon. The only pointer reaction is a slight turn of the whole sheet.
 * All motion is in the vertex shader: one draw call, no per-frame JS per particle.
 */
export const sea: SceneFactory = ({ scene, camera, palette, pointer, pixelRatio, lite }) => {
  const COLS = lite ? 120 : 210;
  const ROWS = lite ? 60 : 100;
  const W = 3.3; // half width of the sheet
  const D = 2.7; // half depth
  const rand = rng(8);
  const pos = new Float32Array(COLS * ROWS * 3);
  const seed = new Float32Array(COLS * ROWS);
  let k = 0;
  for (let r = 0; r < ROWS; r++) {
    const nz = (r / (ROWS - 1)) * 2 - 1;
    for (let c = 0; c < COLS; c++) {
      const nx = (c / (COLS - 1)) * 2 - 1;
      pos[k * 3] = nx * W + (rand() - 0.5) * ((2 * W) / COLS);
      pos[k * 3 + 1] = 0;
      pos[k * 3 + 2] = nz * D + (rand() - 0.5) * ((2 * D) / ROWS);
      seed[k++] = rand() ** 2;
    }
  }

  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("aS", new Float32BufferAttribute(seed, 1));

  const mat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPx: { value: pixelRatio },
      uDark: { value: palette.dark },
      uLight: { value: palette.light },
    },
    vertexShader: /* glsl */ `
      attribute float aS;
      uniform float uTime, uPx;
      varying float vA, vC;

      float swell(vec2 p, float t) {
        float a = sin(p.y * 1.9 - t * 0.85 + sin(p.x * 0.9 + t * 0.2) * 0.8) * 0.15; // long swell, towards you
        float b = sin(p.x * 1.6 + p.y * 1.2 + t * 0.6) * 0.07;                      // cross swell
        float c = sin(p.x * 3.4 - p.y * 2.6 - t * 1.35) * 0.03;                     // chop
        return a + b + c;
      }

      void main() {
        vec2 p = position.xz;
        float h = swell(p, uTime);
        vec4 mv = modelViewMatrix * vec4(p.x, h, p.y, 1.0);

        float far = smoothstep(-${D.toFixed(2)}, -${(D * 0.3).toFixed(2)}, p.y);
        float near = smoothstep(${D.toFixed(2)}, ${(D * 0.78).toFixed(2)}, p.y);
        float side = smoothstep(${W.toFixed(2)}, ${(W * 0.72).toFixed(2)}, abs(p.x));
        vA = far * near * side * (0.4 + 0.6 * smoothstep(-0.2, 0.25, h));
        vC = clamp(0.22 + h * 2.8 + aS * 0.35, 0.0, 1.0);
        gl_PointSize = (0.7 + aS * 0.95) * uPx * (6.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uDark, uLight;
      varying float vA, vC;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        gl_FragColor = vec4(mix(uDark, uLight, vC), min(1.0, vA * 1.7) * (1.0 - d * 1.6));
      }`,
  });

  const group = new Group();
  group.add(new Points(geo, mat));
  scene.add(group);

  return {
    resize(w, h) {
      // narrow stages: step back so the sheet keeps its width
      const z = 3.5 * Math.max(1, 1.55 / (w / h));
      camera.position.set(0, 0.95, z);
      camera.lookAt(0, -0.1, -0.5);
    },
    update(t) {
      mat.uniforms.uTime!.value = t;
      group.rotation.y = pointer.x * 0.1;
      group.rotation.x = pointer.y * 0.04;
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
};
