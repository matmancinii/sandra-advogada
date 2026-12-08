import type { ReactNode } from "react";

/** Rótulo vertical no canto esquerdo das seções (apenas em telas largas). */
export function SideLabel({ children, tone = "ouro" }: { children: ReactNode; tone?: "ouro" | "bronze" | "claro" }) {
  const color = tone === "ouro" ? "text-ouro/80" : tone === "bronze" ? "text-bronze/80" : "text-white/55";
  return (
    <span
      aria-hidden="true"
      className={`vertical-label absolute left-[clamp(1.5rem,5vw,4.5rem)] top-0 hidden text-[0.625rem] font-medium uppercase tracking-[0.25em] lg:block ${color}`}
    >
      {children}
    </span>
  );
}
