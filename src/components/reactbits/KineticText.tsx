import { useLayoutEffect, useRef, type ElementType } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";

type KineticTextProps = {
  /** `\n` starts a new line. Each word is masked and revealed in sequence. */
  text: string;
  className?: string;
  id?: string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
};

/**
 * Kinetic headline: words rise out of their own mask with a slight rotation
 * and settle on an expo curve. Transform-only, so nothing reflows mid-scroll.
 * The complete string is the element's accessible name.
 */
export default function KineticText({
  text,
  className = "",
  id,
  as: Tag = "p",
  delay = 0,
  stagger = 0.055,
}: KineticTextProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = Array.from(
      element.querySelectorAll<HTMLElement>("[data-kinetic-word]")
    );
    if (!words.length) return;

    gsap.set(words, { yPercent: 118, rotate: 2.4, opacity: 0 });

    const tween = gsap.to(words, {
      yPercent: 0,
      rotate: 0,
      opacity: 1,
      duration: 1.05,
      ease: "expo.out",
      stagger,
      delay,
      paused: true,
    });

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      tween.play();
    };

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 88%",
      once: true,
      onEnter: play,
    });

    // Restored scroll positions can mount a heading above the fold, where the
    // trigger would never fire. Google webfonts also change section heights,
    // so refresh before deciding.
    ScrollTrigger.refresh();
    if (element.getBoundingClientRect().top < window.innerHeight * 0.88) play();

    return () => {
      trigger.kill();
      tween.kill();
      gsap.set(words, { clearProps: "transform,opacity" });
    };
  }, [text, delay, stagger]);

  const lines = text.split("\n");

  return (
    <Tag
      ref={root}
      id={id}
      className={className}
      aria-label={text.replace(/\n/g, " ")}
    >
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={`${line}-${lineIndex}`} className="block">
            {line.split(" ").map((word, wordIndex) => (
              <span
                key={`${word}-${wordIndex}`}
                className="inline-block overflow-hidden pb-[0.1em] align-bottom"
              >
                <span
                  data-kinetic-word
                  className="inline-block will-change-transform"
                >
                  {word}
                  {wordIndex < line.split(" ").length - 1 ? "\u00A0" : ""}
                </span>
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}
