import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";

type BlurTextProps = {
  text: string;
  className?: string;
  delay?: number;
  /** Animate immediately instead of waiting for the element to enter view. */
  immediate?: boolean;
};

/**
 * Adapted from React Bits' BlurText (TS + Tailwind variant), GSAP-powered.
 * Words resolve out of blur as the paragraph enters the viewport, which
 * signals "this text belongs to the chapter you are reading".
 */
export default function BlurText({
  text,
  className = "",
  delay = 0,
  immediate = false,
}: BlurTextProps) {
  const root = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = element.querySelectorAll("[data-word]");
    const context = gsap.context(() => {
      gsap.set(words, { opacity: 0, filter: "blur(10px)", y: 14 });
      gsap.to(words, {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.035,
        delay,
        scrollTrigger: immediate
          ? undefined
          : { trigger: element, start: "top 88%", once: true },
      });
    }, element);

    ScrollTrigger.refresh();

    return () => context.revert();
  }, [text, delay, immediate]);

  return (
    <p ref={root} className={className}>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} data-word className="inline-block">
          {word}
          {index < text.split(" ").length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </p>
  );
}
