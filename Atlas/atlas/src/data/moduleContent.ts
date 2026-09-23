import { ModuleKind } from "./modules";

export type ModuleContent = {
  /** Big statement under the module name on its page. */
  statement: string;
  /** Label for the explorer list, e.g. "Discover". */
  exploreLabel: string;
  explore: { title: string; text: string }[];
  interactiveTitle: string;
  interactiveText: string;
};

export const moduleContent: Record<ModuleKind, ModuleContent> = {
  ai: {
    statement: "Artificial intelligence is changing how we work, create and learn.",
    exploreLabel: "Discover",
    explore: [
      { title: "Models", text: "The engines underneath — what each one is good at, and when to reach for it." },
      { title: "Assistants", text: "Conversational tools that draft, explain and reason alongside you." },
      { title: "Generation", text: "Text, images, audio and code created from a single description." },
      { title: "Automation", text: "Repetitive work handed off, so attention goes where it matters." },
      { title: "Research", text: "Reading, summarizing and connecting sources faster than ever." },
    ],
    interactiveTitle: "Ask something.",
    interactiveText: "Pick a prompt and watch the answer take shape.",
  },
  apps: {
    statement: "Every tool you rely on, arranged by what it helps you do.",
    exploreLabel: "Categories",
    explore: [
      { title: "Create", text: "Design, writing and editing tools — where new things start." },
      { title: "Communicate", text: "Messages, calls and email, gathered into one channel of attention." },
      { title: "Build", text: "Editors, terminals and platforms for making software." },
      { title: "Organize", text: "Calendars, notes and planners that keep the rest in order." },
      { title: "Learn", text: "Platforms and references that keep you getting better." },
    ],
    interactiveTitle: "Sort the noise.",
    interactiveText: "Filter by category and watch the tools rearrange themselves.",
  },
  information: {
    statement: "More is published every day than anyone could read. Keep what matters.",
    exploreLabel: "Layers",
    explore: [
      { title: "Sources", text: "Where information comes from, and how much each one deserves your trust." },
      { title: "Filters", text: "Rules that separate signal from noise before it reaches you." },
      { title: "Highlights", text: "The single sentence worth remembering from a long read." },
      { title: "Archive", text: "Everything saved, searchable, and out of the way until needed." },
      { title: "Context", text: "How one piece of information connects to what you already know." },
    ],
    interactiveTitle: "Signal, not noise.",
    interactiveText: "Turn the filter on and see what's left.",
  },
  files: {
    statement: "Documents, images and resources — exactly where you left them.",
    exploreLabel: "Structure",
    explore: [
      { title: "Projects", text: "Every file that belongs to something you're building, together." },
      { title: "Documents", text: "Writing, notes and references, versioned and findable." },
      { title: "Images", text: "Visual assets, organized by what they're for, not when they were saved." },
      { title: "Resources", text: "Templates, kits and downloads you'll reuse again and again." },
      { title: "Archive", text: "Finished work, kept safe and out of the way." },
    ],
    interactiveTitle: "ATLAS / FILES",
    interactiveText: "Choose a folder. Everything else steps aside.",
  },
  tasks: {
    statement: "A list built to get shorter. Today's work, separated from what can wait.",
    exploreLabel: "Method",
    explore: [
      { title: "Capture", text: "Write it down the moment it appears, so your head stays clear." },
      { title: "Today", text: "A short list of what actually gets done now." },
      { title: "Upcoming", text: "Everything else, visible but not in the way." },
      { title: "Focus", text: "One task at a time, with nothing competing for attention." },
      { title: "Done", text: "A record of progress — proof the list is getting shorter." },
    ],
    interactiveTitle: "Today.",
    interactiveText: "Check things off. That's the whole point.",
  },
  courses: {
    statement: "Learning turned into a path you can see the end of.",
    exploreLabel: "The path",
    explore: [
      { title: "Foundations", text: "The fundamentals everything else is built on." },
      { title: "Practice", text: "Exercises that turn knowing into doing." },
      { title: "Projects", text: "Real work that proves what you've learned." },
      { title: "Review", text: "Coming back to what matters until it sticks." },
      { title: "Mastery", text: "The point where you start teaching it to someone else." },
    ],
    interactiveTitle: "Follow the trail.",
    interactiveText: "Complete a module to move forward on the path.",
  },
  ideas: {
    statement: "Loose thoughts that connect on their own and become something worth building.",
    exploreLabel: "How ideas grow",
    explore: [
      { title: "Notes", text: "Small, quick, unpolished — the raw material of every idea." },
      { title: "Links", text: "Connections between notes, where the interesting parts happen." },
      { title: "Themes", text: "Clusters that emerge when enough notes point the same way." },
      { title: "Drafts", text: "A theme that's ready to become something more." },
      { title: "Projects", text: "The idea, finally built." },
    ],
    interactiveTitle: "From scattered to structured.",
    interactiveText: "Group the notes and watch themes appear.",
  },
  projects: {
    statement: "The place where AI, files, tasks and ideas stop being separate things.",
    exploreLabel: "Anatomy",
    explore: [
      { title: "Goal", text: "One clear sentence describing what done looks like." },
      { title: "Resources", text: "The files, tools and references the work depends on." },
      { title: "Tasks", text: "The steps between here and the goal." },
      { title: "Ideas", text: "Everything that shaped it, kept alongside the work." },
      { title: "Launch", text: "The moment it leaves your hands and meets the world." },
    ],
    interactiveTitle: "Build it.",
    interactiveText: "Every part of ATLAS, assembled into one project.",
  },
};
