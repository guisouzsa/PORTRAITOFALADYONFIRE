"use client";

import { useState } from "react";

const initial = [
  { id: "landing", label: "Build landing", group: "Today", done: false },
  { id: "gsap", label: "Study GSAP", group: "Today", done: true },
  { id: "review", label: "Review project", group: "Today", done: false },
  { id: "publish", label: "Publish portfolio", group: "Upcoming", done: false },
  { id: "case", label: "Create case study", group: "Upcoming", done: false },
];

export function TasksList() {
  const [tasks, setTasks] = useState(initial);
  const done = tasks.filter((task) => task.done).length;

  const toggle = (id: string) =>
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));

  return (
    <div className="flex flex-col gap-10">
      <div>
        <div className="flex items-baseline justify-between text-sm text-gray">
          <span>Progress</span>
          <span>
            <span className="font-display text-2xl text-white">{done}</span> / {tasks.length}
          </span>
        </div>
        <div className="mt-3 h-px w-full bg-line">
          <div
            className="h-px origin-left bg-white transition-transform duration-700 ease-out"
            style={{ transform: `scaleX(${done / tasks.length})` }}
          />
        </div>
      </div>

      {["Today", "Upcoming"].map((group) => (
        <div key={group}>
          <p className="mb-3 text-xs font-medium tracking-[0.3em] text-gray uppercase">{group}</p>
          <ul>
            {tasks
              .filter((task) => task.group === group)
              .map((task) => (
                <li key={task.id} className="border-b border-line">
                  <label className="flex cursor-pointer items-center gap-4 py-4">
                    <input
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggle(task.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-white/60 ${
                        task.done ? "scale-110 border-white bg-white" : "border-white/40"
                      }`}
                      aria-hidden="true"
                    >
                      <svg width="10" height="10" viewBox="0 0 14 14">
                        <path
                          d="M3 7 L6 10 L11 4"
                          fill="none"
                          stroke="#000"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="16"
                          strokeDashoffset={task.done ? 0 : 16}
                          className="transition-[stroke-dashoffset] duration-500"
                        />
                      </svg>
                    </span>
                    <span
                      className={`text-base transition-colors duration-500 sm:text-lg ${
                        task.done ? "text-gray line-through decoration-white/30" : "text-white"
                      }`}
                    >
                      {task.label}
                    </span>
                  </label>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
