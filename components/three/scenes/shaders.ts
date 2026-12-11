/**
 * Fragment shaders of the full-screen "field" scenes. Plain strings with no three.js import, so the same
 * source can be compiled by the site (three's ShaderMaterial) or by any plain WebGL harness.
 *
 * Contract (see field.ts): every shader reads the same uniforms, so a scene is re-colored by the route
 * palette (--ink, --accent, --accent-2, --paper), never by editing the shader.
 *   uTime      seconds
 *   uAspect    width / height of the stage
 *   uPointer   smoothed pointer, 0..1 (x right, y up)
 *   uActive    0..1, how much the pointer is over the stage
 *   uPulse     seconds since the last click (large = no pulse)
 *   uPulseAt   where that click happened, 0..1
 * OCT (noise octaves) is a define: 5 on desktop, 3 on phones.
 */

const COMMON = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime, uAspect, uActive, uPulse;
  uniform vec2 uPointer, uPulseAt;
  uniform vec3 uInk, uAccent, uAccent2, uPaper;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  vec2 hash2(vec2 p) { return vec2(hash(p), hash(p + vec2(37.7, 91.3))); }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float a = 0.5, s = 0.0;
    for (int i = 0; i < OCT; i++) {
      s += a * noise(p);
      p = p * 2.03 + vec2(17.1, 9.2);
      a *= 0.5;
    }
    return s;
  }
  /** stage coordinates: y -0.5..0.5, x scaled by the aspect, so shapes stay round */
  vec2 stage(vec2 uv) { return (uv - 0.5) * vec2(uAspect, 1.0); }
  /** anti-aliased line of width w (in units of the value's own pixel footprint) around integer values of v */
  float isoline(float v, float w) {
    float fw = min(fwidth(v), 0.5);
    float d = abs(fract(v - 0.5) - 0.5);
    return 1.0 - smoothstep(0.0, fw * w, d);
  }
`;

/**
 * TERRAIN: topographic contour lines of a slowly drifting height field, with one broad peak on the right.
 * The pointer raises its own small hill (rings bunch up under the cursor) with a crosshair and a marker;
 * a click sends an elevation ring across the map. Every fifth line is heavier, like a real survey map.
 */
export const TERRAIN = /* glsl */ `${COMMON}
  void main() {
    vec2 p = stage(vUv);
    vec2 m = stage(uPointer);
    float t = uTime * 0.018;

    vec2 q = p * 1.5;
    q += 0.38 * vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3) - t));
    float h = fbm(q * 1.35 + vec2(t, -t * 0.6));

    vec2 pk = p - vec2(0.2 * uAspect, 0.0);
    h += 0.95 * exp(-dot(pk, pk) * 1.6);

    vec2 d = p - m;
    h += uActive * 0.5 * exp(-dot(d, d) * 16.0);
    float pr = length(p - stage(uPulseAt));
    h += 0.3 * exp(-pow((pr - uPulse * 0.65) * 13.0, 2.0)) * (1.0 - clamp(uPulse / 2.6, 0.0, 1.0));

    float v = h * 15.0;
    float minor = isoline(v, 1.2);
    float major = isoline(v / 5.0, 1.0) * 0.9;
    float heat = smoothstep(0.55, 1.45, h);

    vec3 col = uInk + uAccent * 0.07 * smoothstep(0.8, 1.5, h);
    vec3 faint = mix(uInk, uPaper, 0.2);
    vec3 lineCol = mix(faint, uAccent, heat);
    float a = (minor * (0.28 + 0.72 * heat)) + major * (0.22 + 0.5 * heat);
    col = mix(col, lineCol, clamp(a, 0.0, 1.0));

    float px = fwidth(p.y);
    float cross = (1.0 - smoothstep(px * 0.4, px * 1.4, abs(p.x - m.x)))
                + (1.0 - smoothstep(px * 0.4, px * 1.4, abs(p.y - m.y)));
    col = mix(col, uPaper, clamp(cross, 0.0, 1.0) * 0.09 * uActive);
    float box = step(max(abs(d.x), abs(d.y)), px * 5.0);
    col = mix(col, uAccent, box * uActive);

    col *= 1.0 - 0.4 * smoothstep(0.55, 1.15, length((vUv - 0.5) * 1.6));
    gl_FragColor = vec4(col, 1.0);
  }`;

/** RIPPLE: interference of three drifting wave sources (and the pointer), drawn as contour fringes */
export const RIPPLE = /* glsl */ `${COMMON}
  void main() {
    vec2 p = stage(vUv);
    vec2 m = stage(uPointer);
    float t = uTime * 0.25;
    float f = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec2 s = vec2(0.42 * sin(t * (0.7 + fi * 0.31) + fi * 2.1) * uAspect * 0.8,
                    0.28 * cos(t * (0.5 + fi * 0.27) + fi * 1.3));
      f += sin(length(p - s) * 38.0 - uTime * 1.1);
    }
    f += uActive * 1.6 * sin(length(p - m) * 38.0 - uTime * 2.0);
    float pr = length(p - stage(uPulseAt));
    f += 2.0 * exp(-pow((pr - uPulse * 0.7) * 9.0, 2.0)) * (1.0 - clamp(uPulse / 2.6, 0.0, 1.0));
    f /= (3.0 + uActive);

    float v = f * 0.5 + 0.5;
    float line = isoline(v * 7.0, 1.1);
    vec3 col = uInk + uAccent2 * 0.05 * v;
    col = mix(col, mix(uAccent, uPaper, v * v), line * (0.35 + 0.65 * v));
    col *= 1.0 - 0.35 * smoothstep(0.5, 1.2, length((vUv - 0.5) * 1.5));
    gl_FragColor = vec4(col, 1.0);
  }`;

/** MESH: a perspective floor grid rolling towards the viewer, a striped sun on the horizon, a few stars */
export const MESH = /* glsl */ `${COMMON}
  void main() {
    vec2 uv = stage(vUv);
    float horizon = -0.04 + (uPointer.y - 0.5) * 0.06 * uActive;
    float y = uv.y - horizon;
    vec3 col = uInk;

    if (y < 0.0) {
      float z = 0.28 / -y;
      float x = uv.x * z + (uPointer.x - 0.5) * 3.0 * uActive;
      float gz = z * 0.9 - uTime * 0.9;
      float gx = x * 0.9;
      float lx = isoline(gx, 1.1);
      float lz = isoline(gz, 1.1);
      float fade = exp(-z * 0.1);
      float line = max(lx, lz) * fade;
      float ripple = exp(-pow((z - 2.0 - uPulse * 7.0) * 0.9, 2.0)) * (1.0 - clamp(uPulse / 2.4, 0.0, 1.0));
      col += uAccent * line * (0.75 + ripple * 1.6);
      col += uAccent2 * 0.05 * exp(y * 6.0);
    } else {
      vec2 s = uv - vec2(0.0, horizon + 0.2);
      float disc = 1.0 - smoothstep(0.0, fwidth(length(s)) * 1.5, length(s) - 0.17);
      float stripe = (s.y > 0.0) ? 1.0 : step(0.0, sin(s.y * 90.0 - 1.2) + 0.9 + s.y * 5.0);
      vec3 sun = mix(uAccent, uAccent2, smoothstep(-0.17, 0.17, s.y));
      col = mix(col, sun, disc * stripe);
      col += uAccent * 0.14 * exp(-y * 9.0);
      col += uPaper * 0.5 * step(0.9965, hash(floor(vUv * vec2(uAspect, 1.0) * 160.0))) * smoothstep(0.1, 0.5, y);
    }
    col += uAccent * 0.2 * exp(-abs(y) * 40.0);
    gl_FragColor = vec4(col, 1.0);
  }`;
