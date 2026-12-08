type GaugeProps = {
  value: number;
  max: number;
  /** Accessible name, e.g. "Stage 3 of 5". */
  label: string;
};

const RADIUS = 76;
const ARC = 0.75; // three-quarter dial
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Hairline HUD dial. The number itself is rendered by the caller. */
export default function Gauge({ value, max, label }: GaugeProps) {
  const ratio = Math.min(Math.max(value / max, 0), 1);
  const filled = ratio * ARC * CIRCUMFERENCE;

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={label}
      className="h-44 w-44"
    >
      <circle
        cx="100"
        cy="100"
        r="92"
        fill="none"
        stroke="rgb(var(--c-line))"
        strokeWidth="1"
        strokeDasharray="2 7"
        opacity="0.9"
      />
      <g transform="rotate(135 100 100)">
        <circle
          cx="100"
          cy="100"
          r={RADIUS}
          fill="none"
          stroke="rgb(var(--c-line))"
          strokeWidth="1"
          strokeDasharray={`${ARC * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
        />
        <circle
          cx="100"
          cy="100"
          r={RADIUS}
          fill="none"
          stroke="rgb(var(--c-ember))"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${CIRCUMFERENCE}`}
          style={{
            transition: "stroke-dasharray 700ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </g>
      <g stroke="rgb(var(--c-muted))" strokeWidth="1" opacity="0.6">
        <line x1="100" y1="100" x2="100" y2="8" strokeDasharray="1 4" />
        <line x1="100" y1="100" x2="192" y2="100" strokeDasharray="1 4" />
      </g>
      <circle cx="100" cy="100" r="3" fill="rgb(var(--c-ember))" opacity="0.7" />
    </svg>
  );
}
