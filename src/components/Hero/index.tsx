import type { CSSProperties } from "react";
import { useDigitando } from "../../hooks/useDigitando";
import minhaFoto from "../../assets/images/minha-foto.jpeg";
import { IconPin, IconWhatsapp } from "./icons";

const linkWhatsapp = `https://wa.me/5554996229897?text=${encodeURIComponent(
  "Olá Maicon! Vi seu portfólio e gostaria de conversar."
)}`;

// Base comum aos dois botões: mesma altura, raio de 4px, hover que escurece e clique que afunda 1px
const classeBotaoBase =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-btn border px-6 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:active:translate-y-0";

const IconSeta = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transition-none"
  >
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

// Atraso da entrada de cada item do hero, em sequência de 70ms
const atraso = (ordem: number) => ({ "--atraso": `${ordem * 70}ms` }) as CSSProperties;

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
      className="relative isolate overflow-hidden flex flex-col sm:flex-row items-center gap-6 sm:gap-24 pt-28 pb-12 sm:py-0 min-h-svh px-6 sm:px-12 bg-surface text-center sm:text-left"
    >
      {/* Manchas de cor paradas e suaves: só dão um toque de cor ao fundo */}
      <div aria-hidden="true" className="manchas pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-16 -left-16 size-72 sm:size-112 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 size-72 sm:size-120 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute top-1/3 right-1/3 size-56 sm:size-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <img
        src={minhaFoto}
        alt="Foto de Maicon Casagranda"
        width={1024}
        height={1024}
        fetchPriority="high"
        decoding="async"
        className="entrada size-40 sm:size-64 shrink-0 rounded-full border border-border object-cover"
      />

      {/* Itens entram em sequência, 70ms um depois do outro */}
      <div className="flex flex-col items-center sm:items-start gap-3 sm:gap-6">
        <span style={atraso(1)} className="entrada inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs sm:text-sm font-body text-text-secondary">
          <IconPin />
          Bento Gonçalves, RS
        </span>
        <h1 style={atraso(2)} className="entrada font-display text-3xl sm:text-5xl font-semibold text-heading">
          Maicon Casagranda
        </h1>
        <p style={atraso(3)} className="entrada font-body text-lg sm:text-xl text-text-secondary">
          {/* Leitor de tela lê a lista inteira uma vez, em vez das letras mudando */}
          <span className="sr-only">{frases.join(", ")}</span>
          <span aria-hidden="true">
            {textoDigitado}
            <span className="animate-pulse motion-reduce:animate-none">|</span>
          </span>
        </p>

        <p style={atraso(4)} className="entrada font-body max-w-md mx-auto sm:mx-0 text-sm sm:text-base text-text-tertiary">
          Crio sites, sistemas e atendentes virtuais com IA para pequenos negócios.
        </p>

        <div style={atraso(5)} className="entrada pt-2 sm:pt-4 mx-auto flex w-full max-w-xs flex-col gap-3 font-body sm:mx-0 sm:w-auto sm:max-w-none sm:flex-row">
          <a href="#servicos" className={`${classeBotaoBase} border-transparent bg-button text-white hover:bg-button-hover`}>
            Ver serviços
            <IconSeta />
          </a>
          <a
            href={linkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`${classeBotaoBase} border-border-alt text-heading hover:border-text-tertiary hover:bg-surface-alt`}
          >
            <IconWhatsapp />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
