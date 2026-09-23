"use client";

import { useEffect, useState } from "react";
import { Chip } from "./Chip";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const prompts = [
  {
    question: "Summarize this week's reading.",
    answer:
      "Three themes stood out: interfaces are getting quieter, motion is being used to explain instead of decorate, and small tools are replacing large platforms.",
  },
  {
    question: "Plan my afternoon.",
    answer:
      "14:00 — finish the landing hero. 15:30 — review GSAP timelines. 16:30 — write the case study outline. Everything else can wait until tomorrow.",
  },
  {
    question: "Explain view transitions simply.",
    answer:
      "The browser takes a picture of the page before and after a change, then animates between them — so one element can appear to travel from one page to the next.",
  },
];

export function AiChat() {
  const reducedMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(0);
  const answer = prompts[active].answer;
  const shown = reducedMotion ? answer.length : Math.min(typed, answer.length);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => {
      setTyped((count) => {
        if (count >= answer.length) {
          clearInterval(id);
          return count;
        }
        return count + 2;
      });
    }, 18);
    return () => clearInterval(id);
  }, [answer, reducedMotion]);

  const choose = (index: number) => {
    setActive(index);
    setTyped(0);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt, i) => (
          <Chip key={prompt.question} active={i === active} onClick={() => choose(i)}>
            {prompt.question}
          </Chip>
        ))}
      </div>

      <div className="flex flex-col gap-5">
        <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-white px-4 py-3 text-sm text-black">
          {prompts[active].question}
        </div>
        <div className="flex max-w-2xl gap-3">
          <span className="pulse-soft mt-2 h-2 w-2 shrink-0 rounded-full bg-white" aria-hidden="true" />
          <p className="min-h-28 text-base leading-relaxed text-white sm:text-lg">
            {answer.slice(0, shown)}
            {shown < answer.length && (
              <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-white" aria-hidden="true" />
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
