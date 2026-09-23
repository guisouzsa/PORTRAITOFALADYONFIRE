"use client";

import { useRef, useState } from "react";
import { useFlip } from "./useFlip";

const feed = [
  { title: "A practical guide to motion in interfaces", source: "Journal", signal: true },
  { title: "You won't believe these 10 productivity hacks", source: "Feed", signal: false },
  { title: "How browsers render a frame, step by step", source: "Docs", signal: true },
  { title: "Trending: everyone is talking about this", source: "Social", signal: false },
  { title: "Designing systems that scale with a team", source: "Essay", signal: true },
  { title: "Breaking: minor update to a minor app", source: "Alert", signal: false },
  { title: "The case for fewer, better tools", source: "Newsletter", signal: true },
  { title: "Sponsored: the only course you'll ever need", source: "Ad", signal: false },
];

export function InformationFilter() {
  const [filtered, setFiltered] = useState(false);
  const listRef = useRef<HTMLUListElement | null>(null);
  const capture = useFlip(listRef, filtered);
  const visible = filtered ? feed.filter((item) => item.signal) : feed;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-gray">
          <span className="font-display text-2xl text-white">{visible.length}</span> / {feed.length} items
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={filtered}
          onClick={() => {
            capture();
            setFiltered((v) => !v);
          }}
          className="flex items-center gap-3 text-xs font-medium tracking-[0.1em] text-white uppercase"
        >
          Filter
          <span
            className={`relative h-6 w-11 rounded-full border transition-colors duration-300 ${
              filtered ? "border-white bg-white" : "border-line"
            }`}
            aria-hidden="true"
          >
            <span
              className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-all duration-300 ${
                filtered ? "left-6 bg-black" : "left-1 bg-gray"
              }`}
            />
          </span>
        </button>
      </div>

      <ul ref={listRef} className="flex flex-col">
        {visible.map((item) => (
          <li
            key={item.title}
            data-flip-id={item.title}
            className="flex items-baseline justify-between gap-6 border-b border-line py-4"
          >
            <span className={`text-sm sm:text-base ${item.signal ? "text-white" : "text-gray"}`}>{item.title}</span>
            <span className="shrink-0 text-[0.6rem] tracking-[0.15em] text-gray uppercase">{item.source}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
