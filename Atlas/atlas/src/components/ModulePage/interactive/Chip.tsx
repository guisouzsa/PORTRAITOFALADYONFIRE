import { ButtonHTMLAttributes } from "react";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean };

export function Chip({ active = false, className = "", ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-full border px-4 py-1.5 text-xs font-medium tracking-[0.08em] transition-colors duration-300 ${
        active ? "border-white bg-white text-black" : "border-line text-gray hover:border-white/50 hover:text-white"
      } ${className}`}
      {...props}
    />
  );
}
