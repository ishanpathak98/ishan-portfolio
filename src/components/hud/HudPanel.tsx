import { useRef, type CSSProperties, type ReactNode } from "react";
import MatrixRain from "./MatrixRain";

type HudPanelProps = {
  children: ReactNode;
  /** Padding for the content layer. */
  className?: string;
};

/**
 * Iron-Man-flavoured housing: matrix rain, a faint technical grid, a scanning
 * band, corner brackets and a pointer reticle — plus a shallow CSS 3D tilt so
 * the panel has depth on a mouse. No WebGL and no extra dependencies; the tilt
 * is skipped entirely under prefers-reduced-motion.
 */
export default function HudPanel({ children, className = "" }: HudPanelProps) {
  const outer = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  const tilt = (clientX: number, clientY: number) => {
    const host = outer.current;
    const panel = frame.current;
    if (!host || !panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = host.getBoundingClientRect();
    const px = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);

    panel.style.transition = "transform 140ms ease-out";
    panel.style.transform = `perspective(1400px) translateZ(20px) rotateX(${(
      (0.5 - py) *
      5
    ).toFixed(2)}deg) rotateY(${((px - 0.5) * 8).toFixed(2)}deg)`;

    host.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    host.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
    host.style.setProperty("--reticle", "1");
  };

  const reset = () => {
    const panel = frame.current;
    if (panel) {
      panel.style.transition = "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)";
      panel.style.transform =
        "perspective(1400px) translateZ(0) rotateX(0deg) rotateY(0deg)";
    }
    outer.current?.style.setProperty("--reticle", "0");
  };

  return (
    <div
      ref={outer}
      className="relative [perspective:1600px]"
      style={{ "--mx": "50%", "--my": "50%", "--reticle": "0" } as CSSProperties}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") tilt(event.clientX, event.clientY);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div
        ref={frame}
        className="hud-panel relative overflow-hidden border border-line/80 will-change-transform"
      >
        <MatrixRain className="absolute inset-0" opacity={0.45} />
        <div
          aria-hidden="true"
          className="hud-grid pointer-events-none absolute inset-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="hud-scanline pointer-events-none absolute inset-x-0 top-0 h-[18%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx) var(--my), rgb(var(--c-ember) / 0.12), transparent 68%)",
          }}
        />

        <div className={`relative z-10 ${className}`}>{children}</div>

        <div
          aria-hidden="true"
          className="hud-reticle pointer-events-none absolute z-20 h-10 w-10"
          style={{ left: "var(--mx)", top: "var(--my)" }}
        >
          <span className="absolute inset-0 rounded-full border border-ember/50" />
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ember/25" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-ember/25" />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-ember/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r border-t border-ember/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b border-l border-ember/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-ember/70"
        />
      </div>
    </div>
  );
}
