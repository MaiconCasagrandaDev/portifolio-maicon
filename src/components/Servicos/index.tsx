import type { ReactNode } from "react";
import imagemAtendente from "../../assets/images/atendente-conversa-painel.webp";
import imagemSite from "../../assets/images/landing-colono-burger.webp";
import { IconWhatsapp } from "../Hero/icons";
import { classeBotaoPrimario, linkWhatsapp } from "../ui/botao";

type Exemplo = {
  imagem: string;
  alt: string;
  link: string;
};

type Servico = {
  titulo: string;
  descricao: string;
  exemplo?: Exemplo;
  visual?: ReactNode;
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

// Diagrama do terceiro serviço, no lugar de uma imagem: um pedido entra, a automação distribui
const DiagramaAutomacao = () => {
  const saidas = [
    { y: 28, texto: "Aviso" },
    { y: 84, texto: "Lembrete" },
    { y: 140, texto: "Relatório" },
  ];

  return (
    <svg
      viewBox="0 0 400 200"
      role="img"
      aria-label="Um novo pedido passa pela automação, que envia aviso, lembrete e relatório"
      className="h-full w-full font-body"
    >
      {/* Linhas */}
      <g className="fill-none stroke-border-alt" strokeWidth="1.5">
        <path d="M112 100H152" />
        {saidas.map((s) => (
          <path key={s.texto} d={`M248 100C268 100 268 ${s.y + 16} 288 ${s.y + 16}`} />
        ))}
      </g>

      {/* Entrada */}
      <rect x="16" y="80" width="96" height="40" rx="4" className="fill-surface stroke-border-alt" />
      <text x="64" y="105" textAnchor="middle" fontSize="14" className="fill-heading">
        Novo pedido
      </text>

      {/* Automação, em destaque */}
      <rect x="152" y="74" width="96" height="52" rx="4" className="fill-primary/15 stroke-primary" />
      <text x="200" y="105" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-heading">
        Automação
      </text>

      {/* Saídas */}
      {saidas.map((s) => (
        <g key={s.texto}>
          <rect x="288" y={s.y} width="96" height="32" rx="4" className="fill-surface stroke-border-alt" />
          <text x="336" y={s.y + 21} textAnchor="middle" fontSize="14" className="fill-text-secondary">
            {s.texto}
          </text>
        </g>
      ))}
    </svg>
  );
};

const servicos: Servico[] = [
  {
    titulo: "Sites e landing pages",
    descricao:
      "Página rápida, bonita no celular e pronta para o cliente te encontrar e chamar no WhatsApp.",
    exemplo: {
      imagem: imagemSite,
      alt: "Landing page da hamburgueria Colono Burger",
      link: "https://colono-burger.vercel.app/",
    },
  },
  {
    titulo: "Atendente virtual com IA",
    descricao:
      "Responde dúvidas, passa preços e coleta pedidos no WhatsApp, até quando você não pode atender.",
    exemplo: {
      imagem: imagemAtendente,
      alt: "Conversa do atendente virtual no WhatsApp",
      link: "https://atendente-digital.onrender.com/simulador",
    },
  },
  {
    titulo: "Agenda e automações",
    descricao:
      "Avisos de pedido, lembretes e relatórios automáticos para você perder menos tempo com tarefas repetidas.",
    visual: <DiagramaAutomacao />,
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

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {servicos.map((s) => (
          <article
            key={s.titulo}
            className={`group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface transition-[transform,border-color] duration-150 motion-reduce:transition-none ${
              s.exemplo ? classeCardComLink : ""
            }`}
          >
            <div className="relative aspect-[2/1] overflow-hidden border-b border-border bg-background">
              {s.exemplo ? (
                <img
                  src={s.exemplo.imagem}
                  alt={s.exemplo.alt}
                  width={800}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div className="h-full w-full p-3">{s.visual}</div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-semibold text-heading">{s.titulo}</h3>
              <p className="mt-2 font-body text-base text-text-secondary text-pretty">{s.descricao}</p>
            </div>

            {s.exemplo && (
              <a
                href={s.exemplo.link}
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
