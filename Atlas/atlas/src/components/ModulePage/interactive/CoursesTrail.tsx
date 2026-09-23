"use client";

import { useState } from "react";

const steps = ["Foundations", "Practice", "Projects", "Review", "Mastery"];

export function CoursesTrail() {
  const [completed, setCompleted] = useState(1);
  const finished = completed === steps.length;
  const progress = (Math.min(completed, steps.length - 1) / (steps.length - 1)) * 100;

  return (
    <div className="flex flex-col gap-12">
      <div className="relative">
        {/* Horizontal on desktop, vertical on mobile — same trail, recomposed. */}
        <div className="absolute top-2.5 right-[10%] left-[10%] hidden h-px bg-line sm:block">
          <div
            className="h-px bg-white transition-[width] duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="absolute top-2 bottom-2 left-2.5 w-px bg-line sm:hidden">
          <div
            className="w-px bg-white transition-[height] duration-700 ease-out"
            style={{ height: `${progress}%` }}
          />
        </div>

        <ol className="relative flex flex-col gap-8 sm:grid sm:grid-cols-5 sm:gap-0">
          {steps.map((step, i) => {
            const state = i < completed ? "done" : i === completed ? "current" : "locked";
            return (
              <li key={step} className="flex items-center gap-4 sm:flex-col sm:gap-4 sm:text-center">
                <span
                  className={`h-5 w-5 shrink-0 rounded-full border transition-all duration-500 ${
                    state === "done"
                      ? "border-white bg-white"
                      : state === "current"
                        ? "pulse-soft border-white bg-black"
                        : "border-white/25 bg-black"
                  }`}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.6rem] tracking-[0.2em] text-gray uppercase">Module 0{i + 1}</p>
                  <p className={`mt-1 text-sm ${state === "locked" ? "text-gray" : "text-white"}`}>{step}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setCompleted((c) => (finished ? 0 : c + 1))}
          className="rounded-full bg-white px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-black uppercase transition-colors duration-300 hover:bg-off-white"
        >
          {finished ? "Start over" : `Complete ${steps[completed]}`}
        </button>
        <p className="text-sm text-gray" aria-live="polite">
          {finished ? "Path complete." : `${completed} of ${steps.length} modules complete`}
        </p>
      </div>
    </div>
  );
}
