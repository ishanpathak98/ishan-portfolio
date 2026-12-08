import { useRef, type ReactNode } from "react";
import { tap } from "../../lib/tap";

type MagnetProps = {
  children: ReactNode;
  className?: string;
  /** How far the child drifts toward the cursor, as a fraction of the offset. */
  strength?: number;
  padding?: number;
};

/**
 * Adapted from React Bits' Magnet (TS + Tailwind variant). Mouse only: on
 * touch the child stays put, and a tap fires a short haptic instead.
 */
export default function Magnet({
  children,
  className = "",
  strength = 0.35,
  padding = 60,
}: MagnetProps) {
  const root = useRef<HTMLDivElement>(null);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const element = root.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);

    element.style.transition = "transform 120ms ease-out";
    element.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const reset = () => {
    const element = root.current;
    if (!element) return;
    element.style.transition = "transform 500ms cubic-bezier(0.16, 1, 0.3, 1)";
    element.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={root}
      className={`inline-block ${className}`}
      style={{ padding }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerDown={tap}
    >
      {children}
    </div>
  );
}
