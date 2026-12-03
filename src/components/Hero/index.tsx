import { useDigitando } from "../../hooks/useDigitando";
import minhaFoto from "../../assets/images/minha-foto.jpeg";
import { IconPin } from "./icons";

const frases = [
  "Desenvolvedor web",
  "Criador de sites e sistemas",
  "Atendentes virtuais com IA",
  "Automações para o seu negócio",
];

export function Hero() {
  const textoDigitado = useDigitando(frases);

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden flex flex-col sm:flex-row items-center gap-6 sm:gap-24 pt-28 pb-12 sm:py-0 min-h-screen px-6 sm:px-12 bg-surface text-center sm:text-left"
    >
      <div aria-hidden="true" className="manchas pointer-events-none absolute inset-0 -z-10">
        <div className="mancha-a absolute -top-16 -left-16 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="mancha-b absolute -bottom-20 -right-10 w-72 h-72 sm:w-[30rem] sm:h-[30rem] rounded-full bg-accent/25 blur-3xl" />
        <div className="mancha-c absolute top-1/3 right-1/3 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-primary/20 blur-3xl" />
      </div>

      <div className="relative w-40 h-40 sm:w-64 sm:h-64 shrink-0">
        <div aria-hidden="true" className="anel-luz absolute -inset-1 rounded-full" />
        <div className="relative w-full h-full rounded-full overflow-hidden">
          <img
            src={minhaFoto}
            alt="Foto de Maicon Casagranda"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col items-center sm:items-start gap-3 sm:gap-6">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs sm:text-sm font-body text-text-secondary">
          <IconPin />
          Bento Gonçalves, RS
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-heading">
          Maicon Casagranda
        </h1>
        <p className="font-body text-lg sm:text-xl text-text-secondary">
          {textoDigitado}
          <span className="animate-pulse">|</span>
        </p>

        <p className="font-body max-w-md mx-auto sm:mx-0 text-sm sm:text-base text-text-tertiary">
          Crio sites, sistemas e atendentes virtuais com IA para pequenos negócios.
        </p>

        <div className="pt-2 sm:pt-4 mx-auto flex w-full max-w-xs flex-col gap-3 font-body sm:mx-0 sm:w-auto sm:max-w-none sm:flex-row">
          <a
            href="#servicos"
            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-transparent bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Ver soluções
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-y-0.5 motion-reduce:transition-none"
            >
              ↓
            </span>
          </a>
          <a
            href="#contato"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-surface/60 px-6 py-3 text-sm font-semibold text-heading backdrop-blur transition hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Fale comigo
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
