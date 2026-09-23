"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGsapRegistered } from "@/lib/gsap";
import { modules } from "@/data/modules";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const CENTER = 50;
const RADIUS_X = 27;
const RADIUS_Y = 30;

const orderPositions = modules.map((_, index) => {
  const angle = (index / modules.length) * Math.PI * 2 - Math.PI / 2;
  return {
    left: CENTER + Math.cos(angle) * RADIUS_X,
    top: CENTER + Math.sin(angle) * RADIUS_Y,
  };
});

const chaosPositions = [
  { top: 14, left: 20 },
  { top: 8, left: 68 },
  { top: 34, left: 88 },
  { top: 62, left: 92 },
  { top: 86, left: 74 },
  { top: 90, left: 24 },
  { top: 64, left: 6 },
  { top: 30, left: 10 },
];

export function ChaosToOrder() {
  useGsapRegistered();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const captionRef = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    if (reducedMotion) {
      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.left = `${orderPositions[i].left}%`;
        el.style.top = `${orderPositions[i].top}%`;
      });
      lineRefs.current.forEach((el) => el?.setAttribute("stroke-dashoffset", "0"));
      if (captionRef.current) captionRef.current.style.opacity = "1";
      return;
    }

    const ctx = gsap.context(() => {
      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.left = `${chaosPositions[i].left}%`;
        el.style.top = `${chaosPositions[i].top}%`;
      });

      const tl = gsap.timeline();

      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.to(
          el,
          {
            left: `${orderPositions[i].left}%`,
            top: `${orderPositions[i].top}%`,
            ease: "power2.inOut",
            duration: 1,
          },
          0,
        );
      });

      lineRefs.current.forEach((line, i) => {
        if (!line) return;
        const length = line.getTotalLength ? line.getTotalLength() : 100;
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(line, { strokeDashoffset: 0, duration: 0.8, ease: "power1.inOut" }, 0.4 + i * 0.04);
      });

      tl.to(captionRef.current, { opacity: 1, duration: 0.5 }, 1.1);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=200%",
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
      id="core"
      className={`relative w-full bg-black ${reducedMotion ? "py-32" : "h-[300vh]"}`}
    >
      <div
        ref={innerRef}
        className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden"
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {modules.map((module, i) => (
            <line
              key={module.slug}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              x1={CENTER}
              y1={CENTER}
              x2={orderPositions[i].left}
              y2={orderPositions[i].top}
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="0.15"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <span className="absolute h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />

        {modules.map((module, i) => (
          <span
            key={module.slug}
            ref={(el) => {
              wordRefs.current[i] = el;
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-display text-xs font-medium tracking-[0.15em] text-white sm:text-sm"
          >
            {module.word}
          </span>
        ))}

        <p
          ref={captionRef}
          className="absolute bottom-16 px-6 text-center font-display text-2xl font-medium text-white opacity-0 sm:text-3xl"
        >
          Everything connected.
        </p>
      </div>
    </section>
  );
}
