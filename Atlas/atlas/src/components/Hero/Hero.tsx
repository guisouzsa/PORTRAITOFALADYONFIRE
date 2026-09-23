"use client";

import { CSSProperties, useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { modules } from "@/data/modules";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const scatter = [
  { top: "12%", left: "16%", dx: 12, dy: -10, duration: 7 },
  { top: "9%", left: "80%", dx: -10, dy: 12, duration: 8.5 },
  { top: "30%", left: "6%", dx: 8, dy: 14, duration: 6.5 },
  { top: "27%", left: "90%", dx: -12, dy: -8, duration: 9 },
  { top: "68%", left: "8%", dx: 10, dy: -12, duration: 7.5 },
  { top: "70%", left: "88%", dx: -8, dy: 10, duration: 6.8 },
  { top: "86%", left: "50%", dx: 14, dy: 8, duration: 8 },
  { top: "18%", left: "50%", dx: -10, dy: 10, duration: 7.2 },
];

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const metaRef = useRef<HTMLParagraphElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const play = () => {
      if (reducedMotion) {
        gsap.set(
          [wordsRef.current, titleRef.current, taglineRef.current, metaRef.current, cueRef.current],
          { opacity: 1, clearProps: "transform" },
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(titleRef.current, { opacity: 1, y: 0, duration: 0.9 })
        .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
        .to(metaRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .to(
          wordsRef.current,
          { opacity: 1, duration: 1.1, stagger: 0.06, ease: "power1.out" },
          "-=0.6",
        )
        .to(cueRef.current, { opacity: 1, duration: 0.6 }, "-=0.3");
    };

    const onReady = () => {
      play();
      clearTimeout(fallback);
    };

    window.addEventListener("atlas-ready", onReady, { once: true });
    const fallback = setTimeout(onReady, 1600);

    return () => {
      window.removeEventListener("atlas-ready", onReady);
      if (fallback) clearTimeout(fallback);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-black"
    >
      <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
        {modules.map((module, index) => {
          const pos = scatter[index];
          return (
            <span
              key={module.slug}
              ref={(el) => {
                wordsRef.current[index] = el;
              }}
              className="drift absolute font-display text-xs font-medium tracking-[0.2em] text-gray opacity-0 sm:text-sm"
              style={
                {
                  top: pos.top,
                  left: pos.left,
                  "--drift-x": `${pos.dx}px`,
                  "--drift-y": `${pos.dy}px`,
                  "--drift-duration": `${pos.duration}s`,
                } as CSSProperties
              }
            >
              {module.word}
            </span>
          );
        })}
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <h1
          ref={titleRef}
          className="translate-y-6 font-display text-6xl font-medium tracking-tight text-white opacity-0 sm:text-8xl lg:text-9xl"
        >
          ATLAS
        </h1>
        <p
          ref={taglineRef}
          className="mt-6 translate-y-4 text-balance text-base text-gray opacity-0 sm:text-lg"
        >
          Your map to the digital world.
        </p>
        <p
          ref={metaRef}
          className="mt-8 translate-y-4 text-xs tracking-[0.25em] text-gray/70 uppercase opacity-0"
        >
          AI · Apps · Information · Files · Tasks · Courses · Ideas · Projects
        </p>
      </div>

      <div
        ref={cueRef}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 opacity-0"
        aria-hidden="true"
      >
        <span className="text-[0.65rem] tracking-[0.2em] text-gray uppercase">Scroll</span>
        <span className="h-8 w-px bg-line" />
      </div>
    </section>
  );
}
