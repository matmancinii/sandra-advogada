/** Monograma "SA" usado no cabeçalho e no rodapé. */
export function Monogram({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center border border-ouro/45 font-serif text-[1.05rem] italic leading-none text-ouro ${className}`}
    >
      <span className="absolute inset-[3px] border border-ouro/15" />
      SA
    </span>
  );
}
