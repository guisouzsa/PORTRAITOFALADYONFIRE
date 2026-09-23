import Link from "next/link";
import { Symbol } from "@/components/Logo/Symbol";

export function BackToAtlas() {
  return (
    <section className="flex flex-col items-center border-t border-line bg-black px-6 py-32 text-center">
      <Symbol size={36} />
      <h2 className="mt-8 text-balance font-display text-4xl font-medium text-white sm:text-6xl">
        Everything connected.
      </h2>
      <p className="mt-4 text-sm text-gray">Eight dimensions. One system.</p>
      <Link
        href="/#modules"        className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-medium tracking-[0.1em] text-black uppercase transition-colors duration-300 hover:bg-off-white"
      >
        Back to Atlas
      </Link>
    </section>
  );
}
