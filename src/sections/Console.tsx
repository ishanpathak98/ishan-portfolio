import { useEffect, useRef, useState } from "react";
import HudPanel from "../components/hud/HudPanel";
import Gauge from "../components/hud/Gauge";
import Sparkline from "../components/hud/Sparkline";
import KineticText from "../components/reactbits/KineticText";
import ScrambleText from "../components/reactbits/ScrambleText";
import { consoleStages } from "../data/console";
import { tap } from "../lib/tap";
import { sceneState } from "../scene/sceneState";

const STEP_MS = 620;

export default function Console() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [clock, setClock] = useState("--:--:--");
  const timers = useRef<number[]>([]);
  const root = useRef<HTMLElement>(null);

  const stage = consoleStages[active];
  const total = consoleStages.length;
  const index = String(active + 1).padStart(2, "0");

  useEffect(() => {
    const read = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());

    setClock(read());
    const id = window.setInterval(() => setClock(read()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, []);

  // Tell the scene which slice of the page this chapter owns, so the 3D
  // pipeline model shows here and only here.
  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const measure = () => {
      const rect = element.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const start = (top - window.innerHeight * 0.35) / max;
      const end = (top + rect.height - window.innerHeight * 0.25) / max;
      sceneState.pipelineWindow.start = Math.min(Math.max(start, 0), 0.95);
      sceneState.pipelineWindow.end = Math.min(
        Math.max(end, sceneState.pipelineWindow.start + 0.05),
        1
      );
    };

    measure();
    const late = window.setTimeout(measure, 800);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(late);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const select = (next: number) => {
    clearTimers();
    setRunning(false);
    setActive(next);
    tap();
  };

  const run = () => {
    if (running) return;
    tap();
    clearTimers();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(total - 1);
      return;
    }

    setRunning(true);
    setActive(0);
    consoleStages.forEach((_, step) => {
      if (step === 0) return;
      timers.current.push(
        window.setTimeout(() => setActive(step), step * STEP_MS)
      );
    });
    timers.current.push(
      window.setTimeout(() => setRunning(false), total * STEP_MS)
    );
  };

  return (
    <section
      ref={root}
      id="console"
      data-chapter="console"
      aria-labelledby="console-title"
      className="page-x relative z-10 py-32 md:py-44"
    >
      <div className="relative flex flex-wrap items-end justify-between gap-8 border-b border-line pb-8">
        <span
          aria-hidden="true"
          className="type-watermark depth-far pointer-events-none absolute -left-2 -top-16 hidden select-none md:block"
        >
          02
        </span>
        <div className="depth-near relative">
          <p className="type-label text-ember">
            <ScrambleText text="02 — Console" />
          </p>
          <KineticText
            id="console-title"
            as="h2"
            text="Watch it run."
            className="type-display mt-6 text-ink"
          />
        </div>
        <p className="relative max-w-sm font-mono text-[11px] leading-relaxed text-muted">
          Pick a stage, or run the whole thing. Every number here is from work I
          shipped; the telemetry around it is simulated, and labelled so.
        </p>
      </div>

      <HudPanel className="p-4 sm:p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 pb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span className="flex items-center gap-2 text-ink">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-ember"
            />
            ishp-ops / ap-south-1
          </span>
          <span className="flex items-center gap-4">
            <span className="tabular-nums">IST {clock}</span>
            <span className="border border-line px-2 py-0.5 text-[9px]">
              simulated
            </span>
          </span>
        </div>

        <div
          role="group"
          aria-label="Pipeline stages"
          className="mt-5 flex flex-wrap gap-2"
        >
          {consoleStages.map((item, step) => {
            const selected = step === active;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => select(step)}
                aria-pressed={selected}
                className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                  selected
                    ? "border-ember bg-ember/10 text-ember"
                    : "border-line text-muted hover:border-ink/40 hover:text-ink"
                }`}
              >
                <span aria-hidden="true" className="mr-2 text-[9px] opacity-60">
                  0{step + 1}
                </span>
                {item.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[12rem_minmax(0,1fr)]">
          <div className="flex flex-col items-center justify-center border border-line/70 p-5">
            <div className="relative">
              <Gauge
                value={active + 1}
                max={total}
                label={`Stage ${active + 1} of ${total}, ${stage.name}`}
              />
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-display-md font-semibold leading-none tabular-nums tracking-[-0.04em] text-ink">
                  {index}
                </span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  of 0{total}
                </span>
              </div>
            </div>
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ember">
              {stage.status}
            </p>
            <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              {stage.tools}
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="text-2xl font-medium tracking-[-0.02em] text-ink md:text-3xl">
                {stage.name}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {stage.summary}
              </p>
            </div>

            <dl className="grid gap-px overflow-hidden border border-line/80 bg-line/60 sm:grid-cols-3">
              {stage.kpis.map((kpi) => (
                <div key={kpi.label} className="bg-base/80 p-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {kpi.label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-xl font-medium tabular-nums text-ink">
                    {kpi.value}
                    <span className="mt-2 block font-sans text-[11px] font-normal leading-snug tracking-normal text-ink/55">
                      {kpi.note}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="border border-line/70 p-4">
              <div className="flex items-baseline justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                <span>Throughput · last 40m</span>
                <span className="text-ember/80">simulated</span>
              </div>
              <div className="mt-3">
                <Sparkline key={stage.id} values={stage.load} />
              </div>
            </div>

            <div className="border border-line/70 bg-base/70 p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                Stream
              </p>
              <ul
                aria-live="polite"
                aria-atomic="false"
                className="mt-3 space-y-1.5 font-mono text-[11px] leading-relaxed"
              >
                {stage.logs.map((line, lineIndex) => (
                  <li
                    key={`${stage.id}-${line}`}
                    className="hud-line flex min-w-0 gap-2 text-ink/70"
                    style={{ animationDelay: `${lineIndex * 70}ms` }}
                  >
                    <span aria-hidden="true" className="shrink-0 text-ember/70">
                      ›
                    </span>
                    <span className="break-words">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-4">
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="group inline-flex items-center gap-3 border border-ember/60 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ember transition-colors duration-300 hover:bg-ember hover:text-base disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span
              aria-hidden="true"
              className={`block h-1.5 w-1.5 rounded-full bg-current ${
                running ? "animate-ping" : ""
              }`}
            />
            {running ? "Running pipeline" : "Run pipeline"}
          </button>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            {running ? `stage 0${active + 1} / 0${total}` : "idle · no live data"}
          </p>
        </div>
      </HudPanel>
    </section>
  );
}
