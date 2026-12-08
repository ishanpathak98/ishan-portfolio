import { useEffect, useRef } from "react";

type MatrixRainProps = {
  className?: string;
  /** Overall canvas opacity, 0–1. */
  opacity?: number;
  /** Column speed multiplier. */
  speed?: number;
  fontSize?: number;
};

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789<>[]{}/\\=+*#$%&";

/**
 * Matrix-style falling glyphs, drawn in the accent colour so the effect stays
 * inside the palette. Canvas 2D rather than WebGL: it costs a few hundred
 * microseconds a frame and dies gracefully on machines without WebGL.
 *
 * Pauses when scrolled out of view or when the tab is hidden, and renders a
 * single scattered frame under prefers-reduced-motion.
 */
export default function MatrixRain({
  className = "",
  opacity = 0.45,
  speed = 1,
  fontSize = 14,
}: MatrixRainProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const context = element.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

    let width = 1;
    let height = 1;
    let columns = 1;
    let drops: number[] = [];
    let frame = 0;
    let visible = true;

    const paintGlyph = (x: number, y: number, bright: boolean) => {
      context.fillStyle = bright
        ? "rgba(255, 176, 140, 0.85)"
        : `rgba(255, 92, 43, ${0.16 + Math.random() * 0.42})`;
      context.fillText(glyph(), x, y);
    };

    const paint = () => {
      // Erase rather than overpaint, so the panel gradient stays visible.
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0, 0, 0, 0.14)";
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = "source-over";

      const step = 0.4 * speed;
      for (let i = 0; i < columns; i += 1) {
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        paintGlyph(x, y, i % 4 === 0);
        drops[i] += step;
        if (y > height && Math.random() > 0.975) drops[i] = -Math.random() * 8;
      }
    };

    const paintStatic = () => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < columns; i += 1) {
        for (let j = 0; j < 7; j += 1) {
          paintGlyph(i * fontSize, Math.random() * height, j === 0);
        }
      }
    };

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      if (!visible || document.visibilityState === "hidden") return;
      paint();
    };

    const resize = () => {
      const rect = element.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      context.textBaseline = "top";
      columns = Math.max(1, Math.ceil(width / fontSize));
      drops = Array.from({ length: columns }, () => Math.random() * -30);
      context.clearRect(0, 0, width, height);
      if (reduced) paintStatic();
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(element);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    viewObserver.observe(element);

    resize();
    if (!reduced) frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [fontSize, speed]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      style={{ opacity }}
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
