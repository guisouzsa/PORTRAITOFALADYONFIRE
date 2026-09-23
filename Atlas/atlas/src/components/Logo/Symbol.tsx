type SymbolProps = {
  size?: number;
  className?: string;
};

/** The ATLAS mark: three connected points, read as a apex — points, paths, direction. */
export function Symbol({ size = 24, className = "" }: SymbolProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path d="M16 6 L6 26 M16 6 L26 26 M10.5 18 H21.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="6" r="2.4" fill="currentColor" />
      <circle cx="6" cy="26" r="2.4" fill="currentColor" />
      <circle cx="26" cy="26" r="2.4" fill="currentColor" />
    </svg>
  );
}
