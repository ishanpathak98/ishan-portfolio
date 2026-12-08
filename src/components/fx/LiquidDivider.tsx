import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

const WIDTH = 1440;
const HEIGHT = 150;
const STEPS = 30;

type LiquidDividerProps = {
  className?: string;
  /** Mirrors the wave so alternating dividers do not repeat. */
  flip?: boolean;
};

/**
 * A morphing liquid seam between chapters. Three sine layers with different
 * amplitudes and phases drift past each other, so the boundary never settles
 * into a static curve. GSAP ticker drives it; reduced motion freezes it.
 */
export default function LiquidDivider({
  className = "",
  flip = false,
}: LiquidDividerProps) {
  const back = useRef<SVGPathElement>(null);
  const mid = useRef<SVGPathElement>(null);
  const edge = useRef<SVGPathElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const curve = (phase: number, amplitude: number, frequency: number) => {
      const points: string[] = [];
      for (let i = 0; i <= STEPS; i += 1) {
        const x = (i / STEPS) * WIDTH;
        const y =
          70 -
          amplitude * Math.sin(i * frequency + phase) -
          amplitude * 0.5 * Math.sin(i * frequency * 0.47 - phase * 0.8);
        points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
      }
      return points;
    };

    const paint = (phase: number) => {
      const backPoints = curve(phase * 0.7, 20, 0.36);
      const midPoints = curve(-phase, 14, 0.5);
      const edgePoints = curve(phase * 1.4, 8, 0.28);

      back.current?.setAttribute(
        "d",
        `M0 ${HEIGHT} L ${backPoints.join(" L ")} L ${WIDTH} ${HEIGHT} Z`
      );
      mid.current?.setAttribute(
        "d",
        `M0 ${HEIGHT} L ${midPoints.join(" L ")} L ${WIDTH} ${HEIGHT} Z`
      );
      edge.current?.setAttribute(
        "d",
        `M0 ${HEIGHT} L ${edgePoints.join(" L ")} L ${WIDTH} ${HEIGHT} Z`
      );
    };

    paint(0);
    if (reduced) return;

    const tick = (time: number) => paint(time * 0.55);
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-16 w-full overflow-hidden md:h-24 ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <path ref={back} fill="rgb(255 92 43 / 0.07)" />
        <path ref={mid} fill="rgb(255 92 43 / 0.12)" />
        <path ref={edge} fill="rgb(10 10 10 / 0.98)" />
        <path
          d={`M0 70 L ${WIDTH} 70`}
          stroke="rgb(255 92 43 / 0.35)"
          strokeWidth="1"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
