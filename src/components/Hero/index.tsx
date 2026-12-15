import type { CSSProperties, PointerEvent } from "react";
import { useDigitando } from "../../hooks/useDigitando";
import minhaFoto from "../../assets/images/minha-foto.jpeg";
import { IconPin, IconWhatsapp } from "./icons";
import { classeBotaoPrimario, classeBotaoSecundario, linkWhatsapp } from "../ui/botao";

const whatsappHero = linkWhatsapp("Olá Maicon! Vi seu portfólio e gostaria de conversar.");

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

// A luz da grade do fundo segue o mouse (--hx e --hy, ver .grade-hero-luz em globals.css)
function moverLuz(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const hero = e.currentTarget;
  const caixa = hero.getBoundingClientRect();
  hero.style.setProperty("--hx", `${e.clientX - caixa.left}px`);
  hero.style.setProperty("--hy", `${e.clientY - caixa.top}px`);
}

const frases = [
  "Desenvolvedor web",
  "Criador de sites e sistemas",
  "Atendentes virtuais com IA",
  "Automações para o seu negócio",
];

export function Hero() {
  const textoDigitado = useDigitando(frases);

  return (
    <section id="inicio" onPointerMove={moverLuz} className="group/hero relative isolate flex min-h-svh items-center overflow-hidden bg-surface pt-28 pb-16 md:pt-24 md:pb-12">
      {/* Manchas de cor paradas e suaves: só dão um toque de cor ao fundo */}
      <div aria-hidden="true" className="manchas pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-16 -left-16 size-72 sm:size-112 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 size-72 sm:size-120 rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute top-1/3 right-1/3 size-56 sm:size-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      {/* Grade fina de fundo, sumindo nas bordas. No desktop as linhas perto do mouse acendem em azul,
          como na grade de Tecnologias; no celular ela fica parada, só como textura. */}
      <div aria-hidden="true" className="grade-hero pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="grade-hero-luz pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover/hero:opacity-100 motion-reduce:transition-none" />

      {/* Mesma largura do menu e das outras seções: texto à esquerda e foto à direita; no celular, tudo centralizado com a foto em cima */}
      <div className="box-content mx-auto grid w-full max-w-6xl items-center gap-6 text-center md:text-left px-4 sm:px-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-14">
        {/* Anel da foto: padding com fundo azul por dentro da borda, para não passar da linha do conteúdo */}
        <img
          src={minhaFoto}
          alt="Foto de Maicon Casagranda"
          width={1024}
          height={1024}
          fetchPriority="high"
          decoding="async"
          style={atraso(1)}
          className="entrada size-40 sm:size-48 justify-self-center md:order-last md:size-auto md:w-full md:max-w-100 md:justify-self-end aspect-square rounded-full border border-border bg-primary/8 p-1.5 md:p-2.5 object-cover"
        />

        {/* Itens entram em sequência, 70ms um depois do outro */}
        <div className="flex flex-col items-center md:items-start">
          <p
            style={atraso(1)}
            className="entrada inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 font-body text-xs sm:text-sm text-text-secondary md:rounded-none md:border-0 md:p-0 md:text-text-tertiary"
          >
            <IconPin />
            Bento Gonçalves, RS
          </p>
          <h1
            style={atraso(2)}
            className="entrada mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-heading"
          >
            Maicon Casagranda
          </h1>
          <p style={atraso(3)} className="entrada mt-3 font-body text-lg sm:text-xl text-text-secondary">
            {/* Leitor de tela lê a lista inteira uma vez, em vez das letras mudando */}
            <span className="sr-only">{frases.join(", ")}</span>
            <span aria-hidden="true">
              {textoDigitado}
              <span className="animate-pulse motion-reduce:animate-none">|</span>
            </span>
          </p>

          <p
            style={atraso(4)}
            className="entrada mt-5 max-w-md md:max-w-lg font-body text-base sm:text-lg text-text-secondary text-pretty"
          >
            Crio sites, sistemas e atendentes virtuais com IA para pequenos negócios.
          </p>

          <div
            style={atraso(5)}
            className="entrada mt-8 flex w-full max-w-xs flex-col gap-3 font-body sm:w-auto sm:max-w-none sm:flex-row"
          >
            <a href="#servicos" className={classeBotaoPrimario}>
              Ver serviços
              <IconSeta />
            </a>
            <a
              href={whatsappHero}
              target="_blank"
              rel="noopener noreferrer"
              className={classeBotaoSecundario}
            >
              <IconWhatsapp />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
