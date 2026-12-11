import CountUp from "../components/reactbits/CountUp";
import BlurText from "../components/reactbits/BlurText";
import KineticText from "../components/reactbits/KineticText";
import ScrambleText from "../components/reactbits/ScrambleText";
import Parallax from "../components/fx/Parallax";
import { roles } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      data-chapter="experience"
      aria-labelledby="experience-title"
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
            <ScrambleText text="04 — Experience" />
          </p>
          <KineticText
            id="experience-title"
            as="h2"
            text={"Three clusters.\nOne direction: less toil."}
            className="type-display mt-6 max-w-2xl text-ink"
          />
        </div>
        <p className="relative max-w-xs font-mono text-[11px] leading-relaxed text-muted">
          Numbers below are the ones I can stand behind. Read them as changes in
          state, not decoration.
        </p>
      </div>

      <ol className="mt-4">
        {roles.map((role, roleIndex) => (
          <li
            key={role.id}
            className="grid gap-8 border-b border-line py-14 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-12"
          >
            <div className="md:sticky md:top-28 md:self-start">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {role.period}
              </p>
              <Parallax speed={0.02}>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.035em] text-ink">
                  {role.company}
                </h3>
              </Parallax>
              <p className="mt-1 text-sm text-ember">{role.title}</p>
              <p
                aria-hidden="true"
                className="mt-6 font-mono text-[10px] tracking-[0.2em] text-muted/50"
              >
                0{roleIndex + 1} / 0{roles.length}
              </p>
            </div>

            <div>
              <BlurText
                text={role.summary}
                className="type-lead max-w-2xl text-ink/85"
              />

              <dl className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
                {role.metrics.map((metric) => (
                  <div key={metric.label} className="group bg-base p-5">
                    <dd className="font-mono text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-none tracking-[-0.05em] text-ink transition-colors duration-500 group-hover:text-ember">
                      <CountUp
                        to={metric.value}
                        suffix={metric.suffix}
                        prefix={metric.prefix}
                        ariaLabel={metric.label}
                      />
                    </dd>
                    <dt className="mt-3 text-xs leading-relaxed text-muted">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <ul className="mt-8 space-y-3">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-relaxed text-ink/70"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] h-px w-4 shrink-0 bg-ember/70"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {role.stack.join(" / ")}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
