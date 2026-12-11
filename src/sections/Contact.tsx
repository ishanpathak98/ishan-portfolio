import Magnet from "../components/reactbits/Magnet";
import KineticText from "../components/reactbits/KineticText";
import ScrambleText from "../components/reactbits/ScrambleText";
import Marquee from "../components/reactbits/Marquee";
import { certifications, profile } from "../data/profile";
import { tap } from "../lib/tap";

export default function Contact() {
  return (
    <section
      id="contact"
      data-chapter="contact"
      aria-labelledby="contact-title"
      className="page-x relative z-10 flex min-h-[94svh] flex-col justify-between overflow-hidden pb-6 pt-28 md:pt-40"
    >
      <div
        aria-hidden="true"
        className="fluid-glow depth-far pointer-events-none absolute -inset-x-24 bottom-0 top-1/3 -z-10 opacity-70"
      />

      <div>
        <p className="type-label text-ember">
          <ScrambleText text="05 — Contact" />
        </p>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
          <div>
            <h2
              id="contact-title"
              className="type-display smear max-w-3xl text-ink"
            >
              <KineticText as="span" text="Put the next" className="block" />
              <KineticText
                as="span"
                text="thing in"
                className="block"
                delay={0.1}
              />
              <KineticText
                as="span"
                text="production."
                className="block text-ember"
                delay={0.2}
              />
            </h2>

            <div className="mt-12">
              <Magnet strength={0.22} padding={24}>
                <a
                  href={`mailto:${profile.contact.email}`}
                  onClick={tap}
                  className="group inline-flex items-center gap-5 border border-ink/25 px-7 py-5 text-lg text-ink transition-colors duration-300 hover:border-ember hover:text-ember md:px-9 md:py-6 md:text-xl"
                >
                  <span>Start a conversation</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[1rem] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </Magnet>
              <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-muted">
                {profile.contact.email}
              </p>
              <a
                href={profile.resume.url}
                download
                onClick={tap}
                className="mt-4 inline-flex items-center gap-2 border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ember hover:text-ember"
              >
                <span aria-hidden="true">↓</span> {profile.resume.label}
              </a>
            </div>
          </div>

          <div className="space-y-10 lg:pt-2">
            <div>
              <h3 className="type-label">Elsewhere</h3>
              <ul className="mt-4 space-y-3">
                {profile.contact.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        link.href.startsWith("http")
                          ? "noreferrer noopener"
                          : undefined
                      }
                      onClick={tap}
                      className="block text-sm text-ink/80 transition-colors hover:text-ember"
                    >
                      {link.value}
                      <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-label">Certifications</h3>
              <ul className="mt-4 space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    <p className="text-sm leading-snug text-ink/85">
                      {cert.name}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      {cert.issuer}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <Marquee
          items={["CI/CD", "KUBERNETES", "OBSERVABILITY", "TERRAFORM", "AIRFLOW"]}
          className="border-y border-line/70 py-3"
          duration={44}
        />
        <footer className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            {profile.name} — {profile.role}, {profile.location}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            React · Three.js · GSAP
          </p>
        </footer>
      </div>
    </section>
  );
}
