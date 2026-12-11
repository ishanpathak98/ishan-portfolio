import { useRef, type ReactNode } from "react";

type TiltedCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. */
  maxTilt?: number;
};

/**
 * Adapted from React Bits' TiltedCard (TS + Tailwind variant). Hover tilts on
 * desktop; on touch, press tilts the card toward the finger and release eases
 * it back — the card acknowledges the touch instead of ignoring it.
 */
export default function TiltedCard({
  children,
  className = "",
  maxTilt = 7,
}: TiltedCardProps) {
  const root = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  const apply = (clientX: number, clientY: number) => {
    const element = root.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;

    element.style.transition = "transform 120ms ease-out";
    element.style.transform = `perspective(1200px) translateZ(18px) rotateX(${(0.5 - py) * maxTilt * 2}deg) rotateY(${(px - 0.5) * maxTilt * 2}deg) scale(1.008)`;

    if (glare.current) {
      glare.current.style.opacity = "1";
      glare.current.style.background = `radial-gradient(320px circle at ${px * 100}% ${py * 100}%, rgba(255,92,43,0.16), transparent 62%)`;
    }
  };

  const reset = () => {
    const element = root.current;
    if (!element) return;
    element.style.transition = "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)";
    element.style.transform =
      "perspective(1200px) translateZ(0) rotateX(0deg) rotateY(0deg) scale(1)";
    if (glare.current) glare.current.style.opacity = "0";
  };

  return (
    <div
      ref={root}
      className={`relative will-change-transform ${className}`}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") apply(event.clientX, event.clientY);
      }}
      onPointerDown={(event) => apply(event.clientX, event.clientY)}
      onPointerUp={reset}
      onPointerCancel={reset}
      onPointerLeave={reset}
    >
      {children}
      <div
        ref={glare}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
