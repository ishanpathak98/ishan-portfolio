import SplitText from "../components/reactbits/SplitText";
import BlurText from "../components/reactbits/BlurText";
import ScrambleText from "../components/reactbits/ScrambleText";
import Marquee from "../components/reactbits/Marquee";
import Parallax from "../components/fx/Parallax";
import { profile, skillGroups } from "../data/profile";

const STACK = skillGroups.map((group) => group.title.toUpperCase());

export default function Hero() {
  return (
    <section
      id="hero"
      data-chapter="hero"
      aria-labelledby="hero-title"
      className="page-x relative z-10 flex min-h-[100svh] flex-col justify-between pb-5 pt-24"
    >
      <div className="flex items-baseline justify-between border-b border-line/70 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        <span>{profile.role}</span>
        <span className="hidden sm:inline">{profile.location}</span>
        <span className="text-ember/80">01 — Intro</span>
      </div>

      <div className="depth-near relative py-10 md:py-14">
        <Parallax speed={0.05} depth>
          <h1
            id="hero-title"
            className="type-mega smear vel-skew text-ink"
            style={{ fontFeatureSettings: '"ss01" 1' }}
          >
            <SplitText text="Ishan" className="block" delay={0.15} stagger={0.03} />
            <span className="block text-ink/80">
              <SplitText text="Pathak" delay={0.32} stagger={0.03} />
            </span>
          </h1>
        </Parallax>

        <div className="mt-10 grid gap-8 border-t border-line/70 pt-6 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-start md:gap-16">
          <p className="type-lead text-ember">
            <ScrambleText text="Code to production." interval={28} />
          </p>
          <div className="max-w-xl">
            <p className="type-label mb-4">
              {profile.years} years · {profile.location}
            </p>
            <BlurText
              text={profile.intro}
              delay={0.5}
              immediate
              className="type-body text-ink/75"
            />
          </div>
        </div>
      </div>

      <div>
        <Marquee
          items={STACK}
          className="border-y border-line/70 py-3"
          duration={40}
        />

        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="type-label">Scroll</span>
            <span className="relative block h-12 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.4s_ease-in-out_infinite] bg-ember" />
            </span>
          </div>
          <div className="max-w-md text-right">
            <p className="font-mono text-[11px] leading-relaxed text-muted">
              {profile.standing}
            </p>
            <div className="mt-3 flex flex-wrap justify-end gap-5">
              <a
                href="#pipeline"
                className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-ember hover:decoration-ember"
              >
                Start the pipeline
              </a>
              <a
                href={profile.resume.url}
                download
                className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-ember underline decoration-ember/40 decoration-1 underline-offset-4 transition-colors hover:decoration-ember"
              >
                {profile.resume.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
