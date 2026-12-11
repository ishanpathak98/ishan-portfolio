import { useState } from "react";
import type { Project } from "../../data/projects";

const STATUS_LABEL: Record<Project["status"], string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  experiment: "Experiment",
};

/**
 * A moving catalogue of the side builds. Two identical lanes sit side by side
 * and the track slides by exactly one lane, so the loop has no seam. The reel
 * holds still on hover or keyboard focus, and the Pause button gives touch
 * users the same control. Under reduced motion it becomes a normal scroller.
 */
export default function RepoReel({ items }: { items: Project[] }) {
  const [paused, setPaused] = useState(false);

  const lane = (copy: number) => (
    <ul
      key={copy}
      aria-hidden={copy > 0 || undefined}
      className="flex shrink-0 gap-5 pr-5"
    >
      {items.map((project, index) => (
        <li key={project.id} className="w-[19rem] shrink-0 sm:w-[21rem]">
          <article className="lift group flex h-full flex-col border border-line bg-surface/70 p-5 hover:border-ember/50">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10px] tabular-nums tracking-[0.14em] text-muted/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ember/80">
                {STATUS_LABEL[project.status]}
              </span>
            </div>

            <h3 className="mt-4 font-mono text-lg tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-ember">
              {project.name}
            </h3>
            <p className="type-label mt-2">
              {project.kind} · {project.year}
            </p>

            <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/70">
              {project.summary}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map((tool) => (
                <li
                  key={tool}
                  className="border border-line/80 px-1.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                >
                  {tool}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-line/80 pt-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                {project.language ?? "—"}
              </span>
              {project.repo && copy === 0 ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80 underline decoration-line underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                >
                  Repo ↗
                </a>
              ) : (
                <span className="font-mono text-[10px] text-muted">
                  {project.repo ? "Repo ↗" : "Local"}
                </span>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-5">
        <p className="type-label">
          Side builds — the reel turns; hover or focus to hold it
        </p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:border-ink/40 hover:text-ink"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="reel mt-6" data-paused={paused}>
        <div className="reel-track">
          {lane(0)}
          {lane(1)}
        </div>
      </div>
    </div>
  );
}
