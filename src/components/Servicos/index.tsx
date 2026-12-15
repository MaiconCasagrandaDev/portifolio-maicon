import type { ReactNode } from "react";
import imagemSite from "../../assets/images/landing-colono-burger.webp";
import imagemAtendente from "../../assets/images/atendente-conversa-painel.webp";
import imagemAgenda from "../../assets/images/agenda-manicure-celular-painel.webp";
import { IconWhatsapp } from "../Hero/icons";
import { classeBotaoPrimario, linkWhatsapp } from "../ui/botao";
import { IconeLinkExterno } from "../ui/icones";
import { seguirMouse } from "../ui/spotlight";
import { DiagramaAutomacao } from "./DiagramaAutomacao";

type Servico = {
  titulo: string;
  descricao: string;
  visual: ReactNode;
  // Com link, o card inteiro vira clicável e mostra "Ver exemplo"
  link?: string;
  // Card sem exemplo online: o link abre o WhatsApp com esta chamada no lugar de "Ver exemplo"
  whatsapp?: string;
};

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
  {
    titulo: "Agendamento online",
    descricao:
      "Seu cliente escolhe o serviço e o horário pelo celular, e você confirma tudo em um painel.",
    link: "https://agenda-manicure-web-blond.vercel.app/",
    visual: (
      <img
        src={imagemAgenda}
        alt="Escolha do serviço e do horário no celular, e a agenda da profissional no painel"
        width={800}
        height={400}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    ),
  },
  {
    titulo: "Automações",
    descricao:
      "Avisos de pedido, lembretes e relatórios automáticos para você perder menos tempo com tarefas repetidas.",
    link: linkWhatsapp("Olá Maicon! Vi seu portfólio e quero automatizar tarefas do meu negócio."),
    whatsapp: "Pedir uma automação",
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

      <div className="mt-10 grid gap-4 md:grid-cols-2">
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
                {s.whatsapp ? (
                  <>
                    <span>
                      {s.whatsapp}
                      <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
                    </span>
                    <IconWhatsapp />
                  </>
                ) : (
                  <>
                    <span>
                      Ver exemplo
                      <span className="sr-only"> de {s.titulo.toLowerCase()} (abre em nova aba)</span>
                    </span>
                    <IconeLinkExterno />
                  </>
                )}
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
