"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGsapRegistered } from "@/lib/gsap";
import { modules } from "@/data/modules";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const orbitPositions = modules.map((_, index) => {
  const angle = (index / modules.length) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(angle), y: Math.sin(angle) };
});

export function AtlasCore() {
  useGsapRegistered();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const ringOuterRef = useRef<SVGCircleElement | null>(null);
  const ringInnerRef = useRef<SVGCircleElement | null>(null);
  const orbitRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.to(coreRef.current, { scale: 1.35, duration: 1, ease: "power1.inOut" }, 0)
        .to(orbitRef.current, { scale: 1.2, rotate: 130, duration: 1, ease: "power1.inOut" }, 0)
        .to(ringOuterRef.current, { rotate: 90, duration: 1, ease: "power1.inOut", transformOrigin: "50% 50%" }, 0)
        .to(ringInnerRef.current, { rotate: -70, duration: 1, ease: "power1.inOut", transformOrigin: "50% 50%" }, 0);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=150%",
        pin: innerRef.current,
        scrub: 1,
        animation: tl,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden bg-black ${reducedMotion ? "py-32" : "h-[220vh]"}`}
    >
      <div ref={innerRef} className="relative flex h-screen w-full flex-col items-center justify-center">
        <p className="absolute top-24 text-xs font-medium tracking-[0.3em] text-gray uppercase">
          The Atlas Core
        </p>

        <div className="relative flex h-[46vh] w-[46vh] items-center justify-center">
          <div ref={coreRef} className="relative flex h-full w-full items-center justify-center">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
              <circle
                ref={ringOuterRef}
                cx="100"
                cy="100"
                r="92"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.75"
                strokeDasharray="4 6"
              />
              <circle
                ref={ringInnerRef}
                cx="100"
                cy="100"
                r="68"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="0.75"
              />
            </svg>
            <div
              className={`h-3 w-3 rounded-full bg-white ${reducedMotion ? "" : "pulse-soft"}`}
              aria-hidden="true"
            />
          </div>

          <div
            ref={orbitRef}
            className={`absolute inset-[-8%] ${reducedMotion ? "" : "spin-slow"}`}
            aria-hidden="true"
          >
            {modules.map((module, i) => {
              const pos = orbitPositions[i];
              return (
                <span
                  key={module.slug}
                  className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80"
                  style={{
                    left: `${50 + pos.x * 50}%`,
                    top: `${50 + pos.y * 50}%`,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
