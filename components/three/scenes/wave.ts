import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Plane,
  Points,
  Raycaster,
  ShaderMaterial,
  Vector2,
  Vector3,
} from "three";

import { rng, type SceneFactory } from "../runtime";

/**
 * Particle ocean: a 140 x 115 jittered grid (19 000 points; 90 x 75 on phones) with the same two
 * travelling waves as the original, seen from a tilted camera.
 * - click: a ring expands from the click point and fades
 */
export const wave: SceneFactory = ({ scene, camera, palette, pointer, pixelRatio, lite }) => {
  const COLS = lite ? 90 : 140;
  const ROWS = lite ? 75 : 115;
  const COUNT = COLS * ROWS;
  const rand = rng(5);
  const pos = new Float32Array(COUNT * 3);
  const seed = new Float32Array(COUNT);
  let k = 0;
  for (let r = 0; r < ROWS; r++) {
    const ny = (r / (ROWS - 1)) * 2 - 1;
    for (let c = 0; c < COLS; c++) {
      const nx = (c / (COLS - 1)) * 2 - 1;
      pos[k * 3] = nx * 1.15 + (rand() - 0.5) * (1.5 / COLS);
      pos[k * 3 + 1] = 0;
      pos[k * 3 + 2] = ny * 1.15 + (rand() - 0.5) * (1.5 / ROWS);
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
      uShockPos: { value: new Vector2(9, 9) },
      uShock: { value: 9 },
      uPx: { value: pixelRatio },
      uDark: { value: palette.dark },
      uLight: { value: palette.light },
    },
    vertexShader: /* glsl */ `
      attribute float aS;
      uniform float uTime, uShock, uPx;
      uniform vec2 uShockPos;
      varying float vA, vC;

      void main() {
        vec2 p = position.xz;
        float w1 = sin(p.x * 3.5 + uTime * 1.2) * cos(p.y * 2.5 + uTime * 0.9);
        float w2 = sin((p.x + p.y) * 5.0 - uTime * 1.6) * 0.4;
        float h = (w1 + w2) * 0.16;

        // click ring: a crest travelling outwards, fading with age
        float sd = length(p - uShockPos);
        float crest = exp(-pow((sd - uShock * 1.5) * 7.0, 2.0)) * (1.0 - clamp(uShock / 1.6, 0.0, 1.0));
        h += crest * 0.34;

        vec4 mv = modelViewMatrix * vec4(p.x, h, p.y, 1.0);
        float z = (modelMatrix * vec4(p.x, h, p.y, 1.0)).z;
        float edge = smoothstep(1.15, 0.75, max(abs(p.x), abs(p.y)));
        vA = (0.25 + 0.75 * smoothstep(-1.0, 1.0, -z)) * edge;
        vC = clamp(aS * 0.6 + (w1 + 1.0) * 0.35 + crest * 0.6, 0.0, 1.0);
        gl_PointSize = (0.7 + aS * 0.95) * uPx * (6.4 / -mv.z) * (1.0 + crest * 1.6);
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

  const ray = new Raycaster();
  const plane = new Plane(new Vector3(0, 1, 0), 0); // water surface, in the group's space
  const hit = new Vector3();
  const aim = new Vector2();
  let shockAt = -10;
  let now = 0;

  /** pointer (ndc) -> point on the water, in the water's own coordinates */
  const onWater = (x: number, y: number, out: Vector2) => {
    group.updateMatrixWorld();
    aim.set(x, y);
    ray.setFromCamera(aim, camera);
    const inv = group.matrixWorld.clone().invert();
    const o = ray.ray.origin.clone().applyMatrix4(inv);
    const dir = ray.ray.direction.clone().transformDirection(inv);
    const t = -(plane.normal.dot(o) + plane.constant) / plane.normal.dot(dir);
    if (!Number.isFinite(t) || t < 0) return false;
    hit.copy(o).addScaledVector(dir, t);
    out.set(hit.x, hit.z);
    return true;
  };

  return {
    resize(w, h) {
      const aspect = w / h;
      // fit the water's width: wide stages see all of it, tall ones a centre slice
      const fov = (camera.fov * Math.PI) / 180;
      camera.position.set(0, 0.55, Math.max(2.6, 1.45 / (Math.tan(fov / 2) * Math.min(aspect, 1.9))));
      camera.lookAt(0, -0.05, 0);
    },
    update(t) {
      now = t;
      const u = mat.uniforms;
      u.uTime!.value = t;
      group.rotation.y = pointer.x * 0.25;
      group.rotation.x = 0.55 + pointer.y * 0.15;

      u.uShock!.value = Math.min(t - shockAt, 9);
    },
    pulse(x, y) {
      const p = new Vector2();
      if (onWater(x, y, p)) {
        (mat.uniforms.uShockPos!.value as Vector2).copy(p);
        shockAt = now || performance.now() / 1000;
      }
    },
    dispose() {
      geo.dispose();
      mat.dispose();
    },
  };
};
