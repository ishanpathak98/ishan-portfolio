import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { skillGroups } from "../data/profile";
import KineticText from "../components/reactbits/KineticText";
import ScrambleText from "../components/reactbits/ScrambleText";
import Parallax from "../components/fx/Parallax";

const STAGES = [
  {
    name: "Commit",
    line: "A change lands — reviewed, versioned, traceable.",
    tools: ["Git", "Review"],
  },
  {
    name: "Build",
    line: "Jenkins assembles the artifact; Docker pins the runtime.",
    tools: ["Jenkins", "Docker", "Argo CD"],
  },
  {
    name: "Scan",
    line: "SonarQube and Trivy fail the build before a user can.",
    tools: ["SonarQube", "Trivy"],
  },
  {
    name: "Deploy",
    line: "Argo CD reconciles the cluster to the declared state.",
    tools: ["Kubernetes", "Amazon EKS", "Terraform"],
  },
  {
    name: "Observe",
    line: "Prometheus and Grafana prove it; Airflow keeps the data honest.",
    tools: ["Prometheus", "Grafana", "Airflow"],
  },
];

export default function Pipeline() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((stage) => {
        ScrollTrigger.create({
          trigger: stage,
          start: "top 72%",
          end: "bottom 42%",
          toggleClass: { targets: stage, className: "is-lit" },
        });
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={root}
      id="pipeline"
      data-chapter="pipeline"
      aria-labelledby="pipeline-title"
      className="page-x relative z-10 py-28 md:py-40"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="type-label text-ember">
            <ScrambleText text="02 — Pipeline" />
          </p>

          <Parallax speed={0.03}>
            <KineticText
              as="h2"
              text={"Five stages.\nNothing skipped."}
              className="type-display mt-6 text-ink"
            />
          </Parallax>

          <p className="type-body mt-7 max-w-sm text-ink/70">
            This is the path every change takes at work. Scroll through it: each
            stage lights when it is the one being read, the same way a pipeline
            reports where it is.
          </p>
          <p className="mt-8 border-l border-line pl-4 font-mono text-[11px] leading-relaxed text-muted">
            300+ Airflow DAGs run this pattern continuously. A 99% SLA does not
            leave room for manual steps.
          </p>
        </div>

        <ol className="space-y-0">
          {STAGES.map((stage, index) => (
            <li
              key={stage.name}
              data-stage
              className="stage group grid gap-4 py-8 md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
            >
              <span className="stage-index font-mono text-2xl tabular-nums tracking-[-0.04em] text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-3xl font-medium tracking-[-0.035em] text-ink transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
                  {stage.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                  {stage.line}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted md:justify-end md:text-right">
                {stage.tools.map((tool) => (
                  <li key={tool} className="border border-line/80 px-2 py-1">
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-24 border-t border-line pt-10">
        <p className="type-label">Toolbox</p>
        <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <li key={group.id} className="lift">
              <h3 className="text-[1rem] font-medium text-ink">{group.title}</h3>
              <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                {group.items.join(" / ")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">
                {group.note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
