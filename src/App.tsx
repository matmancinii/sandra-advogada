import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Statement } from "./components/Statement";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Differentials } from "./components/Differentials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ouro focus:px-4 focus:py-2 focus:text-vinho-950"
      >
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Statement />
        <About />
        <Services />
        <Differentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
