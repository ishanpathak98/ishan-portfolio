import Scene from "./scene/Scene";
import Atmosphere from "./components/fx/Atmosphere";
import LiquidDivider from "./components/fx/LiquidDivider";
import SiteHeader from "./components/SiteHeader";
import ChapterRail from "./components/ChapterRail";
import ClickSpark from "./components/reactbits/ClickSpark";
import Hero from "./sections/Hero";
import Pipeline from "./sections/Pipeline";
import Console from "./sections/Console";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { useScrollProgress } from "./hooks/useScrollProgress";
import { useDeviceTilt } from "./hooks/useDeviceTilt";
import { useScrollVelocity } from "./hooks/useScrollVelocity";
import { usePointerField } from "./hooks/usePointerField";

export default function App() {
  const progress = useScrollProgress();
  useDeviceTilt();
  useScrollVelocity();
  usePointerField();

  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ember focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-base"
      >
        Skip to content
      </a>

      <Scene />
      <Atmosphere className="z-[1]" />
      <div
        aria-hidden="true"
        className="page-scan pointer-events-none fixed inset-0 z-[1] opacity-70"
      />
      <ClickSpark />
      <SiteHeader />
      <ChapterRail progress={progress} />

      <main className="relative z-10">
        <Hero />
        <LiquidDivider />
        <Pipeline />
        <LiquidDivider flip />
        <Console />
        <Experience />
        <LiquidDivider />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
