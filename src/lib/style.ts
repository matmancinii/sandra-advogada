import type { CSSProperties } from "react";

/** Define o atraso (em ms) das animações de abertura via variável CSS --d. */
export function delay(ms: number): CSSProperties {
  return { "--d": ms } as CSSProperties;
}
