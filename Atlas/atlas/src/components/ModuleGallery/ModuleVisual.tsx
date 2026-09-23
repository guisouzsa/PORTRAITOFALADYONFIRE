import { ReactElement } from "react";
import { ModuleKind } from "@/data/modules";

const bar = "h-2 rounded-full bg-white/70";
const dim = "h-2 rounded-full bg-white/25";

function AiVisual() {
  return (
    <div className="flex w-40 flex-col gap-2.5">
      <span className={`${bar} anim-grow-x w-full`} style={{ animationDelay: "0s" }} />
      <span className={`${bar} anim-grow-x w-4/5`} style={{ animationDelay: "0.25s" }} />
      <span className={`${bar} anim-grow-x w-3/5`} style={{ animationDelay: "0.5s" }} />
    </div>
  );
}

function AppsVisual() {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          className="anim-pop h-6 w-6 rounded-[6px] border border-white/30 bg-white/10"
          style={{ animationDelay: `${(i % 3) * 0.15 + Math.floor(i / 3) * 0.15}s` }}
        />
      ))}
    </div>
  );
}

function InformationVisual() {
  return (
    <div className="flex w-40 flex-col gap-2.5">
      <span className={`${bar} anim-grow-x w-full`} style={{ animationDelay: "0s" }} />
      <span className={`${dim} anim-grow-x w-2/5`} style={{ animationDelay: "0.2s" }} />
      <span className={`${bar} anim-grow-x w-3/4`} style={{ animationDelay: "0.4s" }} />
      <span className={`${dim} anim-grow-x w-1/4`} style={{ animationDelay: "0.6s" }} />
    </div>
  );
}

function FilesVisual() {
  return (
    <div className="relative h-24 w-24">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="anim-settle absolute h-16 w-12 rounded-[4px] border border-white/30 bg-black"
          style={{
            left: `${i * 10}px`,
            top: `${(2 - i) * 6}px`,
            animationDelay: `${i * 0.2}s`,
            zIndex: 3 - i,
          }}
        />
      ))}
    </div>
  );
}

function TasksVisual() {
  return (
    <div className="flex w-40 flex-col gap-3.5">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0">
            <rect x="0.75" y="0.75" width="12.5" height="12.5" rx="2" fill="none" stroke="rgba(255,255,255,0.4)" />
            <path
              d="M3 7 L6 10 L11 4"
              fill="none"
              stroke="#fff"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="anim-check"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          </svg>
          <span className={`${i === 2 ? dim : bar} w-24`} />
        </div>
      ))}
    </div>
  );
}

function CoursesVisual() {
  return (
    <div className="relative w-40 border-t border-dashed border-white/25 pt-0">
      <span className="anim-track absolute -top-1 h-2.5 w-2.5 rounded-full bg-white" />
    </div>
  );
}

function IdeasVisual() {
  const dots = [
    { top: 10, left: 20 },
    { top: 55, left: 5 },
    { top: 70, left: 55 },
    { top: 20, left: 75 },
    { top: 45, left: 40 },
  ];
  return (
    <div className="relative h-24 w-32">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 80">
        <line x1="24" y1="14" x2="44" y2="47" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <line x1="44" y1="47" x2="58" y2="72" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <line x1="44" y1="47" x2="78" y2="22" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <line x1="44" y1="47" x2="8" y2="58" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      </svg>
      {dots.map((d, i) => (
        <span
          key={i}
          className="anim-pop absolute h-2 w-2 rounded-full bg-white"
          style={{ top: `${d.top}%`, left: `${d.left}%`, animationDelay: `${i * 0.25}s` }}
        />
      ))}
    </div>
  );
}

function ProjectsVisual() {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      <span className="anim-pop h-14 w-14 rounded-[6px] border border-white/30 bg-white/10" style={{ animationDelay: "0s" }} />
      <span className="anim-pop h-14 w-8 rounded-[6px] border border-white/30 bg-white/10" style={{ animationDelay: "0.2s" }} />
      <span className="anim-pop h-8 w-14 rounded-[6px] border border-white/30 bg-white/10" style={{ animationDelay: "0.4s" }} />
      <span className="anim-pop h-8 w-8 rounded-[6px] border border-white/30 bg-white/10" style={{ animationDelay: "0.6s" }} />
    </div>
  );
}

const visuals: Record<ModuleKind, () => ReactElement> = {
  ai: AiVisual,
  apps: AppsVisual,
  information: InformationVisual,
  files: FilesVisual,
  tasks: TasksVisual,
  courses: CoursesVisual,
  ideas: IdeasVisual,
  projects: ProjectsVisual,
};

export function ModuleVisual({ kind }: { kind: ModuleKind }) {
  const Visual = visuals[kind];
  return (
    <div className="flex h-40 w-full items-center justify-center" aria-hidden="true">
      <Visual />
    </div>
  );
}
