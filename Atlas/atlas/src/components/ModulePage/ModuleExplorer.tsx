import { Reveal } from "./Reveal";

type ModuleExplorerProps = {
  label: string;
  items: { title: string; text: string }[];
};

export function ModuleExplorer({ label, items }: ModuleExplorerProps) {
  return (
    <section id="explore" className="border-t border-line bg-black px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[1fr_2fr]">
        <p className="text-xs font-medium tracking-[0.3em] text-gray uppercase">{label}</p>

        <Reveal as="ol" className="flex flex-col">
          {items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-8 first:pt-0 sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline"
            >
              <span className="text-xs font-medium tracking-[0.2em] text-gray">0{i + 1}</span>
              <h3 className="font-display text-3xl font-medium text-white transition-transform duration-500 group-hover:translate-x-2 sm:text-4xl">
                {item.title}
              </h3>
              <p className="col-start-2 text-sm leading-relaxed text-gray sm:col-start-3">{item.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
