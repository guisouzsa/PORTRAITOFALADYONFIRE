import { ViewTransition } from "react";
import { AtlasModule } from "@/data/modules";
import { ModuleVisual } from "@/components/ModuleGallery/ModuleVisual";

type ModuleHeroProps = {
  module: AtlasModule;
  index: number;
  statement: string;
};

export function ModuleHero({ module, index, statement }: ModuleHeroProps) {
  return (
    <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-black px-6 pt-32 pb-16 sm:px-10 sm:pb-24">
      <div
        className="rise pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 scale-150 opacity-60 sm:right-[12%] md:block"
        style={{ animationDelay: "0.5s" }}
      >
        <ModuleVisual kind={module.kind} />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px]">
        <p className="rise text-xs font-medium tracking-[0.3em] text-gray uppercase">
          ATLAS / 0{index + 1}
        </p>

        <ViewTransition name={`module-${module.slug}`} share="morph" default="none">
          <h1 className="mt-6 w-fit font-display text-[clamp(2.25rem,11vw,8rem)] leading-none font-medium tracking-tight text-white">
            {module.word}
          </h1>
        </ViewTransition>

        <p
          className="rise mt-10 max-w-2xl text-balance font-display text-2xl font-medium leading-snug text-white sm:text-4xl"
          style={{ animationDelay: "0.15s" }}
        >
          {statement}
        </p>

        <div className="rise mt-10 flex items-center gap-4" style={{ animationDelay: "0.3s" }}>
          <a
            href="#explore"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-300 hover:border-white"
          >
            Explore
          </a>
          <span className="text-sm text-gray">{module.tagline}</span>
        </div>
      </div>
    </section>
  );
}
