import { Eyebrow } from "./Eyebrow";

export function Statement() {
  return (
    <section aria-label="Posicionamento" className="bg-creme px-0 py-20 text-center lg:py-28">
      <div className="frame gutter flex flex-col items-center">
        <Eyebrow tone="bronze" withLine={false}>
          Prevenção, estratégia e segurança jurídica
        </Eyebrow>
        <p className="mt-7 max-w-[58rem] font-serif text-[clamp(2rem,4.2vw,3.6rem)] italic leading-[1.1] text-tinta">
          Uma atuação alinhada aos objetivos da empresa e preparada para antecipar riscos.
        </p>
      </div>
    </section>
  );
}
