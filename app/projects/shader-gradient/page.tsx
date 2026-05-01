"use client";

import { Suspense, useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Canvas } from "@react-three/fiber";
import Section from "../../components/layout/Section";
import Button from "../../components/ui/Button";
import { useMobile } from "../../lib/useMobile";
import InteractiveShader, { MAX_COLORS } from "./InteractiveShader";
import {
  buildShaderSource,
  buildShareUrl,
  decodeGradient,
  SPEED_MAX,
  SPEED_MIN,
  type GradientState,
} from "./shareCodec";

const DEFAULT_STATE: GradientState = {
  colors: ["#191b3a", "#572887", "#882690"],
  rotation: 0,
  scale: 1,
  speed: 1,
};

export default function ShaderGradientPage() {
  return (
    <Suspense fallback={null}>
      <ShaderGradientPageInner />
    </Suspense>
  );
}

function ShaderGradientPageInner() {
  const isMobile = useMobile();
  const searchParams = useSearchParams();
  const initialState = useMemo<GradientState>(() => {
    const decoded = decodeGradient(new URLSearchParams(searchParams.toString()));
    return decoded ? { ...DEFAULT_STATE, ...decoded } : DEFAULT_STATE;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [state, setState] = useState<GradientState>(initialState);
  const [copied, setCopied] = useState(false);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    rotation: number;
    scale: number;
  } | null>(null);

  const updateColor = (i: number, value: string) =>
    setState((s) => {
      const colors = [...s.colors];
      colors[i] = value;
      return { ...s, colors };
    });

  const addColor = () =>
    setState((s) =>
      s.colors.length >= MAX_COLORS
        ? s
        : { ...s, colors: [...s.colors, "#ffffff"] }
    );

  const removeColor = (i: number) =>
    setState((s) =>
      s.colors.length <= 2
        ? s
        : { ...s, colors: s.colors.filter((_, idx) => idx !== i) }
    );

  const updateSpeed = (value: number) =>
    setState((s) => ({
      ...s,
      speed: Math.min(SPEED_MAX, Math.max(SPEED_MIN, value)),
    }));

  const reset = () => setState(DEFAULT_STATE);

  const downloadShader = () => {
    const blob = new Blob([buildShaderSource(state)], {
      type: "text/plain",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gradient.frag.glsl";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const copyShareLink = async () => {
    const url = buildShareUrl(state);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const handleDragStart = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        rotation: state.rotation,
        scale: state.scale,
      };
    },
    [state.rotation, state.scale]
  );

  const handleDragMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const start = dragStartRef.current;
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;

      setState((s) => ({
        ...s,
        rotation: start.rotation + dx / 200,
        scale: Math.max(0.25, Math.min(4, start.scale - dy / 200)),
      }))
    },
    []
  );

  const handleDragEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
      dragStartRef.current = null;
    },
    []
  );

  return (
    <div className="pt-24">
      <Section id="shader-gradient" animation="fade-up">
        {/* Header row with back button and title */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 hover:text-violet transition-colors w-fit"
          >
            <span aria-hidden="true">←</span> Projects
          </Link>
          <div className="hidden sm:block h-5 w-px bg-border" />
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Customizable Shader Gradient
          </h1>
        </div>
        <p className="text-foreground/50 text-lg mb-10 max-w-2xl">
          A living gradient powered by GLSL. Pick your palette, drag the canvas
          to reshape the field, then share or download what you make.
        </p>

        {/* Canvas */}
        <div
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-border/50 cursor-grab active:cursor-grabbing touch-none select-none"
        >
          <Canvas
            orthographic
            camera={{ zoom: 1, position: [0, 0, 1] }}
            dpr={isMobile ? 1 : [1, 2]}
            style={{ display: "block" }}
          >
            <InteractiveShader
              colors={state.colors}
              rotation={state.rotation}
              scale={state.scale}
              speed={state.speed}
            />
          </Canvas>
          <div className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-background/60 backdrop-blur-sm border border-border/40 px-2 py-1 text-[11px] text-foreground/60">
            click & drag to reshape
          </div>
        </div>

        {/* Controls */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-2 rounded-2xl border border-border/50 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
                Palette
              </h2>
              <span className="text-xs text-foreground/40">
                {state.colors.length} / {MAX_COLORS}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {state.colors.map((c, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 rounded-lg border border-border/50 pl-2 pr-1 py-1"
                >
                  <input
                    type="color"
                    value={c}
                    onChange={(e) => updateColor(i, e.target.value)}
                    className="h-8 w-8 rounded cursor-pointer bg-transparent border-0"
                    aria-label={`Color ${i + 1}`}
                  />
                  <span className="font-mono text-xs text-foreground/60">
                    {c.toUpperCase()}
                  </span>
                  {state.colors.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeColor(i)}
                      className="ml-1 h-6 w-6 grid place-items-center rounded text-foreground/40 hover:text-rose hover:bg-rose/10 transition-colors"
                      aria-label={`Remove color ${i + 1}`}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              {state.colors.length < MAX_COLORS && (
                <button
                  type="button"
                  onClick={addColor}
                  className="rounded-lg border border-dashed border-border px-3 py-1 text-sm text-foreground/60 hover:text-violet hover:border-violet/50 transition-colors"
                >
                  + Add color
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-1/2 rounded-2xl border border-border/50 p-5">
            <div className="flex relative items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider">
                Motion
              </h2>
              <Button className="font-mono absolute right-0 top-0 text-xs text-foreground/60 p-0" 
                onClick={()=> updateSpeed(1)}
                variant="ghost"

              >
                {state.speed.toFixed(2)}×
              </Button>
            </div>
            <div className="flex flex-col items-center gap-3 mt-2">
              <span className="text-xs text-foreground/40 w-10 text-center">
                fast
              </span>
              <input
                type="range"
                min={SPEED_MIN}
                max={SPEED_MAX}
                step={0.05}
                value={state.speed}
                onChange={(e) => updateSpeed(Number(e.target.value))}
                className="flex-1 accent-violet cursor-pointer [writing-mode:sideways-lr]"
                aria-label="Animation speed"
              />
              <span className="text-xs text-foreground/40 w-10 text-center">slow</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border/50 p-5 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-foreground/80 uppercase tracking-wider mb-1">
              Actions
            </h2>
            <Button variant="ghost" onClick={reset}>
              Reset to default
            </Button>
            <Button variant="ghost" onClick={downloadShader}>
              Download .glsl
            </Button>
            <Button variant="primary" onClick={copyShareLink}>
              {copied ? "Link copied!" : "Copy share link"}
            </Button>
          </div>
        </div>

        {/* Educational section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border/50 p-6">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              How it works
            </h3>
            <p className="text-sm text-foreground/60 leading-relaxed">
              The gradient is rendered by a fragment shader running on the GPU.
              For every pixel, the shader runs a small loop that folds time and
              UV coordinates into a scalar between 0 and 1. That scalar is then
              used to sample your color palette, so the same loop produces
              every frame you see.
            </p>
          </div>
          <div className="rounded-2xl border border-border/50 p-6">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Customizing it
            </h3>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Adding colors gives the loop more &ldquo;stops&rdquo; to mix
              through. Dragging changes the rotation and scale of the
              underlying coordinate system, which shifts where the bands fall.
              Download the GLSL to use as a starting point in your own scene.
            </p>
          </div>
          <div className="rounded-2xl border border-border/50 p-6 md:col-span-2">
            <h3 className="text-xl font-semibold text-foreground mb-3">
              Learn more
            </h3>
            <ul className="text-sm text-foreground/60 leading-relaxed space-y-2">
              <li>
                <Link
                  href="https://thebookofshaders.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet hover:underline"
                >
                  The Book of Shaders
                </Link>
                {" - a gentle, illustrated intro to GLSL fragment shaders."}
              </li>
              <li>
                <Link
                  href="https://www.shadertoy.com/view/lX2GDR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet hover:underline"
                >
                  Glossy Gradients by Peace
                </Link>
                {" - a shadertoy masterpiece by Peace."}
              </li>
              <li>
                <Link
                  href="https://docs.pmnd.rs/react-three-fiber/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet hover:underline"
                >
                  React Three Fiber
                </Link>
                {" - the React renderer for Three.js used on this page."}
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl border border-violet/30 bg-violet/5 p-8 text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-2">
            Made something you like?
          </h3>
          <p className="text-foreground/60 mb-5">
            Copy your share link and post it - I love seeing what people come up
            with.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Button variant="primary" onClick={copyShareLink}>
              {copied ? "Link copied!" : "Copy share link"}
            </Button>
            <Button variant="ghost" href="/projects">
              See more projects
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
