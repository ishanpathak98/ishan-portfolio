import type { CSSProperties } from "react";

type MarqueeProps = {
  items: string[];
  className?: string;
  /** Seconds for one full pass. */
  duration?: number;
  separator?: string;
};

/**
 * Kinetic ticker. The track holds the list twice and translates by -50%, so
 * the loop is seamless at any width. CSS handles the motion; the page's
 * velocity skew can sit on the wrapper without touching this transform.
 */
export default function Marquee({
  items,
  className = "",
  duration = 34,
  separator = "·",
}: MarqueeProps) {
  const track = [...items, ...items];

  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-6 pr-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70"
          >
            {item}
            <span className="text-ember/50">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
