import TiltedCard from "../components/reactbits/TiltedCard";
import KineticText from "../components/reactbits/KineticText";
import ScrambleText from "../components/reactbits/ScrambleText";
import { githubProfile, moreRepos, projects } from "../data/projects";

const STATUS_LABEL: Record<string, string> = {
  shipped: "Shipped",
  "in-progress": "In progress",
  experiment: "Experiment",
};

export default function Projects() {
  const featured = projects.find((project) => project.detail);
  const rest = projects.filter((project) => project !== featured);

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
          05
        </span>
        <div className="depth-near relative">
          <p className="type-label text-ember">
            <ScrambleText text="05 — Projects" />
          </p>
          <KineticText
            id="projects-title"
            as="h2"
            text={"Built outside\nthe day job."}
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

      {featured?.detail ? (
        <TiltedCard className="mt-12 max-w-4xl" maxTilt={7}>
          <article className="border border-line bg-surface/80 p-6 md:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-5">
              <div>
                <h3 className="type-display text-ink">{featured.name}</h3>
                <p className="type-label mt-3">
                  {featured.kind} · {featured.year}
                </p>
              </div>
              <span className="border border-ember/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ember">
                {STATUS_LABEL[featured.status]}
              </span>
            </div>

            <dl className="mt-6 space-y-5">
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  Problem
                </dt>
                <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-base">
                  {featured.detail.problem}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  Approach
                </dt>
                <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-base">
                  {featured.detail.approach}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  Outcome
                </dt>
                <dd className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80 md:text-base">
                  {featured.detail.outcome}
                </dd>
              </div>
            </dl>

            <ul className="mt-7 flex flex-wrap gap-2">
              {featured.stack.map((tool) => (
                <li
                  key={tool}
                  className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted"
                >
                  {tool}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-4">
              {featured.repo ? (
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-xs text-ink underline decoration-line underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                >
                  View repository ↗
                </a>
              ) : (
                <p className="font-mono text-xs text-muted">
                  <span
                    aria-hidden="true"
                    className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-ember align-middle"
                  />
                  {featured.repoNote}
                </p>
              )}
            </div>
          </article>
        </TiltedCard>
      ) : null}

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {rest.map((project, index) => (
          <TiltedCard key={project.id} maxTilt={8} className="h-full">
            <article className="lift group flex h-full flex-col border border-line bg-surface/60 p-5 hover:border-ember/50 md:p-6">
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
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80 underline decoration-line underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
                  >
                    Repo ↗
                  </a>
                ) : (
                  <span className="font-mono text-[10px] text-muted">Local</span>
                )}
              </div>
            </article>
          </TiltedCard>
        ))}
      </div>

      <div className="mt-20 border-t border-line pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="type-label">More on GitHub — originals and forks</p>
          <a
            href={githubProfile.url}
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ember"
          >
            {githubProfile.publicRepos} public repositories ↗
          </a>
        </div>

        <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {moreRepos.map((repo) => (
            <li key={repo.name} className="border-t border-line/70 pt-3">
              <div className="flex items-baseline justify-between gap-4">
                <a
                  href={repo.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-xs text-ink transition-colors hover:text-ember"
                >
                  {repo.name} ↗
                </a>
                {repo.language ? (
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {repo.language}
                  </span>
                ) : null}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-ink/55">
                {repo.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
