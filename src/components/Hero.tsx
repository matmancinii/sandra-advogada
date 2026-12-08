import { profile, whatsappUrl } from "../data/site";
import { delay } from "../lib/style";
import { HeroArt } from "./Artwork";
import { ArrowRight } from "./Icons";
import { Eyebrow } from "./Eyebrow";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-vinho-900 text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,#340d1a_0%,#3d1020_50%,#4c1226_100%)]"
      />
      {/* Sem fotografia: a arte em linhas ocupa o lado direito e sangra para fora da tela */}
      <HeroArt className="pointer-events-none absolute -right-[42%] top-[56%] -z-10 w-[135vw] -translate-y-1/2 opacity-30 sm:-right-[20%] sm:w-[88vw] sm:opacity-60 lg:-right-[7%] lg:top-1/2 lg:w-[min(58vw,820px)] lg:opacity-100" />

      <div className="frame gutter flex flex-1 flex-col justify-center pb-14 pt-32 lg:pt-28">
        <Eyebrow className="rise" >Direito trabalhista empresarial</Eyebrow>

        <h1
          className="rise mt-7 text-[clamp(2.75rem,6.3vw,5.9rem)] font-normal leading-[0.98] tracking-[-0.03em]"
          style={delay(150)}
        >
          <span className="block">Estratégia</span>
          <span className="block">jurídica que</span>
          <span className="block">
            protege o{" "}
            <em className="font-serif text-[1.08em] font-normal italic tracking-normal text-ouro">futuro</em>
          </span>
          <span className="block">da sua empresa.</span>
        </h1>

        <p
          className="rise mt-9 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/80"
          style={delay(350)}
        >
          Consultoria e contencioso trabalhista para pessoas jurídicas em todo o Estado de São Paulo.
        </p>

        <div className="rise mt-10 flex flex-wrap items-center gap-x-9 gap-y-5" style={delay(500)}>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-6 bg-ouro px-6 py-4 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-vinho-950 transition-colors hover:bg-white"
          >
            Iniciar uma conversa
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#atuacao"
            className="border-b border-white/50 pb-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em] transition-colors hover:border-ouro hover:text-ouro"
          >
            Conheça a atuação
          </a>
        </div>
      </div>

      <div className="rise frame gutter pb-8" style={delay(700)}>
        <div className="flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ouro/50 text-[0.75rem] text-ouro"
            >
              {profile.yearsOfExperience}
            </span>
            <p className="max-w-[17rem] font-serif text-[1.0625rem] italic leading-snug text-white/65">
              Anos de experiência a serviço de decisões empresariais mais seguras.
            </p>
          </div>
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.2em] text-white/55">
            {profile.oab}
            <span aria-hidden="true" className="mx-3 inline-block h-px w-5 bg-white/30 align-middle" />
            {profile.region}
          </p>
        </div>
      </div>
    </section>
  );
}
