"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGsapRegistered } from "@/lib/gsap";
import { modules } from "@/data/modules";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const explodedPositions = [
  { top: 18, left: 16 },
  { top: 80, left: 20 },
  { top: 12, left: 50 },
  { top: 16, left: 84 },
  { top: 50, left: 91 },
  { top: 84, left: 78 },
  { top: 88, left: 50 },
  { top: 50, left: 9 },
];

export function ExplodedView() {
  useGsapRegistered();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const captionRef = useRef<HTMLParagraphElement | null>(null);

  useLayoutEffect(() => {
    if (reducedMotion) {
      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.left = `${explodedPositions[i].left}%`;
        el.style.top = `${explodedPositions[i].top}%`;
        el.style.opacity = "1";
      });
      if (captionRef.current) captionRef.current.style.opacity = "1";
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, { left: "50%", top: "50%", opacity: 0, scale: 0.6 });
        tl.to(
          el,
          {
            left: `${explodedPositions[i].left}%`,
            top: `${explodedPositions[i].top}%`,
            opacity: 1,
            scale: 1,
            ease: "power3.out",
            duration: 1,
          },
          i * 0.05,
        );
      });

      lineRefs.current.forEach((line, i) => {
        if (!line) return;
        tl.to(line, { opacity: 0, duration: 0.5 }, i * 0.05);
      });

      tl.to(captionRef.current, { opacity: 1, duration: 0.6 }, "-=0.3");

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=180%",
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
      className={`relative w-full bg-black ${reducedMotion ? "py-32" : "h-[260vh]"}`}
    >
      <div
        ref={innerRef}
        className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden"
      >
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {modules.map((module, i) => (
            <line
              key={module.slug}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              x1={50}
              y1={50}
              x2={explodedPositions[i].left}
              y2={explodedPositions[i].top}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="0.1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {modules.map((module, i) => (
          <Link
            key={module.slug}
            href={`/atlas/${module.slug}`}
            ref={(el) => {
              wordRefs.current[i] = el;
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-display text-base font-medium tracking-tight text-white opacity-0 transition-colors hover:text-gray sm:text-xl"
          >
            {module.word}
          </Link>
        ))}

        <p
          ref={captionRef}
          className="pointer-events-none absolute px-6 text-center font-display text-2xl font-medium text-white opacity-0 sm:text-3xl"
        >
          Eight dimensions.
          <br />
          One system.
        </p>
      </div>
    </section>
  );
}
