interface IconProps {
  className?: string;
}

export function ArrowUpRight({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.1" className={className} aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}

export function ArrowRight({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.1" className={className} aria-hidden="true">
      <path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" />
    </svg>
  );
}

export function ArrowUp({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.1" className={className} aria-hidden="true">
      <path d="M6 10.5v-9M2.5 5 6 1.5 9.5 5" />
    </svg>
  );
}
