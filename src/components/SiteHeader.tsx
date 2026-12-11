import { profile } from "../data/profile";
import { tap } from "../lib/tap";

export default function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30">
      <div className="page-x">
        <div className="pointer-events-auto flex items-center justify-between border-b border-line/70 bg-base/70 py-4 backdrop-blur-md">
          <a
            href="#hero"
            className="group flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:text-ember"
            onClick={tap}
          >
            <span
              aria-hidden="true"
              className="block h-1.5 w-1.5 rounded-full bg-ember transition-transform duration-500 group-hover:scale-150"
            />
            {profile.name}
          </a>

          <nav aria-label="Chapters" className="hidden items-center gap-7 md:flex">
            {profile.chapters.slice(1, -1).map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={tap}
                className="group relative font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
              >
                <span className="mr-1.5 text-muted/60 group-hover:text-ember">
                  {chapter.index}
                </span>
                {chapter.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-ember transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume.url}
              download
              onClick={tap}
              className="hidden border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink/50 sm:block"
            >
              Résumé
            </a>
            <a
              href="#contact"
              onClick={tap}
              className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ember transition-colors duration-300 hover:border-ember hover:bg-ember hover:text-base"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
