"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Symbol } from "@/components/Logo/Symbol";
import { modules } from "@/data/modules";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          scrolled ? "border-line bg-black/85 backdrop-blur-sm" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 sm:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <Symbol size={20} />
            <span className="font-display text-lg font-medium tracking-wide">ATLAS</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-gray sm:flex">
            <Link href="/#modules" className="transition-colors hover:text-white">
              Explore
            </Link>
            <Link href="/#core" className="transition-colors hover:text-white">
              About
            </Link>
          </nav>

          <Link
            href="/#modules"
            className="hidden items-center gap-1.5 rounded-full border border-line px-5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors duration-300 hover:border-white sm:inline-flex"
          >
            Explore Atlas
            <ArrowUpRight size={14} />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className="p-1 sm:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-black transition-opacity duration-300 sm:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!menuOpen}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="font-display text-lg font-medium tracking-wide">ATLAS</span>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu" className="p-1">
            <X size={22} />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-3 px-8">
          {modules.map((module) => (
            <Link
              key={module.slug}
              href={`/atlas/${module.slug}`}
              onClick={() => setMenuOpen(false)}
              className="font-display text-4xl font-medium text-white/90 transition-colors hover:text-white"
            >
              {module.name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
