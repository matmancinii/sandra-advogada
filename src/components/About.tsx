import { profile } from "../data/site";
import { PanelArt } from "./Artwork";
import { Eyebrow } from "./Eyebrow";
import { SideLabel } from "./SideLabel";

const facts = [
  { label: "Formação", value: "Graduada em Direito pela FIG" },
  { label: "Especialização", value: "Direito e Processo do Trabalho pela PUC/SP" },
  { label: "Registro", value: profile.oab },
];

export function About() {
  return (
    <section id="sobre" className="bg-papel py-24 lg:py-32">
      <div className="frame gutter relative">
        <SideLabel tone="bronze">Sobre</SideLabel>

        <div className="content-inset grid items-center gap-14 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-[clamp(3rem,7vw,7rem)]">
          {/* Painel tipográfico: a experiência de 25 anos como elemento central */}
          <div className="relative aspect-[5/4] w-full overflow-hidden bg-vinho-700 sm:aspect-[4/3] lg:aspect-[3/4]">
            <PanelArt className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-x-[8%] bottom-[8%] flex items-end gap-4 text-ouro">
              <span className="font-serif text-[clamp(5.5rem,13vw,8.5rem)] italic leading-[0.8]">
                {profile.yearsOfExperience}
              </span>
              <span className="pb-1 text-[0.625rem] font-medium uppercase leading-relaxed tracking-[0.18em] text-white">
                Anos de
                <br />
                atuação
                <br />
                profissional
              </span>
            </div>
          </div>

          <div className="max-w-[36rem]">
            <Eyebrow tone="bronze">Experiência que orienta decisões</Eyebrow>
            <h2 className="mt-7 text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.025em] text-tinta">
              <span className="block">Visão jurídica</span>
              <span className="block">integrada à</span>
              <em className="block font-serif text-[1.08em] font-normal italic tracking-normal text-bronze">
                realidade
                <br />
                empresarial.
              </em>
            </h2>

            <p className="mt-9 text-[1.0625rem] leading-relaxed text-tinta">
              Sandra Cardoso Allara possui sólida experiência no Direito Empresarial, atuando nas esferas
              contenciosa e consultiva.
            </p>
            <p className="mt-5 text-[0.9375rem] leading-[1.75] text-cinza-vinho">
              Acompanha todas as fases processuais e possui experiência na coordenação de departamentos jurídicos
              internos e externos. Desenvolve planejamentos estratégicos de médio e longo prazo voltados à redução
              de litígios e passivos trabalhistas, otimização de custos e segurança jurídica.
            </p>

            <dl className="mt-12 grid gap-6 border-t border-linha pt-6 sm:grid-cols-3">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-bronze">{fact.label}</dt>
                  <dd className="mt-2 text-[0.8125rem] leading-snug text-tinta">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
