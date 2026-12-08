import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

type SplitTextProps = {
  text: string;
  className?: string;
  /** Seconds before the reveal starts. */
  delay?: number;
  stagger?: number;
};

/**
 * Adapted from React Bits' SplitText (TS + Tailwind variant), implemented with
 * GSAP so the page keeps a single animation library. The full string is
 * exposed to assistive tech; the animated characters are hidden from it.
 */
export default function SplitText({
  text,
  className = "",
  delay = 0.1,
  stagger = 0.018,
}: SplitTextProps) {
  const root = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from(element.querySelectorAll("[data-char]"), {
        yPercent: 115,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger,
        delay,
      });
    }, element);

    return () => context.revert();
  }, [text, delay, stagger]);

  const words = text.split(" ");

  return (
    <span ref={root} className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-flex overflow-hidden pb-[0.08em] align-bottom"
          >
            {Array.from(word).map((char, charIndex) => (
              <span
                key={`${char}-${charIndex}`}
                data-char
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
            {wordIndex < words.length - 1 ? (
              <span className="inline-block">&nbsp;</span>
            ) : null}
          </span>
        ))}
      </span>
    </span>
  );
}
