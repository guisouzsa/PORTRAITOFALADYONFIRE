"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const SESSION_KEY = "atlas-loaded";

export function LoadingScreen() {
  const reducedMotion = usePrefersReducedMotion();
  const [skip, setSkip] = useState(true);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<SVGPathElement | null>(null);
  const dotsRef = useRef<(SVGCircleElement | null)[]>([]);
  const wordRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const alreadyLoaded = sessionStorage.getItem(SESSION_KEY);
    // Defaulting to true keeps server and first client render identical;
    // this read reconciles it right after hydration, client-only.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSkip(Boolean(alreadyLoaded) || reducedMotion);
    sessionStorage.setItem(SESSION_KEY, "1");
  }, [reducedMotion]);

  useEffect(() => {
    if (skip) {
      window.dispatchEvent(new Event("atlas-ready"));
      return;
    }

    document.documentElement.style.overflow = "hidden";

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      onComplete: () => {
        document.documentElement.style.overflow = "";
        window.dispatchEvent(new Event("atlas-ready"));
      },
    });

    tl.set(dotsRef.current, { scale: 0, transformOrigin: "center" })
      .set(lineRef.current, { strokeDasharray: 60, strokeDashoffset: 60 })
      .to(dotsRef.current, { scale: 1, duration: 0.35, stagger: 0.08 })
      .to(lineRef.current, { strokeDashoffset: 0, duration: 0.45 }, "-=0.15")
      .to(wordRef.current, { opacity: 1, y: 0, duration: 0.4 }, "-=0.1")
      .to({}, { duration: 0.25 })
      .to(overlayRef.current, { autoAlpha: 0, duration: 0.5, ease: "power1.inOut" });

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, [skip]);

  if (skip) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center gap-3 bg-black"
    >
      <svg viewBox="0 0 32 32" width={28} height={28} fill="none">
        <path
          ref={lineRef}
          d="M16 6 L6 26 M16 6 L26 26 M10.5 18 H21.5"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle ref={(el) => { dotsRef.current[0] = el; }} cx="16" cy="6" r="2.4" fill="#fff" />
        <circle ref={(el) => { dotsRef.current[1] = el; }} cx="6" cy="26" r="2.4" fill="#fff" />
        <circle ref={(el) => { dotsRef.current[2] = el; }} cx="26" cy="26" r="2.4" fill="#fff" />
      </svg>
      <span ref={wordRef} className="translate-y-2 font-display text-lg font-medium tracking-[0.2em] text-white opacity-0">
        ATLAS
      </span>
    </div>
  );
}
