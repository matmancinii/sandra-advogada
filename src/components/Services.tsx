import { services, whatsappUrl } from "../data/site";
import { ArrowUpRight } from "./Icons";
import { Eyebrow } from "./Eyebrow";
import { SideLabel } from "./SideLabel";

export function Services() {
  return (
    <section id="atuacao" className="bg-diagonais bg-vinho-700 py-24 text-white lg:py-32">
      <div className="frame gutter relative">
        <SideLabel>Áreas de atuação</SideLabel>

        <div className="content-inset">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-16">
            <div>
              <Eyebrow>Suporte jurídico para empresas</Eyebrow>
              <h2 className="mt-7 text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.025em]">
                <span className="block">Atuação trabalhista</span>
                <em className="block font-serif text-[1.08em] font-normal italic tracking-normal text-ouro">
                  consultiva e contenciosa.
                </em>
              </h2>
            </div>
            <p className="max-w-[24rem] text-[0.9375rem] leading-[1.7] text-white/70">
              Estratégias de médio e longo prazo para prevenir litígios, reduzir passivos e dar segurança às
              decisões empresariais.
            </p>
          </div>

          <ul className="mt-16 border-b border-white/15 lg:mt-20">
            {services.map((service, index) => (
              <li key={service.title} className="border-t border-white/15">
                <a
                  href={whatsappUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${service.title}: conversar pelo WhatsApp`}
                  className="group grid grid-cols-[2rem_minmax(0,1fr)_2.75rem] items-center gap-x-4 gap-y-3 py-8 transition-colors hover:bg-white/[0.03] lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.15fr)_2.75rem] lg:gap-x-8 lg:py-10"
                >
                  <span className="col-start-1 row-start-1 text-[0.6875rem] tracking-[0.12em] text-ouro">
                    0{index + 1}
                  </span>
                  <h3 className="col-start-2 row-start-1 text-[clamp(1.4rem,2.2vw,1.75rem)] font-normal leading-tight tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-1">
                    {service.title}
                  </h3>
                  <p className="col-span-2 col-start-2 row-start-2 max-w-[30rem] text-[0.875rem] leading-[1.65] text-white/65 lg:col-span-1 lg:col-start-3 lg:row-start-1">
                    {service.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="col-start-3 row-start-1 flex h-11 w-11 items-center justify-center justify-self-end rounded-full border border-white/25 transition-colors duration-300 group-hover:border-ouro group-hover:bg-ouro group-hover:text-vinho-950 lg:col-start-4"
                  >
                    <ArrowUpRight />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
