import { useEffect, useRef } from "react";

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789<>[]{}/\\=+*#$%&";

type Column = {
  x: number;
  head: number;
  speed: number;
  length: number;
  alpha: number;
  seed: number;
};

type Mote = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ember: boolean;
};

/**
 * One fixed canvas for the whole page: matrix columns down the outer thirds,
 * a curl-noise particle flow, and a slow thermal plume from the bottom. All
 * three share a frame and a mask so they read as one atmospheric layer.
 *
 * - The centre band is left empty; text never competes with glyphs.
 * - DPR capped at 1.5, particle count halved on touch, loop paused on a
 *   hidden tab, and a single static frame under prefers-reduced-motion.
 */
export default function Atmosphere({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;

    const context = element.getContext("2d");
    if (!context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const COLUMN_WIDTH = 24;
    const CELL = 16;
    const MOTE_COUNT = coarse ? 22 : 48;

    let width = 1;
    let height = 1;
    let frame = 0;
    let time = 0;
    let columns: Column[] = [];
    let motes: Mote[] = [];

    const build = () => {
      columns = [];
      for (let x = 0; x <= width; x += COLUMN_WIDTH) {
        // 0 at the centre, 1 at either edge.
        const edge = Math.abs(x / width - 0.5) * 2;
        if (edge < 0.32) continue;
        columns.push({
          x,
          head: Math.random() * height * 1.6 - height * 0.3,
          speed: 26 + Math.random() * 58,
          length: 4 + Math.floor(Math.random() * 7),
          alpha: (0.08 + Math.random() * 0.22) * edge,
          seed: (Math.random() * 997) | 0,
        });
      }

      motes = Array.from({ length: MOTE_COUNT }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        ember: index % 7 === 0,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, element.clientWidth || window.innerWidth);
      height = Math.max(1, element.clientHeight || window.innerHeight);
      element.width = Math.round(width * dpr);
      element.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.font = `500 ${CELL - 4}px "JetBrains Mono", ui-monospace, monospace`;
      context.textBaseline = "top";
      build();
      if (reduced) paintStatic();
    };

    const glyph = (column: Column, cell: number, tick: number) => {
      const index = (column.seed + cell * 7 + tick) % GLYPHS.length;
      return GLYPHS[index];
    };

    const paintPlume = () => {
      context.globalCompositeOperation = "lighter";
      for (let i = 0; i < 5; i += 1) {
        const cx =
          width * 0.5 + Math.sin(time * 0.00018 + i * 1.7) * width * 0.18;
        const cy =
          height * 0.88 - i * height * 0.05 + Math.cos(time * 0.00024 + i) * 30;
        const radius = Math.min(width, height) * (0.16 + i * 0.035);
        const gradient = context.createRadialGradient(cx, cy, 0, cx, cy, radius);
        gradient.addColorStop(0, "rgba(255, 92, 43, 0.055)");
        gradient.addColorStop(0.55, "rgba(255, 92, 43, 0.02)");
        gradient.addColorStop(1, "rgba(255, 92, 43, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(cx, cy, radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalCompositeOperation = "source-over";
    };

    const paintRain = (advance: boolean) => {
      const tick = Math.floor(time * 0.0026);
      for (let c = 0; c < columns.length; c += 1) {
        const column = columns[c];
        if (advance) column.head += column.speed * 0.016;
        if (column.head - column.length * CELL > height) {
          column.head = -Math.random() * height * 0.4;
          column.seed = (Math.random() * 997) | 0;
        }

        for (let i = 0; i < column.length; i += 1) {
          const y = column.head - i * CELL;
          if (y < -CELL || y > height) continue;
          const fade = 1 - i / column.length;
          if (i === 0) {
            context.fillStyle = `rgba(255, 186, 156, ${column.alpha * 2.4})`;
          } else {
            context.fillStyle = `rgba(255, 92, 43, ${column.alpha * fade})`;
          }
          context.fillText(glyph(column, i + c, tick), column.x, y);
        }
      }
    };

    const paintMotes = () => {
      context.lineCap = "round";
      for (let i = 0; i < motes.length; i += 1) {
        const mote = motes[i];
        const angle =
          Math.sin(mote.x * 0.0032 + time * 0.00035) * Math.PI +
          Math.cos(mote.y * 0.0026 - time * 0.00028) * Math.PI;

        mote.vx += Math.cos(angle) * 0.05;
        mote.vy += Math.sin(angle) * 0.05;
        mote.vx *= 0.962;
        mote.vy *= 0.962;
        mote.x += mote.vx;
        mote.y += mote.vy;

        if (mote.x < -20) mote.x = width + 20;
        if (mote.x > width + 20) mote.x = -20;
        if (mote.y < -20) mote.y = height + 20;
        if (mote.y > height + 20) mote.y = -20;

        context.strokeStyle = mote.ember
          ? "rgba(255, 92, 43, 0.5)"
          : "rgba(138, 133, 128, 0.22)";
        context.lineWidth = mote.ember ? 1.2 : 0.8;
        context.beginPath();
        context.moveTo(mote.x - mote.vx * 9, mote.y - mote.vy * 9);
        context.lineTo(mote.x, mote.y);
        context.stroke();

        if (mote.ember) {
          context.fillStyle = "rgba(255, 170, 135, 0.8)";
          context.beginPath();
          context.arc(mote.x, mote.y, 1.1, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const paintStatic = () => {
      context.clearRect(0, 0, width, height);
      paintPlume();
      for (let c = 0; c < columns.length; c += 1) {
        const column = columns[c];
        for (let i = 0; i < column.length; i += 1) {
          const y = column.head - i * CELL;
          if (y < -CELL || y > height) continue;
          context.fillStyle = `rgba(255, 92, 43, ${column.alpha * (1 - i / column.length)})`;
          context.fillText(glyph(column, i + c, 0), column.x, y);
        }
      }
      for (let i = 0; i < motes.length; i += 1) {
        const mote = motes[i];
        context.fillStyle = mote.ember
          ? "rgba(255, 92, 43, 0.55)"
          : "rgba(138, 133, 128, 0.28)";
        context.beginPath();
        context.arc(mote.x, mote.y, 1.2, 0, Math.PI * 2);
        context.fill();
      }
    };

    const tick = () => {
      frame = window.requestAnimationFrame(tick);
      if (document.visibilityState === "hidden") return;
      time += 16;
      context.clearRect(0, 0, width, height);
      paintPlume();
      paintRain(true);
      paintMotes();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    if (!reduced) frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`atmosphere pointer-events-none fixed inset-0 h-full w-full ${className}`}
    />
  );
}
