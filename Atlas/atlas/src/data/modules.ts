export type ModuleKind =
  | "ai"
  | "apps"
  | "information"
  | "files"
  | "tasks"
  | "courses"
  | "ideas"
  | "projects";

export type AtlasModule = {
  slug: string;
  kind: ModuleKind;
  word: string;
  name: string;
  tagline: string;
  description: string;
};

export const modules: AtlasModule[] = [
  {
    slug: "ai",
    kind: "ai",
    word: "AI",
    name: "Artificial Intelligence",
    tagline: "Models, assistants, generation.",
    description: "Every model and assistant you use, organized around what you're actually trying to do.",
  },
  {
    slug: "apps",
    kind: "apps",
    word: "APPS",
    name: "Apps",
    tagline: "Every tool, one place.",
    description: "The tools you use every day, organized instead of scattered across a hundred tabs.",
  },
  {
    slug: "information",
    kind: "information",
    word: "INFORMATION",
    name: "Information",
    tagline: "Signal, not noise.",
    description: "What you read and save, filtered down to what's actually worth keeping.",
  },
  {
    slug: "files",
    kind: "files",
    word: "FILES",
    name: "Files",
    tagline: "Everything, in its place.",
    description: "Documents, images and resources — exactly where you left them, every time.",
  },
  {
    slug: "tasks",
    kind: "tasks",
    word: "TASKS",
    name: "Tasks",
    tagline: "What's today, what's next.",
    description: "A list built to get shorter — today's work, separated from what can wait.",
  },
  {
    slug: "courses",
    kind: "courses",
    word: "COURSES",
    name: "Courses",
    tagline: "Learning, as a path.",
    description: "Learning turned into a path you can see the end of, not a pile of open tabs.",
  },
  {
    slug: "ideas",
    kind: "ideas",
    word: "IDEAS",
    name: "Ideas",
    tagline: "Notes that find each other.",
    description: "Loose thoughts that connect on their own and become something worth building.",
  },
  {
    slug: "projects",
    kind: "projects",
    word: "PROJECTS",
    name: "Projects",
    tagline: "Where it all comes together.",
    description: "The place where AI, files, tasks and ideas stop being separate things.",
  },
];
