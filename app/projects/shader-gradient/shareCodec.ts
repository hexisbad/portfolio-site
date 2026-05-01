export interface GradientState {
  colors: string[];
  rotation: number;
  scale: number;
  speed: number;
}

export const SPEED_MIN = 0.1;
export const SPEED_MAX = 3;
export const SCALE_MIN = 0.25;
export const SCALE_MAX = 4;

const HEX_RE = /^#?[0-9a-fA-F]{6}$/;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function normalizeHex(input: string): string | null {
  if (!HEX_RE.test(input)) return null;
  const v = input.startsWith("#") ? input : `#${input}`;
  return v.toLowerCase();
}

export function encodeGradient(state: GradientState): string {
  const params = new URLSearchParams();
  params.set("c", state.colors.map((c) => c.replace("#", "")).join("-"));
  params.set("r", state.rotation.toFixed(3));
  params.set("s", state.scale.toFixed(3));
  params.set("t", state.speed.toFixed(3));
  return params.toString();
}

export function decodeGradient(
  params: URLSearchParams
): Partial<GradientState> | null {
  const out: Partial<GradientState> = {};
  const c = params.get("c");
  if (c) {
    const colors = c
      .split("-")
      .map(normalizeHex)
      .filter((x): x is string => x !== null);
    if (colors.length >= 2) out.colors = colors;
  }
  const r = params.get("r");
  if (r !== null && Number.isFinite(Number(r))) out.rotation = Number(r);
  const s = params.get("s");
  if (s !== null && Number.isFinite(Number(s))) {
    out.scale = clamp(Number(s), SCALE_MIN, SCALE_MAX);
  }
  const t = params.get("t");
  if (t !== null && Number.isFinite(Number(t))) {
    out.speed = clamp(Number(t), SPEED_MIN, SPEED_MAX);
  }
  return Object.keys(out).length ? out : null;
}

export function buildShareUrl(state: GradientState): string {
  if (typeof window === "undefined") return "";
  const u = new URL(window.location.href);
  u.search = encodeGradient(state);
  return u.toString();
}

export function buildShaderSource(state: GradientState): string {
  const colorLines = state.colors
    .map(
      (hex, i) =>
        `  vec3 color${i} = vec3(${hexToRgbTuple(hex).join(", ")}); // ${hex}`
    )
    .join("\n");

  return `// Customizable Shader Gradient — exported settings
// rotation: ${state.rotation.toFixed(3)} rad, scale: ${state.scale.toFixed(
    3
  )}, speed: ${state.speed.toFixed(3)}

uniform float iTime;
uniform vec2  iResolution;

${colorLines}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  float mr = min(iResolution.x, iResolution.y);
  vec2 uv = (fragCoord * 2.0 - iResolution.xy) / mr;

  float c = cos(${state.rotation.toFixed(3)});
  float s = sin(${state.rotation.toFixed(3)});
  uv = mat2(c, -s, s, c) * uv;
  uv *= ${state.scale.toFixed(3)};

  float d = -iTime * 0.05 * ${state.speed.toFixed(3)};
  float a = 0.0;
  for (float i = 0.0; i < 8.0; ++i) {
    a += cos(i - d - a * uv.x);
    d += sin(uv.y * i + a);
  }
  d += iTime * 0.1 * ${state.speed.toFixed(3)};

  float t = cos(a + d) * 0.5 + 0.5;
  // TODO: replace with multi-color palette mix using color0..color${
    state.colors.length - 1
  }
  vec3 col = mix(color0, color${state.colors.length - 1}, t);
  gl_FragColor = vec4(col, 1.0);
}
`;
}

function hexToRgbTuple(hex: string): [string, string, string] {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return [r.toFixed(3), g.toFixed(3), b.toFixed(3)];
}
