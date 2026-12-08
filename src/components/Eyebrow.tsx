import type { ReactNode } from "react";

interface EyebrowProps {
  children: ReactNode;
  tone?: "ouro" | "bronze";
  withLine?: boolean;
  className?: string;
}

/** Chamada curta acima dos títulos. A linha só aparece nas seções alinhadas à esquerda. */
export function Eyebrow({ children, tone = "ouro", withLine = true, className = "" }: EyebrowProps) {
  const color = tone === "ouro" ? "text-ouro" : "text-bronze";
  return (
    <p className={`flex items-center gap-4 text-[0.6875rem] font-medium uppercase tracking-[0.2em] ${color} ${className}`}>
      {withLine && <span aria-hidden="true" className="h-px w-8 shrink-0 bg-current opacity-70" />}
      <span>{children}</span>
    </p>
  );
}
