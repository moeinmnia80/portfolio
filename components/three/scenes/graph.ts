import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  Points,
  ShaderMaterial,
} from "three";

import type { SceneFactory } from "../runtime";

const rng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * A component graph, the thing perfscope draws: nodes (components) linked to their nearest
 * neighbours, a few "hot" nodes (performance findings) that pulse in the accent color.
 */
export const graph: SceneFactory = ({ scene, palette, pointer, lite }) => {
  const n = lite ? 46 : 84;
  const rand = rng(11);
  const nodes: [number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    // points in a flattened ball
    const u = rand() * 2 - 1;
    const a = rand() * Math.PI * 2;
    const r = Math.cbrt(rand()) * 2.4;
    const s = Math.sqrt(1 - u * u);
    nodes.push([r * s * Math.cos(a) * 1.25, r * u * 0.85, r * s * Math.sin(a)]);
  }

  // edges: each node to its two nearest neighbours (deduplicated)
  const seen = new Set<string>();
  const edges: number[] = [];
  nodes.forEach((p, i) => {
    nodes
      .map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2] as const)
      .filter(([j]) => j !== i)
      .sort((x, y) => x[1] - y[1])
      .slice(0, 2)
      .forEach(([j]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) return;
        seen.add(key);
        edges.push(...p, ...nodes[j]!);
      });
  });

  const group = new Group();
  group.scale.setScalar(0.82);
  scene.add(group);

  const lineGeo = new BufferGeometry();
  lineGeo.setAttribute("position", new Float32BufferAttribute(edges, 3));
  const lineMat = new LineBasicMaterial({
    color: palette.dim,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  });
  group.add(new LineSegments(lineGeo, lineMat));

  const heat = new Float32Array(n);
  for (let i = 0; i < n; i++) heat[i] = rand() > 0.86 ? 1 : rand() * 0.35;
  const pGeo = new BufferGeometry();
  pGeo.setAttribute("position", new Float32BufferAttribute(nodes.flat(), 3));
  pGeo.setAttribute("aHeat", new Float32BufferAttribute(heat, 1));
  const pMat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uCool: { value: palette.accent2 },
      uHot: { value: palette.accent },
    },
    vertexShader: /* glsl */ `
      attribute float aHeat;
      uniform float uTime;
      varying float vHeat;
      void main() {
        vHeat = aHeat;
        float pulse = aHeat > 0.9 ? 0.5 + 0.5 * sin(uTime * 2.4 + position.x * 3.0) : 0.0;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (46.0 + aHeat * 100.0 + pulse * 50.0) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uCool, uHot;
      varying float vHeat;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        float core = smoothstep(0.5, 0.0, r);
        vec3 c = mix(uCool, uHot, step(0.9, vHeat));
        gl_FragColor = vec4(c, core * (0.45 + vHeat * 0.55));
      }`,
  });
  group.add(new Points(pGeo, pMat));

  let spin = 0;
  return {
    update(t, dt) {
      pMat.uniforms.uTime!.value = t;
      spin += dt * 0.08;
      group.rotation.y = spin + pointer.x * 0.5;
      group.rotation.x = -pointer.y * 0.3;
    },
    dispose() {
      lineGeo.dispose();
      lineMat.dispose();
      pGeo.dispose();
      pMat.dispose();
    },
  };
};
