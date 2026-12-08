import { profile } from "../data/profile";

export default function ChapterRail({ progress }: { progress: number }) {
  const active = Math.min(
    profile.chapters.length - 1,
    Math.floor(progress * profile.chapters.length)
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-4 lg:flex"
      >
        {profile.chapters.map((chapter, index) => (
          <div key={chapter.id} className="flex items-center gap-2">
            <span
              className={`block h-px transition-all duration-500 ${
                index === active ? "w-8 bg-ember" : "w-4 bg-line"
              }`}
            />
            <span
              className={`font-mono text-[9px] tracking-[0.16em] transition-colors duration-500 ${
                index === active ? "text-ink" : "text-muted/50"
              }`}
            >
              {chapter.index}
            </span>
          </div>
        ))}
      </div>

      <div
        aria-hidden="true"
        className="fixed inset-x-0 bottom-0 z-20 h-px bg-line/60"
      >
        <div
          className="h-full origin-left bg-ember transition-[width] duration-150 ease-linear"
          style={{ width: `${Math.round(progress * 1000) / 10}%` }}
        />
      </div>
    </>
  );
}
