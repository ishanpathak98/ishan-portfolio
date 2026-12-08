import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { sceneState } from "../scene/sceneState";

/**
 * Owns smooth scrolling and the single document-wide ScrollTrigger that
 * writes progress into sceneState. Returns a rounded progress value for UI
 * chrome only (the rail), so React re-renders a few times per second at most.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sceneState.reduced = reduced;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        anchors: true,
        touchMultiplier: 1.4,
      });
      lenis.on("scroll", () => ScrollTrigger.update());

      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        sceneState.progress = self.progress;
        const rounded = Math.round(self.progress * 500) / 500;
        setProgress((previous) => (previous === rounded ? previous : rounded));
      },
    });

    // Webfonts change section heights; recalculate once they land.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      trigger.kill();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return progress;
}
