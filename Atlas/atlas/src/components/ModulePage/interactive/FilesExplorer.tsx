"use client";

import { useRef, useState } from "react";
import { FileText, Folder, FolderOpen, Image as ImageIcon, Package, Archive } from "lucide-react";
import { useFlip } from "./useFlip";

const folders = [
  { name: "Projects", icon: Package },
  { name: "Documents", icon: FileText },
  { name: "Images", icon: ImageIcon },
  { name: "Resources", icon: Folder },
  { name: "Archive", icon: Archive },
] as const;
type FolderName = (typeof folders)[number]["name"];

const files: { name: string; folder: FolderName }[] = [
  { name: "atlas-landing.fig", folder: "Projects" },
  { name: "brief.md", folder: "Documents" },
  { name: "hero-still.png", folder: "Images" },
  { name: "icons-kit.zip", folder: "Resources" },
  { name: "portfolio-2025", folder: "Archive" },
  { name: "case-study.md", folder: "Documents" },
  { name: "core-render.png", folder: "Images" },
  { name: "atlas-app.tsx", folder: "Projects" },
  { name: "type-specimen.pdf", folder: "Resources" },
  { name: "notes-v1.txt", folder: "Archive" },
  { name: "moodboard.jpg", folder: "Images" },
  { name: "roadmap.md", folder: "Documents" },
];

export function FilesExplorer() {
  const [open, setOpen] = useState<FolderName | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const capture = useFlip(gridRef, open);
  const visible = open ? files.filter((file) => file.folder === open) : files;

  const select = (name: FolderName | null) => {
    capture();
    setOpen(name);
  };

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <nav aria-label="Folders" className="flex gap-1 overflow-x-auto no-scrollbar md:flex-col">
        <FolderButton label="All files" active={open === null} onClick={() => select(null)} />
        {folders.map((folder) => (
          <FolderButton
            key={folder.name}
            label={folder.name}
            active={open === folder.name}
            onClick={() => select(folder.name)}
          />
        ))}
      </nav>

      <div>
        <p className="mb-5 text-xs tracking-[0.15em] text-gray uppercase">
          Atlas / Files{open ? ` / ${open}` : ""}
        </p>
        <div ref={gridRef} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((file) => {
            const Icon = folders.find((f) => f.name === file.folder)!.icon;
            return (
              <div
                key={file.name}
                data-flip-id={file.name}
                className="flex flex-col gap-6 rounded-xl border border-line bg-black p-4"
              >
                <Icon size={18} className="text-gray" aria-hidden="true" />
                <span className="truncate text-sm text-white">{file.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FolderButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  const Icon = active ? FolderOpen : Folder;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors duration-300 ${
        active ? "bg-white text-black" : "text-gray hover:text-white"
      }`}
    >
      <Icon size={16} aria-hidden="true" />
      {label}
    </button>
  );
}
