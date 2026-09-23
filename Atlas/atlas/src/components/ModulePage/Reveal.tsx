"use client";

import { ElementType, ReactNode, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGsapRegistered } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type RevealProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

/** Fades `[data-reveal]` children up as they scroll into view. */
export function Reveal({ as: Tag = "div", className, children }: RevealProps) {
  useGsapRegistered();
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { opacity: 0, y: 24 });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }),
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <Tag ref={rootRef} className={className}>
      {children}
    </Tag>
  );
}
