"use client";

import { useRef, useState } from "react";
import { Chip } from "./Chip";
import { useFlip } from "./useFlip";

const notes = [
  { text: "Landing", theme: "Design" },
  { text: "Next.js", theme: "Development" },
  { text: "Morning pages", theme: "Writing" },
  { text: "Branding", theme: "Design" },
  { text: "React", theme: "Development" },
  { text: "Essay draft", theme: "Writing" },
  { text: "Motion", theme: "Design" },
  { text: "APIs", theme: "Development" },
  { text: "Newsletter", theme: "Writing" },
  { text: "Type scale", theme: "Design" },
  { text: "Edge cache", theme: "Development" },
];

const themes = ["Design", "Development", "Writing"];

// Fixed scatter so server and client render the same layout.
const scatter = [
  { x: 4, y: 8, r: -4 },
  { x: 62, y: 4, r: 3 },
  { x: 30, y: 38, r: -2 },
  { x: 78, y: 42, r: 5 },
  { x: 10, y: 66, r: 2 },
  { x: 48, y: 74, r: -5 },
  { x: 36, y: 6, r: 4 },
  { x: 70, y: 76, r: -3 },
  { x: 2, y: 38, r: 3 },
  { x: 52, y: 40, r: -2 },
  { x: 82, y: 14, r: 2 },
];

export function IdeasBoard() {
  const [grouped, setGrouped] = useState(false);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const capture = useFlip(boardRef, grouped);

  const toggle = (value: boolean) => {
    if (value === grouped) return;
    capture();
    setGrouped(value);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-2">
        <Chip active={!grouped} onClick={() => toggle(false)}>
          Scattered
        </Chip>
        <Chip active={grouped} onClick={() => toggle(true)}>
          Group by theme
        </Chip>
      </div>

      <div ref={boardRef}>
        {grouped ? (
          <div className="grid gap-8 sm:grid-cols-3">
            {themes.map((theme) => (
              <div key={theme}>
                <p className="mb-4 font-display text-xl font-medium text-white">{theme}</p>
                <div className="flex flex-col gap-2 border-l border-line pl-4">
                  {notes
                    .filter((note) => note.theme === theme)
                    .map((note) => (
                      <Note key={note.text} text={note.text} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative h-[420px] sm:h-[340px]">
            {notes.map((note, i) => (
              <Note
                key={note.text}
                text={note.text}
                className="absolute"
                style={{
                  // Share of the free width, so notes never spill past the edge on mobile.
                  left: `calc((100% - 7.5rem) * ${scatter[i].x / 100})`,
                  top: `${scatter[i].y}%`,
                  transform: `rotate(${scatter[i].r}deg)`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Note({ text, className = "", style }: { text: string; className?: string; style?: React.CSSProperties }) {
  return (
    <span
      data-flip-id={text}
      className={`w-fit rounded-md border border-line bg-black px-3 py-2 text-sm whitespace-nowrap text-white ${className}`}
      style={style}
    >
      {text}
    </span>
  );
}
