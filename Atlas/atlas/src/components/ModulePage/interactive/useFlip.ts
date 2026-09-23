"use client";

import { RefObject, useLayoutEffect, useRef } from "react";
import { gsap, Flip, useGsapRegistered } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Animates `[data-flip-id]` children of `containerRef` from their previous
 * layout whenever `key` changes. Call the returned `capture()` right before
 * the state update that changes the layout.
 */
export function useFlip(containerRef: RefObject<HTMLElement | null>, key: unknown) {
  useGsapRegistered();
  const reducedMotion = usePrefersReducedMotion();
  const stateRef = useRef<Flip.FlipState | null>(null);

  const capture = () => {
    if (reducedMotion || !containerRef.current) return;
    stateRef.current = Flip.getState(containerRef.current.querySelectorAll("[data-flip-id]"));
  };

  useLayoutEffect(() => {
    const state = stateRef.current;
    if (!state || !containerRef.current) return;
    stateRef.current = null;
    Flip.from(state, {
      targets: containerRef.current.querySelectorAll("[data-flip-id]"),
      duration: 0.7,
      ease: "power3.inOut",
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5 }),
    });
  }, [key, containerRef]);

  return capture;
}
