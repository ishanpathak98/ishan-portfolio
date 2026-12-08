import { useEffect, useRef } from "react";
import { ScrollTrigger } from "../../lib/gsap";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\_<>:=*#+";

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** Milliseconds between frames of the decode. */
  interval?: number;
  delay?: number;
};

/**
 * Decodes the string out of random glyphs when it enters the viewport — the
 * same gesture as a terminal resolving a value. The real text is exposed
 * through aria-label, and reduced-motion users get it settled immediately.
 */
export default function ScrambleText({
  text,
  className = "",
  interval = 34,
  delay = 0,
}: ScrambleTextProps) {
  const node = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = node.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.textContent = text;
      return;
    }

    let frame = 0;
    let timer = 0;
    let started = false;

    const run = () => {
      if (started) return;
      started = true;
      let progress = 0;

      timer = window.setInterval(() => {
        progress += 1;
        const revealed = Math.floor((progress / (text.length * 1.5)) * text.length);
        let output = "";

        for (let i = 0; i < text.length; i += 1) {
          const char = text[i];
          if (char === " ") {
            output += " ";
          } else if (i < revealed) {
            output += char;
          } else {
            output += CHARS[(Math.random() * CHARS.length) | 0];
          }
        }

        element.textContent = output;
        if (revealed >= text.length) {
          window.clearInterval(timer);
          element.textContent = text;
        }
      }, interval);
    };

    frame = window.setTimeout(run, delay * 1000);

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 92%",
      once: true,
      onEnter: () => {
        window.clearTimeout(frame);
        run();
      },
    });

    // Restored scroll can mount the element above the fold.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
      window.clearTimeout(frame);
      run();
    }

    return () => {
      window.clearTimeout(frame);
      window.clearInterval(timer);
      trigger.kill();
    };
  }, [text, interval, delay]);

  return (
    <span className={className} aria-label={text}>
      <span ref={node} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
