import type { PointerEvent, ReactNode } from "react";
import imagemSite from "../../assets/images/landing-colono-burger.webp";
import imagemAtendente from "../../assets/images/atendente-conversa-painel.webp";
import { IconWhatsapp } from "../Hero/icons";
import { classeBotaoPrimario, linkWhatsapp } from "../ui/botao";
import { DiagramaAutomacao } from "./DiagramaAutomacao";

type Servico = {
  titulo: string;
  descricao: string;
  visual: ReactNode;
  // Com link, o card inteiro vira clicável e mostra "Ver exemplo"
  link?: string;
};

const IconeLinkExterno = () => (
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
    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const servicos: Servico[] = [
  {
    titulo: "Sites e landing pages",
    descricao:
      "Página rápida, bonita no celular e pronta para o cliente te encontrar e chamar no WhatsApp.",
    link: "https://colono-burger.vercel.app/",
    visual: (
      <img
        src={imagemSite}
        alt="Landing page da hamburgueria Colono Burger"
        width={800}
        height={400}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    ),
  },
  {
    titulo: "Atendente virtual com IA",
    descricao:
      "Responde dúvidas, passa preços e coleta pedidos no WhatsApp, até quando você não pode atender.",
    link: "https://atendente-digital.onrender.com/simulador",
    visual: (
      <img
        src={imagemAtendente}
        alt="Conversa do atendente virtual no WhatsApp"
        width={800}
        height={400}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    ),
  },
  // TODO: provisório. Trocar o diagrama por um projeto real de agenda/automação
  // (uma imagem em `visual` e o `link` do projeto, como nos cards acima) quando ele existir.
  {
    titulo: "Agenda e automações",
    descricao:
      "Avisos de pedido, lembretes e relatórios automáticos para você perder menos tempo com tarefas repetidas.",
    visual: (
      <div className="h-full w-full p-3">
        <DiagramaAutomacao />
      </div>
    ),
  },
];

// Card com link: sobe 2px e destaca a borda no hover; o contorno de foco aparece no card inteiro
const classeCardComLink =
  "hover:-translate-y-0.5 hover:border-text-tertiary has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary motion-reduce:hover:translate-y-0";

// Passa a posição do mouse para o CSS da luz (.spotlight), sem re-renderizar o React
function seguirMouse(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const card = e.currentTarget;
  const caixa = card.getBoundingClientRect();
  card.style.setProperty("--x", `${e.clientX - caixa.left}px`);
  card.style.setProperty("--y", `${e.clientY - caixa.top}px`);
}

const whatsappServicos = linkWhatsapp("Olá Maicon! Vi seu portfólio e quero melhorar o meu negócio.");

export default function Servicos() {
  return (
    <section id="servicos" className="scroll-mt-20 sm:scroll-mt-24 box-content mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">
        Serviços para pequenos negócios
      </h2>
      <p className="font-body text-base sm:text-lg text-text-secondary mt-3 max-w-2xl text-pretty">
        Faço soluções sob medida para pequenos negócios. Veja o que posso criar para você:
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {servicos.map((s) => (
          <article
            key={s.titulo}
            onPointerMove={seguirMouse}
            className={`spotlight group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface transition-[transform,border-color] duration-150 motion-reduce:transition-none ${
              s.link ? classeCardComLink : ""
            }`}
          >
            {/* Barra azul que cresce da esquerda para a direita no topo do card */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-2 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
            />

            <div className="relative aspect-2/1 overflow-hidden border-b border-border bg-background">
              {s.visual}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-semibold text-heading">{s.titulo}</h3>
              <p className="mt-2 font-body text-base text-text-secondary text-pretty">{s.descricao}</p>
            </div>

            {s.link && (
              <a
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t border-border px-5 py-3 font-body text-sm font-medium text-link focus-visible:outline-none after:absolute after:inset-0"
              >
                <span>
                  Ver exemplo
                  <span className="sr-only"> de {s.titulo.toLowerCase()} (abre em nova aba)</span>
                </span>
                <IconeLinkExterno />
              </a>
            )}
          </article>
        ))}
      </div>

      {/* Faixa de chamada: texto à esquerda, botão à direita */}
      <div className="mt-8 flex flex-col gap-4 rounded-card border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-heading text-balance">
            Tem um negócio e quer uma dessas soluções?
          </p>
          <p className="mt-1 font-body text-sm text-text-secondary">
            Me conte o que você precisa pelo WhatsApp.
          </p>
        </div>
        <a
          href={whatsappServicos}
          target="_blank"
          rel="noopener noreferrer"
          className={`${classeBotaoPrimario} shrink-0`}
        >
          <IconWhatsapp />
          Falar no WhatsApp
        </a>
      </div>
    </section>
  );
}
