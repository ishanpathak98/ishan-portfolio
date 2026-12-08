import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../lib/gsap";

type CountUpProps = {
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
  /** Screen-reader text for the finished value. */
  ariaLabel?: string;
};

/**
 * Adapted from React Bits' CountUp (TS + Tailwind variant). Runs only when
 * the metric scrolls into view, once, and prints the final number immediately
 * for reduced-motion users.
 */
export default function CountUp({
  to,
  from = 0,
  prefix = "",
  suffix = "",
  decimals = 0,
  duration = 1.6,
  className = "",
  ariaLabel,
}: CountUpProps) {
  const element = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = element.current;
    if (!node) return;

    const format = (value: number) =>
      `${prefix}${value.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = format(to);
      return;
    }

    const counter = { value: from };
    node.textContent = format(from);

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      gsap.to(counter, {
        value: to,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          node.textContent = format(counter.value);
        },
      });
    };

    const trigger = ScrollTrigger.create({
      trigger: node,
      start: "top 85%",
      once: true,
      onEnter: start,
    });

    // Browsers restore scroll position on reload, so a metric can already be
    // above the viewport when it mounts — ScrollTrigger would never fire.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.85) start();

    return () => trigger.kill();
  }, [to, from, prefix, suffix, decimals, duration]);

  return (
    <span ref={element} className={className} aria-label={ariaLabel ?? `${prefix}${to}${suffix}`}>
      {`${prefix}${from}${suffix}`}
    </span>
  );
}
