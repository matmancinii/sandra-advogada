import { mailtoUrl, profile, whatsappUrl } from "../data/site";
import { ArrowUpRight } from "./Icons";
import { Eyebrow } from "./Eyebrow";

interface ChannelProps {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  ariaLabel: string;
}

function Channel({ label, value, href, external, ariaLabel }: ChannelProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-4 border-b border-linha py-5 transition-colors hover:text-bronze"
    >
      <span>
        <span className="block text-[0.625rem] font-medium uppercase tracking-[0.18em] text-bronze">{label}</span>
        <span className="mt-2 block break-all text-[1.125rem] leading-tight sm:text-[1.25rem]">{value}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-bronze transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-vinho-900 py-24 text-white lg:py-32">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[3%] select-none font-serif text-[clamp(16rem,34vw,30rem)] italic leading-none text-white/[0.035]"
      >
        SA
      </span>

      <div className="frame gutter relative grid items-center gap-14 lg:grid-cols-2 lg:gap-[clamp(3rem,8vw,9rem)]">
        <div>
          <Eyebrow>Contato direto</Eyebrow>
          <h2 className="mt-7 text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.025em]">
            <span className="block">Segurança jurídica</span>
            <span className="block">começa com uma</span>
            <em className="block font-serif text-[1.08em] font-normal italic tracking-normal text-ouro">
              conversa estratégica.
            </em>
          </h2>
          <p className="mt-9 max-w-[24rem] text-[0.9375rem] leading-[1.7] text-white/70">
            Entre em contato para apresentar as necessidades trabalhistas da sua empresa.
          </p>
        </div>

        <div className="bg-papel p-7 text-tinta sm:p-9 lg:justify-self-end lg:w-full lg:max-w-[28rem]">
          <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-linha pb-5 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-bronze">
            <span>Atendimento a pessoas jurídicas</span>
            <span>{profile.region}</span>
          </p>
          <Channel
            label="WhatsApp"
            value={profile.phoneDisplay}
            href={whatsappUrl()}
            external
            ariaLabel={`Conversar pelo WhatsApp: ${profile.phoneDisplay}`}
          />
          <Channel
            label="E-mail"
            value={profile.email}
            href={mailtoUrl()}
            ariaLabel={`Enviar e-mail para ${profile.email}`}
          />
          <p className="mt-6 text-[0.75rem] leading-relaxed text-cinza-vinho">
            Os canais acima direcionam você diretamente para o atendimento profissional.
          </p>
        </div>
      </div>
    </section>
  );
}
