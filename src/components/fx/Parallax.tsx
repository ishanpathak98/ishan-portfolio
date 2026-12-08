import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { gsap } from "../../lib/gsap";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /**
   * Fraction of the element's height to drift. Positive layers move slower
   * than the page (background), negative ones move faster (foreground).
   */
  speed?: number;
  /** Adds a shallow 2.5D rotation as the layer crosses the viewport. */
  depth?: boolean;
};

/**
 * Scroll parallax on transforms only — no layout reads, no reflow, so it
 * tracks Lenis without jitter. Each layer gets its own ScrollTrigger scrub.
 */
export default function Parallax({
  children,
  className = "",
  speed = 0.1,
  depth = false,
}: ParallaxProps) {
  const element = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = element.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const tween = gsap.fromTo(
        node,
        {
          yPercent: speed * 100,
          ...(depth ? { rotateX: 2.2, scale: 0.985 } : {}),
        },
        {
          yPercent: -speed * 100,
          ...(depth ? { rotateX: -1.2, scale: 1.01 } : {}),
          ease: "none",
          scrollTrigger: {
            trigger: node,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
      return () => tween.kill();
    }, node);

    return () => context.revert();
  }, [speed, depth]);

  return (
    <div
      ref={element}
      className={`will-change-transform ${className}`}
      style={
        depth ? ({ transformPerspective: 1200 } as CSSProperties) : undefined
      }
    >
      {children}
    </div>
  );
}
