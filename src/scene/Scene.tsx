import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useIsTouch } from "../hooks/useIsTouch";
import Particles from "../components/reactbits/Particles";
import { clamp } from "./helpers";
import { sceneState } from "./sceneState";

const SceneCanvas = lazy(() => import("./SceneCanvas"));

type Mode = "pending" | "webgl" | "particles" | "static";

function StaticBackdrop() {
  return (
    <div className="absolute inset-0 bg-base">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,92,43,0.16),transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_82%,rgba(244,241,234,0.06),transparent_52%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.2)_0%,rgba(10,10,10,0.55)_60%,#0a0a0a_100%)]" />
    </div>
  );
}

/**
 * One fixed canvas behind the whole page. Falls back to a static gradient on
 * reduced-motion or missing WebGL, and to a 2D particle field on low-power
 * devices so the story never depends on a GPU.
 */
export default function Scene() {
  const isTouch = useIsTouch();
  const wrapper = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");

  const lowPower = useMemo(() => {
    if (typeof navigator === "undefined") return false;
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    return cores <= 4 || memory <= 4;
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sceneState.reduced = reduced;

    if (reduced) {
      setMode("static");
      return;
    }

    let hasWebGL = false;
    try {
      const canvas = document.createElement("canvas");
      hasWebGL = Boolean(
        canvas.getContext("webgl2") ?? canvas.getContext("webgl")
      );
    } catch {
      hasWebGL = false;
    }

    if (!hasWebGL) setMode("static");
    else if (lowPower) setMode("particles");
    else setMode("webgl");
  }, [lowPower]);

  // Pointer parallax (fine pointers) — a few pixels of depth, no more.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      sceneState.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Touch drag orbits the scene; horizontal drags only, so the page still scrolls.
  useEffect(() => {
    const element = wrapper.current;
    if (!element) return;

    let active = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      active = true;
      lastX = event.clientX;
      lastY = event.clientY;
    };

    const onMove = (event: PointerEvent) => {
      if (!active) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      sceneState.orbit.x = clamp(sceneState.orbit.x + dx * 0.004, -0.9, 0.9);
      sceneState.orbit.y = clamp(sceneState.orbit.y + dy * 0.003, -0.5, 0.5);
      sceneState.orbitVel.x = dx * 0.0012;
      sceneState.orbitVel.y = dy * 0.0009;
    };

    const onUp = () => {
      active = false;
    };

    element.addEventListener("pointerdown", onDown);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerup", onUp);
    element.addEventListener("pointercancel", onUp);
    element.addEventListener("pointerleave", onUp);

    return () => {
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerup", onUp);
      element.removeEventListener("pointercancel", onUp);
      element.removeEventListener("pointerleave", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapper}
      aria-hidden="true"
      className="fixed inset-0 z-0"
      style={{ touchAction: "pan-y" }}
    >
      {mode === "webgl" && (
        <Suspense fallback={<StaticBackdrop />}>
          <SceneCanvas lowPower={lowPower} dprMax={isTouch ? 1.5 : 2} />
        </Suspense>
      )}
      {mode === "particles" && (
        <>
          <StaticBackdrop />
          <Particles className="absolute inset-0" count={isTouch ? 28 : 44} />
        </>
      )}
      {(mode === "static" || mode === "pending") && <StaticBackdrop />}
      {/* Vignette keeps large type readable over the scene. */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.45)_0%,transparent_22%,transparent_70%,rgba(10,10,10,0.7)_100%)]" />
    </div>
  );
}
