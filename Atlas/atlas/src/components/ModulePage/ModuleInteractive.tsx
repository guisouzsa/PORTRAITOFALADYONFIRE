import { ReactElement } from "react";
import { ModuleKind } from "@/data/modules";
import { AiChat } from "./interactive/AiChat";
import { AppsSorter } from "./interactive/AppsSorter";
import { InformationFilter } from "./interactive/InformationFilter";
import { FilesExplorer } from "./interactive/FilesExplorer";
import { TasksList } from "./interactive/TasksList";
import { CoursesTrail } from "./interactive/CoursesTrail";
import { IdeasBoard } from "./interactive/IdeasBoard";
import { ProjectsAssembly } from "./interactive/ProjectsAssembly";

const experiences: Record<ModuleKind, () => ReactElement> = {
  ai: AiChat,
  apps: AppsSorter,
  information: InformationFilter,
  files: FilesExplorer,
  tasks: TasksList,
  courses: CoursesTrail,
  ideas: IdeasBoard,
  projects: ProjectsAssembly,
};

type ModuleInteractiveProps = {
  kind: ModuleKind;
  title: string;
  text: string;
};

export function ModuleInteractive({ kind, title, text }: ModuleInteractiveProps) {
  const Experience = experiences[kind];

  return (
    <section className="border-t border-line bg-black px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-xs font-medium tracking-[0.3em] text-gray uppercase">Interactive</p>
        <h2 className="mt-6 font-display text-4xl font-medium text-white sm:text-6xl">{title}</h2>
        <p className="mt-4 max-w-md text-sm text-gray">{text}</p>

        <div className="mt-14 rounded-2xl border border-line bg-dark-gray/60 p-5 sm:p-10">
          <Experience />
        </div>
      </div>
    </section>
  );
}
