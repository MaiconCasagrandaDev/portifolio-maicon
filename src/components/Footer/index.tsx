import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconGithub, IconLinkedin, IconInstagram, IconWhatsapp, IconMail } from "../Hero/icons";
import { classeBotaoPrimario, classeBotaoSecundario, linkWhatsapp } from "../ui/botao";
import { IconeLinkExterno } from "../ui/icones";

const email = "maiconcasag@gmail.com";
const whatsappUrl = linkWhatsapp("Olá Maicon! Vi seu portfólio e gostaria de conversar.");

type Contato = {
  rotulo: string;
  valor: string;
  href: string;
  icone: ReactNode;
  externo?: boolean;
};

const contatos: Contato[] = [
  { rotulo: "WhatsApp", valor: "(54) 99622-9897", href: whatsappUrl, icone: <IconWhatsapp />, externo: true },
  { rotulo: "E-mail", valor: email, href: `mailto:${email}`, icone: <IconMail /> },
  {
    rotulo: "LinkedIn",
    valor: "in/maicon-casagranda",
    href: "https://linkedin.com/in/maicon-casagranda-774922303/",
    icone: <IconLinkedin />,
    externo: true,
  },
  {
    rotulo: "GitHub",
    valor: "MaiconCasagrandaDev",
    href: "https://github.com/MaiconCasagrandaDev",
    icone: <IconGithub />,
    externo: true,
  },
  {
    rotulo: "Instagram",
    valor: "@maicon_casagranda",
    href: "https://instagram.com/maicon_casagranda",
    icone: <IconInstagram />,
    externo: true,
  },
];

const classeFoco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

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

// Botão que copia o e-mail e mostra "Copiado" por 2 segundos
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
      <button type="button" onClick={copiar} className={`${classeBotaoSecundario} min-w-44 cursor-pointer`}>
        {copiado ? <IconeCerto /> : <IconeCopiar />}
        {copiado ? "E-mail copiado" : "Copiar e-mail"}
      </button>
      {/* Avisa o leitor de tela quando copia */}
      <span aria-live="polite" className="sr-only">
        {copiado ? `E-mail ${email} copiado` : ""}
      </span>
    </>
  );
}

export function Footer() {
  return (
    <footer id="contato" className="scroll-mt-16 border-t border-border bg-surface font-body">
      <div className="box-content mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 md:gap-16">
        {/* Esquerda: chamada e botões */}
        <div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-heading text-balance">
            Vamos conversar?
          </h2>
          <p className="mt-4 max-w-md text-base sm:text-lg text-text-secondary text-pretty">
            Conte o que o seu negócio precisa, ou me chame para uma vaga na área de TI.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={classeBotaoPrimario}>
              <IconWhatsapp />
              Falar no WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <BotaoCopiarEmail />
          </div>
        </div>

        {/* Direita: contatos em linhas grandes, fáceis de tocar.
            min-w-0 deixa a coluna encolher, para o e-mail cortar com "…" em vez de vazar da tela */}
        <ul className="min-w-0 divide-y divide-border border-y border-border">
          {contatos.map((c) => (
            <li key={c.rotulo}>
              <a
                href={c.href}
                {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group flex min-h-14 items-center gap-3 py-3 sm:gap-4 transition-colors ${classeFoco}`}
              >
                <span className="text-text-tertiary transition-colors group-hover:text-primary [&_svg]:size-4.5">
                  {c.icone}
                </span>
                <span className="w-20 shrink-0 font-medium text-heading sm:w-24">{c.rotulo}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-text-secondary transition-colors group-hover:text-heading">
                  {c.valor}
                </span>
                {c.externo && (
                  <>
                    <span className="sr-only">(abre em nova aba)</span>
                    <span className="text-text-tertiary group-hover:text-primary">
                      <IconeLinkExterno />
                    </span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Barra final */}
      <div className="border-t border-border">
        {/* Sempre numa linha só: no celular a letra diminui e a cidade some (ela já está no hero) */}
        <div className="box-content mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs text-text-tertiary sm:gap-6 sm:px-6 sm:py-4 sm:text-sm">
          <p className="min-w-0 truncate">
            © {new Date().getFullYear()} Maicon Casagranda
            <span className="hidden sm:inline"> · Bento Gonçalves, RS</span>
          </p>
          <a
            href="#inicio"
            className={`group inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-heading ${classeFoco}`}
          >
            Voltar ao topo
            <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
