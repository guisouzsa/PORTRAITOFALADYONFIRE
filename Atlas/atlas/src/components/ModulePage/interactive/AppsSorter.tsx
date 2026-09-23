"use client";

import { useRef, useState } from "react";
import { Chip } from "./Chip";
import { useFlip } from "./useFlip";

const categories = ["All", "Create", "Communicate", "Build", "Organize", "Learn"] as const;
type Category = (typeof categories)[number];

const apps: { name: string; category: Exclude<Category, "All"> }[] = [
  { name: "Canvas", category: "Create" },
  { name: "Mail", category: "Communicate" },
  { name: "Editor", category: "Build" },
  { name: "Calendar", category: "Organize" },
  { name: "Library", category: "Learn" },
  { name: "Sketch", category: "Create" },
  { name: "Chat", category: "Communicate" },
  { name: "Terminal", category: "Build" },
  { name: "Notes", category: "Organize" },
  { name: "Academy", category: "Learn" },
  { name: "Studio", category: "Create" },
  { name: "Deploy", category: "Build" },
];

export function AppsSorter() {
  const [filter, setFilter] = useState<Category>("All");
  const gridRef = useRef<HTMLDivElement | null>(null);
  const capture = useFlip(gridRef, filter);

  // Matching apps move to the front; the rest stay visible but recede.
  const ordered =
    filter === "All"
      ? apps
      : [...apps].sort((a, b) => Number(b.category === filter) - Number(a.category === filter));

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Chip
            key={category}
            active={category === filter}
            onClick={() => {
              capture();
              setFilter(category);
            }}
          >
            {category}
          </Chip>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {ordered.map((app) => {
          const dimmed = filter !== "All" && app.category !== filter;
          return (
            <div
              key={app.name}
              data-flip-id={app.name}
              className={`flex aspect-square flex-col justify-between rounded-xl border p-3 transition-[opacity,border-color] duration-500 sm:p-4 ${
                dimmed ? "border-line-soft opacity-25" : "border-line opacity-100"
              }`}
            >
              <span className="h-6 w-6 rounded-md border border-white/40 bg-white/10" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-white">{app.name}</p>
                <p className="text-[0.6rem] tracking-[0.1em] text-gray uppercase">{app.category}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
