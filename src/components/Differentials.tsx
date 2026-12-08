import { differentials } from "../data/site";
import { Eyebrow } from "./Eyebrow";
import { SideLabel } from "./SideLabel";

export function Differentials() {
  return (
    <section id="diferenciais" className="bg-creme py-24 lg:py-32">
      <div className="frame gutter relative">
        <SideLabel tone="bronze">Diferenciais</SideLabel>

        <div className="content-inset">
          <Eyebrow tone="bronze">Jurídico conectado ao negócio</Eyebrow>
          <h2 className="mt-7 text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.04] tracking-[-0.025em] text-tinta">
            <span className="block">Prevenção para decidir.</span>
            <span className="block">
              Estratégia para{" "}
              <em className="font-serif text-[1.08em] font-normal italic tracking-normal text-bronze">avançar.</em>
            </span>
          </h2>

          <ol className="mt-16 grid border border-linha md:grid-cols-3 lg:mt-24">
            {differentials.map((item, index) => (
              <li
                key={item.title}
                className="flex min-h-[17rem] flex-col border-t border-linha p-8 first:border-t-0 md:min-h-[19rem] md:border-l md:border-t-0 md:first:border-l-0 lg:p-10"
              >
                <span className="flex h-7 w-7 items-center justify-center border border-linha text-[0.625rem] text-bronze">
                  0{index + 1}
                </span>
                <h3 className="mt-10 font-serif text-[1.65rem] italic leading-[1.15] text-tinta">{item.title}</h3>
                <p className="mt-4 max-w-[20rem] text-[0.875rem] leading-[1.7] text-cinza-vinho">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
