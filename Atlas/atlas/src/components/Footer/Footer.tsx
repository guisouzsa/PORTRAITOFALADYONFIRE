import Link from "next/link";
import { Symbol } from "@/components/Logo/Symbol";
import { modules } from "@/data/modules";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-black px-6 py-16 sm:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-12 sm:flex-row sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Symbol size={20} />
            <span className="font-display text-lg font-medium tracking-wide">ATLAS</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-gray">Your map to the digital world.</p>
        </div>

        <nav aria-label="Módulos" className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:grid-cols-1">
          {modules.map((module) => (
            <Link
              key={module.slug}
              href={`/atlas/${module.slug}`}
              className="text-sm text-gray transition-colors hover:text-white"
            >
              {module.name}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1400px] items-center justify-between border-t border-line pt-6 text-xs text-gray/60">
        <span>© {year} ATLAS</span>
        <span>Your map to the digital world.</span>
      </div>
    </footer>
  );
}
