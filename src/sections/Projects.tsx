import RepoReel from "../components/fx/RepoReel";
import KineticText from "../components/reactbits/KineticText";
import ScrambleText from "../components/reactbits/ScrambleText";
import { githubProfile, projects, showcase } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      data-chapter="projects"
      aria-labelledby="projects-title"
      className="page-x relative z-10 py-28 md:py-40"
    >
      <div className="relative flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <span
          aria-hidden="true"
          className="type-watermark depth-far pointer-events-none absolute -left-2 -top-16 hidden select-none md:block"
        >
          04
        </span>
        <div className="depth-near relative">
          <p className="type-label text-ember">
            <ScrambleText text="04 — Projects" />
          </p>
          <KineticText
            id="projects-title"
            as="h2"
            text={"Client work,\nthen side builds."}
            className="type-display mt-6 text-ink"
          />
        </div>
        <div className="relative max-w-xs">
          <p className="font-mono text-[11px] leading-relaxed text-muted">
            {githubProfile.note}
          </p>
          <a
            href={githubProfile.url}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-3 inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
          >
            github.com/{githubProfile.handle} ↗
          </a>
        </div>
      </div>

      <article className="mt-12 border border-line bg-surface">
        <div className="grid gap-10 border-b border-line p-6 md:grid-cols-[minmax(0,1fr)_18rem] md:p-10">
          <div>
            <p className="type-label text-ember">{showcase.kicker}</p>
            <h3 className="type-display mt-5 text-ink">{showcase.name}</h3>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-[1rem]">
              {showcase.summary}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {showcase.stack.map((tool) => (
                <li
                  key={tool}
                  className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <dl className="space-y-4 self-end border-line/70 font-mono text-[10px] uppercase tracking-[0.16em] md:border-l md:pl-6">
            <div>
              <dt className="text-muted/70">Year</dt>
              <dd className="mt-1 text-ink">{showcase.year}</dd>
            </div>
            <div>
              <dt className="text-muted/70">Role</dt>
              <dd className="mt-1 text-ink">{showcase.role}</dd>
            </div>
            <div>
              <dt className="text-muted/70">Code</dt>
              <dd className="mt-1 normal-case tracking-normal text-muted">
                {showcase.repoNote}
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2 md:gap-6 md:p-10">
          {showcase.shots.map((shot, index) => (
            <figure key={shot.src} className="group">
              <div className="overflow-hidden border border-line bg-base">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={1280}
                  height={889}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
              <figcaption className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span className="mr-2 text-ember/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <dl className="grid gap-px border-t border-line bg-line md:grid-cols-3">
          {[
            { label: "Problem", body: showcase.problem },
            { label: "Approach", body: showcase.approach },
            { label: "Outcome", body: showcase.outcome },
          ].map((item) => (
            <div key={item.label} className="bg-raised p-6 md:p-8">
              <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
                <span
                  aria-hidden="true"
                  className="block h-px w-4 bg-ember"
                />
                {item.label}
              </dt>
              <dd className="mt-4 text-[0.95rem] leading-[1.7] text-ink">
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </article>

      <RepoReel items={projects} />

      <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-6">
        <p className="type-label">Older work and experiments</p>
        <a
          href={githubProfile.url}
          target="_blank"
          rel="noreferrer noopener"
          className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ember"
        >
          Full archive on GitHub ↗
        </a>
      </div>
    </section>
  );
}
