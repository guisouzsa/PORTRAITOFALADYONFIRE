"use client";

import { useLayoutEffect, useRef, ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGsapRegistered } from "@/lib/gsap";
import { modules } from "@/data/modules";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ModuleVisual } from "./ModuleVisual";

export function ModuleGallery() {
  useGsapRegistered();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const distance = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${distance}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section id="modules" className="bg-black px-6 py-24 sm:px-10">
        <GalleryHeading />
        <div className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 no-scrollbar">
          {modules.map((module) => (
            <ModulePanel key={module.slug} module={module} className="w-[82vw] shrink-0 snap-start sm:w-[420px]" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} id="modules" className="relative h-screen w-full overflow-hidden bg-black">
      <div ref={trackRef} className="flex h-full w-max">
        <div className="flex h-full w-screen shrink-0 flex-col justify-center px-6 sm:px-10">
          <GalleryHeading />
        </div>
        {modules.map((module) => (
          <ModulePanel key={module.slug} module={module} className="h-full w-screen shrink-0 px-6 sm:px-10" />
        ))}
      </div>
    </section>
  );
}

function GalleryHeading() {
  return (
    <div className="max-w-xl">
      <p className="mb-4 text-xs font-medium tracking-[0.3em] text-gray uppercase">Explore</p>
      <h2 className="text-balance font-display text-4xl font-medium text-white sm:text-5xl">
        Eight modules.
        <br />
        One system.
      </h2>
      <p className="mt-6 text-sm text-gray">Scroll to move through each one.</p>
    </div>
  );
}

function ModulePanel({
  module,
  className,
}: {
  module: (typeof modules)[number];
  className: string;
}) {
  return (
    <div id={module.slug} className={`flex flex-col justify-center border-l border-line ${className}`}>
      <span className="text-xs font-medium tracking-[0.2em] text-gray">
        0{modules.indexOf(module) + 1} — {module.name}
      </span>
      {/* Shares its name with the module page's title, so it morphs into it on navigation. */}
      <ViewTransition name={`module-${module.slug}`} share="morph" default="none">
        <h3 className="mt-4 w-fit font-display text-[clamp(2.25rem,9vw,4.5rem)] leading-none font-medium text-white">
          {module.word}
        </h3>
      </ViewTransition>
      <p className="mt-5 text-sm text-gray sm:text-base">{module.tagline}</p>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray/80">{module.description}</p>
      <div className="mt-10">
        <ModuleVisual kind={module.kind} />
      </div>
      <Link
        href={`/atlas/${module.slug}`}
        className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-line px-5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-300 hover:border-white"
      >
        Explore {module.name}
        <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}
