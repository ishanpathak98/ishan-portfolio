import { useId } from "react";

type SparklineProps = {
  values: number[];
  className?: string;
};

const WIDTH = 320;
const HEIGHT = 72;
const PAD = 4;

/** Simulated throughput trace. Decorative: the parent labels it as simulated. */
export default function Sparkline({ values, className = "" }: SparklineProps) {
  const gradientId = `spark-${useId().replace(/:/g, "")}`;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = (WIDTH - PAD * 2) / Math.max(values.length - 1, 1);

  const points = values.map((value, index) => {
    const x = PAD + index * step;
    const y = HEIGHT - PAD - ((value - min) / span) * (HEIGHT - PAD * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const line = points.join(" ");
  const area = `${PAD},${HEIGHT} ${line} ${(WIDTH - PAD).toFixed(1)},${HEIGHT}`;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-16 w-full ${className}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgb(255 92 43)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="rgb(255 92 43)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gradientId})`} />
      <polyline
        points={line}
        fill="none"
        stroke="rgb(255 92 43)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="hud-spark"
      />
    </svg>
  );
}
