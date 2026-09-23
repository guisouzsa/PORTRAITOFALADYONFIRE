import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import { modules } from "@/data/modules";

export function RelatedModules({ current }: { current: string }) {
  const index = modules.findIndex((m) => m.slug === current);
  // The next three modules, wrapping around, so every page links forward.
  const related = [1, 2, 3].map((offset) => modules[(index + offset) % modules.length]);

  return (
    <section className="border-t border-line bg-black px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-xs font-medium tracking-[0.3em] text-gray uppercase">Continue exploring</p>

        <div className="mt-12 grid gap-px bg-line sm:grid-cols-3">
          {related.map((module) => (
            <Link
              key={module.slug}
              href={`/atlas/${module.slug}`}              className="group flex min-h-56 flex-col justify-between bg-black p-6 transition-colors duration-500 hover:bg-dark-gray sm:p-8"
            >
              <div className="flex items-start justify-between">
                <ViewTransition name={`module-${module.slug}`} share="morph" default="none">
                  <span className="font-display text-3xl font-medium text-white">{module.word}</span>
                </ViewTransition>
                <ArrowUpRight
                  size={18}
                  className="text-gray transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                />
              </div>
              <p className="max-w-xs text-sm text-gray">{module.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
