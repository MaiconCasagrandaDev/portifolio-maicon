import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { IconGithub, IconLinkedin, IconInstagram, IconWhatsapp, IconMail } from "../Hero/icons";
import { linkWhatsapp } from "../ui/botao";
import { IconeLinkExterno } from "../ui/icones";
import { seguirMouse } from "../ui/spotlight";

const email = "maiconcasag@gmail.com";
const whatsappUrl = linkWhatsapp("Olá Maicon! Vi seu portfólio e gostaria de conversar.");
// Tela de novo e-mail do Gmail já com o destinatário preenchido
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

const classeFoco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

type Canal = {
  nome: string;
  valor: string;
  quando: string;
  acao: string;
  href: string;
  icone: ReactNode;
  // Cor do ícone no hover: a cor do próprio canal
  cor: string;
  email?: boolean;
};

const canais: Canal[] = [
  {
    nome: "WhatsApp",
    valor: "(54) 99622-9897",
    quando: "O jeito mais rápido de falar comigo",
    acao: "Chamar no WhatsApp",
    href: whatsappUrl,
    icone: <IconWhatsapp />,
    cor: "#25D366",
  },
  {
    nome: "E-mail",
    valor: email,
    quando: "Para propostas e vagas com mais detalhes",
    acao: "Escrever e-mail",
    href: gmailUrl,
    icone: <IconMail />,
    cor: "#4C8DFF",
    email: true,
  },
  {
    nome: "LinkedIn",
    valor: "in/maicon-casagranda",
    quando: "Experiência, formação e recomendações",
    acao: "Ver perfil",
    href: "https://linkedin.com/in/maicon-casagranda-774922303/",
    icone: <IconLinkedin />,
    cor: "#0A66C2",
  },
];

const redes = [
  { nome: "GitHub", href: "https://github.com/MaiconCasagrandaDev", icone: <IconGithub /> },
  { nome: "Instagram", href: "https://instagram.com/maicon_casagranda", icone: <IconInstagram /> },
];

// No celular o Gmail web não abre o app: ali o mailto abre o app de e-mail do aparelho
function abrirEmail(e: MouseEvent<HTMLAnchorElement>) {
  if (window.matchMedia("(pointer: coarse)").matches) {
    e.preventDefault();
    window.location.href = `mailto:${email}`;
  }
}

const IconeCopiar = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const IconeCerto = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// Botão que copia o e-mail e mostra "Copiado" por 2 segundos.
// Fica acima do link que cobre o card (z-3), para o clique nele não abrir o e-mail.
function BotaoCopiarEmail() {
  const [copiado, setCopiado] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(email);
      setCopiado(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Sem permissão para copiar: abre o programa de e-mail
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copiar}
        aria-label={copiado ? "E-mail copiado" : "Copiar e-mail"}
        className={`relative z-3 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-btn text-text-tertiary transition-colors hover:bg-surface-alt hover:text-heading md:h-9 md:w-auto md:px-2.5 md:text-sm md:font-medium ${classeFoco}`}
      >
        {copiado ? <IconeCerto /> : <IconeCopiar />}
        <span className="hidden md:inline">{copiado ? "Copiado" : "Copiar"}</span>
      </button>
      {/* Avisa o leitor de tela quando copia */}
      <span aria-live="polite" className="sr-only">
        {copiado ? `E-mail ${email} copiado` : ""}
      </span>
    </>
  );
}

function CardCanal({ canal }: { canal: Canal }) {
  return (
    <li
      onPointerMove={seguirMouse}
      style={{ "--marca": canal.cor } as CSSProperties}
      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-[transform,border-color] duration-150 hover:border-text-tertiary md:hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:md:hover:translate-y-0"
    >
      {/* Barra azul que cresce no topo, igual aos cards de Serviços e Projetos */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-2 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
      />

      {/* Celular: linha compacta (ícone, canal, contato e seta). Desktop: card em pé com a frase de quando usar */}
      <div className="flex min-h-18 flex-1 items-center gap-3.5 py-3.5 pr-2 pl-4 md:flex-col md:items-start md:gap-4 md:p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-btn border border-border bg-background text-text-tertiary transition-colors duration-200 group-hover:border-(--marca)/45 group-hover:text-(--marca) [&_svg]:size-5">
          {canal.icone}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-semibold text-heading md:text-xl">{canal.nome}</h3>
          <p className="mt-0.5 truncate font-body text-sm text-text-secondary">{canal.valor}</p>
          <p className="mt-2 hidden font-body text-sm text-text-tertiary text-pretty md:block">{canal.quando}</p>
        </div>
        {canal.email ? (
          <span className="md:hidden">
            <BotaoCopiarEmail />
          </span>
        ) : (
          <span className="grid size-11 shrink-0 place-items-center text-text-tertiary group-hover:text-link md:hidden">
            <IconeLinkExterno />
          </span>
        )}
      </div>

      {/* O link cobre o card inteiro (after:inset-0); no desktop ele aparece como a linha de ação embaixo */}
      <div className="flex items-center justify-between md:border-t md:border-border md:py-1.5 md:pr-3 md:pl-5">
        <a
          href={canal.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={canal.email ? abrirEmail : undefined}
          className="font-body text-sm font-medium text-link after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
        >
          <span className="sr-only md:not-sr-only md:inline-flex md:min-h-9 md:items-center">{canal.acao}</span>
          <span className="sr-only">
            {/* O e-mail abre o Gmail numa aba no computador, mas o app de e-mail no celular: sem "nova aba" */}
            {canal.email ? ` para ${email}` : ` (${canal.valor}) (abre em nova aba)`}
          </span>
        </a>
        <span className="hidden md:flex md:items-center">
          {canal.email ? (
            <BotaoCopiarEmail />
          ) : (
            <span className="pr-2 text-link">
              <IconeLinkExterno />
            </span>
          )}
        </span>
      </div>
    </li>
  );
}

export function Footer() {
  return (
    <footer id="contato" className="scroll-mt-16 border-t border-border font-body">
      <div className="box-content mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-heading text-balance">
              Vamos conversar?
            </h2>
            <p className="mt-3 max-w-xl text-base sm:text-lg text-text-secondary text-pretty">
              Conte o que o seu negócio precisa, ou me chame para uma vaga na área de TI.
            </p>
          </div>
          {/* Mesmo "disponivel: true" do cartão de código do Sobre */}
          <p className="inline-flex h-9 items-center gap-2.5 whitespace-nowrap rounded-full border border-border px-3.5 text-sm text-heading">
            <span aria-hidden="true" className="size-2 rounded-full bg-success shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-success)_25%,transparent)]" />
            Disponível para vagas e projetos
          </p>
        </div>

        {/* Um card por canal: WhatsApp, E-mail e LinkedIn */}
        <ul className="mt-10 grid gap-3 md:grid-cols-3 md:gap-4">
          {canais.map((canal) => (
            <CardCanal key={canal.nome} canal={canal} />
          ))}
        </ul>
      </div>

      {/* Barra final: GitHub e Instagram ficam aqui, como ícones */}
      <div className="border-t border-border bg-surface">
        <div className="box-content mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 text-xs text-text-tertiary sm:px-6 sm:text-sm">
          <p className="min-w-0 truncate py-2">
            ©<span className="max-[359px]:hidden"> {new Date().getFullYear()}</span> Maicon Casagranda
            <span className="hidden sm:inline"> · Bento Gonçalves, RS</span>
          </p>
          <div className="flex shrink-0 items-center">
            {redes.map((r) => (
              <a
                key={r.nome}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${r.nome} (abre em nova aba)`}
                className={`inline-flex min-h-11 min-w-10 items-center justify-center transition-colors hover:text-heading [&_svg]:size-4.5 ${classeFoco}`}
              >
                {r.icone}
              </a>
            ))}
            <span aria-hidden="true" className="mx-2 h-4 w-px bg-border" />
            <a
              href="#inicio"
              className={`group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-heading ${classeFoco}`}
            >
              <span className="hidden sm:inline">Voltar ao topo</span>
              <span className="sm:hidden">Topo</span>
              <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
