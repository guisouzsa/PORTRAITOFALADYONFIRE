"use client";

import { useRef, useState } from "react";
import { useFlip } from "./useFlip";

const parts = [
  { id: "ai", label: "AI", detail: "Research assistant", span: "sm:col-span-2" },
  { id: "files", label: "Files", detail: "12 assets", span: "" },
  { id: "tasks", label: "Tasks", detail: "3 of 5 done", span: "sm:row-span-2" },
  { id: "ideas", label: "Ideas", detail: "Motion, Branding", span: "" },
  { id: "courses", label: "Courses", detail: "GSAP — Module 3", span: "" },
  { id: "apps", label: "Apps", detail: "Editor, Deploy", span: "" },
];

// Where each part floats before assembly, as a share of the free width.
const loose = [
  { x: 6, y: 10 },
  { x: 92, y: 4 },
  { x: 52, y: 30 },
  { x: 100, y: 58 },
  { x: 14, y: 64 },
  { x: 62, y: 78 },
];

export function ProjectsAssembly() {
  const [assembled, setAssembled] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const capture = useFlip(rootRef, assembled);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => {
            capture();
            setAssembled((v) => !v);
          }}
          className="rounded-full bg-white px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-black uppercase transition-colors duration-300 hover:bg-off-white"
        >
          {assembled ? "Take apart" : "Assemble project"}
        </button>
        <p className="text-sm text-gray">{assembled ? "One project. Everything connected." : "Six separate parts."}</p>
      </div>

      <div ref={rootRef}>
        {assembled ? (
          <div className="rounded-xl border border-white/40 p-4 sm:p-6">
            <p className="mb-4 font-display text-2xl font-medium text-white">ATLAS — Portfolio</p>
            <div className="grid auto-rows-[88px] grid-cols-2 gap-3 sm:grid-cols-4">
              {parts.map((part) => (
                <Part key={part.id} part={part} className={part.span} />
              ))}
            </div>
          </div>
        ) : (
          <div className="relative h-[420px] sm:h-[360px]">
            {parts.map((part, i) => (
              <Part
                key={part.id}
                part={part}
                className="absolute w-36 sm:w-44"
                style={{ left: `calc((100% - 11rem) * ${loose[i].x / 100})`, top: `${loose[i].y}%` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Part({
  part,
  className = "",
  style,
}: {
  part: (typeof parts)[number];
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      data-flip-id={part.id}
      className={`flex min-h-[88px] flex-col justify-between rounded-lg border border-line bg-black p-3 ${className}`}
      style={style}
    >
      <span className="text-[0.6rem] tracking-[0.2em] text-gray uppercase">{part.label}</span>
      <span className="text-sm text-white">{part.detail}</span>
    </div>
  );
}
