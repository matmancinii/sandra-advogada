import { useEffect, useState } from "react";
import { navItems, profile, sectionIds, whatsappUrl, mailtoUrl } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrolled } from "../hooks/useScrolled";
import { ArrowUpRight } from "./Icons";
import { Monogram } from "./Monogram";

export function Header() {
  const active = useActiveSection(sectionIds);
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);

  // Trava a rolagem, fecha com ESC e ao voltar para tela larga
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 text-white transition-colors duration-300 ${
          solid ? "bg-vinho-950/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="frame gutter flex h-[4.5rem] items-center justify-between gap-6">
          <a href="#inicio" onClick={() => setOpen(false)} className="flex items-center gap-3.5" aria-label={`${profile.name} — início`}>
            <Monogram />
            <span className="flex flex-col gap-1">
              <span className="font-serif text-[1.125rem] italic leading-none">{profile.name}</span>
              <span className="hidden text-[0.5625rem] font-medium uppercase tracking-[0.18em] text-white/60 sm:block">
                {profile.role}
              </span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-10 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`relative py-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] transition-colors hover:text-white ${
                  active === item.id ? "text-white" : "text-white/65"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-ouro transition-transform duration-300 origin-left ${
                    active === item.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-3 border border-white/30 px-5 py-3 text-[0.6875rem] font-medium uppercase tracking-[0.14em] transition-colors hover:border-ouro hover:bg-ouro hover:text-vinho-950 lg:inline-flex"
            >
              Falar com Sandra
              <ArrowUpRight />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="flex h-11 items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.16em] lg:hidden"
            >
              {open ? "Fechar" : "Menu"}
              <span aria-hidden="true" className="relative block h-2.5 w-6">
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px bg-current transition-all duration-300 ${open ? "top-1 w-full -rotate-45" : "top-2.5 w-4"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="menu-mobile"
          className="fade-in fixed inset-0 z-40 flex flex-col overflow-y-auto bg-vinho-950 px-6 pb-10 pt-28 text-white lg:hidden"
        >
          <nav aria-label="Menu móvel">
            <ul className="border-t border-white/10">
              {navItems.map((item, i) => (
                <li key={item.id} className="border-b border-white/10">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 font-serif text-[2.5rem] italic leading-none"
                  >
                    {item.label}
                    <span className="font-sans text-[0.625rem] not-italic tracking-[0.2em] text-ouro">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-12">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-ouro px-5 py-4 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-vinho-950"
            >
              Falar pelo WhatsApp
              <ArrowUpRight />
            </a>
            <a
              href={mailtoUrl()}
              className="mt-3 flex items-center justify-between border border-white/25 px-5 py-4 text-[0.75rem] font-medium uppercase tracking-[0.14em]"
            >
              Enviar e-mail
              <ArrowUpRight />
            </a>
            <p className="mt-8 text-[0.6875rem] uppercase tracking-[0.18em] text-white/45">
              {profile.oab} · {profile.region}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
