import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
};

/**
 * Adapted from React Bits' ClickSpark (TS + Tailwind variant). A full-screen,
 * non-interactive 2D canvas draws a small ember burst on tap or click. The
 * animation loop only runs while sparks are alive, and is skipped entirely for
 * reduced motion.
 */
export default function ClickSpark({ color = "#FF5C2B", count = 8 }: { color?: string; count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let sparks: Spark[] = [];
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.strokeStyle = color;
      context.lineWidth = 1.5;
      context.lineCap = "round";

      sparks = sparks.filter((spark) => spark.life > 0);
      sparks.forEach((spark) => {
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.92;
        spark.vy = spark.vy * 0.92 + 0.06;
        spark.life -= 0.035;

        context.globalAlpha = Math.max(spark.life, 0);
        context.beginPath();
        context.moveTo(spark.x, spark.y);
        context.lineTo(spark.x - spark.vx * 3, spark.y - spark.vy * 3);
        context.stroke();
      });
      context.globalAlpha = 1;

      if (sparks.length > 0) {
        frame = requestAnimationFrame(loop);
      } else {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        frame = 0;
      }
    };

    const spawn = (event: PointerEvent) => {
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 2 + Math.random() * 2.6;
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
        });
      }
      if (!frame) frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointerdown", spawn, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", spawn);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [color, count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
