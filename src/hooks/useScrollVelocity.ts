import { useEffect } from "react";

/**
 * Smoothed scroll velocity written to CSS custom properties on the root
 * element. Components read `var(--vel)` for skew and smear, so nothing
 * re-renders React while scrolling and no layout is written per frame.
 *
 * The value is a signed fraction: positive when the page moves up (finger or
 * wheel pushing content), negative down. Damped toward the target, so the
 * type leans into a flick and settles without a wobble.
 */
export function useScrollVelocity() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let last = window.scrollY;
    let current = 0;
    let frame = 0;

    const tick = () => {
      frame = window.requestAnimationFrame(tick);

      const now = window.scrollY;
      const delta = now - last;
      last = now;

      // 34px in one frame is already a hard flick; beyond that stays at 1.
      const target = Math.max(-1, Math.min(1, -delta / 34));
      current += (target - current) * 0.16;
      if (Math.abs(current) < 0.001) current = 0;

      root.style.setProperty("--vel", current.toFixed(3));
      root.style.setProperty("--vel-abs", Math.abs(current).toFixed(3));
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      root.style.removeProperty("--vel");
      root.style.removeProperty("--vel-abs");
    };
  }, []);
}
