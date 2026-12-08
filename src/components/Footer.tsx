import { profile } from "../data/site";
import { ArrowUp } from "./Icons";
import { Monogram } from "./Monogram";

export function Footer() {
  return (
    <footer className="bg-vinho-950 text-white">
      <div className="frame gutter">
        <div className="grid gap-8 border-t border-white/10 py-12 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-14">
          <div className="flex items-center gap-3.5">
            <Monogram />
            <span className="flex flex-col gap-1">
              <span className="font-serif text-[1.125rem] italic leading-none">{profile.name}</span>
              <span className="text-[0.5625rem] font-medium uppercase tracking-[0.18em] text-white/60">
                Direito trabalhista empresarial
              </span>
            </span>
          </div>
          <p className="max-w-[30rem] text-[0.8125rem] leading-relaxed text-white/60 md:justify-self-end md:text-right">
            Consultoria e contencioso trabalhista para pessoas jurídicas no Estado de São Paulo.
          </p>
          <a
            href="#inicio"
            className="flex items-center gap-3 text-[0.625rem] font-medium uppercase tracking-[0.16em] transition-colors hover:text-ouro"
          >
            Voltar ao topo
            <ArrowUp />
          </a>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-7 text-[0.5625rem] font-medium uppercase tracking-[0.16em] text-white/45 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.oab}</span>
          <span>Todos os direitos reservados</span>
        </div>
      </div>
    </footer>
  );
}
