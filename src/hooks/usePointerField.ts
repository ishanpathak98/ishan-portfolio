import { useEffect } from "react";

/**
 * Damped pointer position written to CSS custom properties on the root
 * element: --px / --py are -1..1 measured from the centre of the viewport.
 *
 * DOM layers read them through the .depth-* utilities, so the page gains a
 * shallow 2.5D camera move without a React render or a layout write per frame.
 * Skipped for touch-only devices and for reduced motion.
 */
export function usePointerField() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const root = document.documentElement;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    // The cursor left the window: drift back to centre instead of sticking.
    const onOut = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      // Damped follow; the 0.08 factor settles without a visible lag.
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      root.style.setProperty("--px", x.toFixed(4));
      root.style.setProperty("--py", y.toFixed(4));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onOut);
    window.addEventListener("blur", onOut);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("blur", onOut);
      root.style.removeProperty("--px");
      root.style.removeProperty("--py");
    };
  }, []);
}
