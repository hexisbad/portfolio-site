import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMemo, useRef } from "react";

export const MAX_COLORS = 8;

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float iTime;
  uniform vec2 iResolution;
  uniform float uRotation;
  uniform float uScale;
  uniform float uSpeed;
  uniform vec3 uColors[${MAX_COLORS}];
  uniform int uColorCount;
  varying vec2 vUv;

  // Sample the user palette at t in [0,1] using a smoothstep mix.
  vec3 paletteMix(float t) {
    int n = uColorCount;
    if (n <= 1) return uColors[0];
    float scaled = clamp(t, 0.0, 0.9999) * float(n - 1);
    int idx = int(floor(scaled));
    float f = fract(scaled);
    vec3 c0 = uColors[0];
    vec3 c1 = uColors[0];
    for (int i = 0; i < ${MAX_COLORS}; ++i) {
      if (i == idx) c0 = uColors[i];
      if (i == idx + 1) c1 = uColors[i];
    }
    return mix(c0, c1, smoothstep(0.0, 1.0, f));
  }

  void main() {
    vec2 fragCoord = vUv * iResolution;
    float mr = min(iResolution.x, iResolution.y);
    vec2 uv = (fragCoord * 2.0 - iResolution.xy) / mr;

    float c = cos(uRotation);
    float s = sin(uRotation);
    uv = mat2(c, -s, s, c) * uv;
    uv *= uScale;

    float d = -iTime * 0.05 * uSpeed;
    float a = 0.0;
    for (float i = 0.0; i < 8.0; ++i) {
      a += cos(i - d - a * uv.x);
      d += sin(uv.y * i + a);
    }
    d += iTime * 0.1 * uSpeed;

    float t = cos(a + d) * 0.5 + 0.5;
    gl_FragColor = vec4(paletteMix(t), 1.0);
  }
`;

interface Props {
  colors: string[];
  rotation: number;
  scale: number;
  speed: number;
}

export default function InteractiveShader({ colors, rotation, scale, speed }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport, size } = useThree();

  const uniforms = useMemo(
    () => ({
      iTime: { value: 0 },
      iResolution: { value: new THREE.Vector2(size.width, size.height) },
      uRotation: { value: rotation },
      uScale: { value: scale },
      uSpeed: { value: speed },
      uColors: {
        value: Array.from({ length: MAX_COLORS }, () => new THREE.Vector3()),
      },
      uColorCount: { value: colors.length },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state) => {
    uniforms.iTime.value = state.clock.elapsedTime;
    uniforms.iResolution.value.set(
      state.size.width * state.viewport.dpr,
      state.size.height * state.viewport.dpr
    );
    uniforms.uRotation.value = rotation;
    uniforms.uScale.value = scale;
    uniforms.uSpeed.value = speed;
    const count = Math.min(colors.length, MAX_COLORS);
    uniforms.uColorCount.value = count;
    const last = colors[colors.length - 1] ?? "#000000";
    for (let i = 0; i < MAX_COLORS; i++) {
      const hex = colors[i] ?? last;
      const c = new THREE.Color(hex);
      uniforms.uColors.value[i].set(c.r, c.g, c.b);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
