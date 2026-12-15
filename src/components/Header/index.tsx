import { useEffect, useState } from "react";

const links = [
  { id: "skills", rotulo: "Sobre" },
  { id: "servicos", rotulo: "Serviços" },
  { id: "projetos", rotulo: "Projetos" },
  { id: "contato", rotulo: "Contato" },
];

// Cor da barra do navegador no celular, igual ao fundo de cada tema
const corDoTema = { dark: "#0d1016", light: "#e9edf1" };

const classeFoco =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

// Link do menu: apagado em repouso; a seção atual fica na cor do título com um traço azul embaixo.
// 40px de altura para ficar fácil de clicar; o traço fica 8px abaixo do texto, como antes.
const classeLink = `relative inline-flex h-10 items-center text-sm text-text-tertiary transition-colors hover:text-heading aria-[current=true]:text-heading after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform aria-[current=true]:after:scale-x-100 motion-reduce:after:transition-none ${classeFoco}`;

const classeBotao = `flex size-11 sm:size-10 items-center justify-center rounded-btn border border-border text-text-secondary transition-colors hover:border-text-tertiary hover:text-heading cursor-pointer ${classeFoco}`;

type Tema = "dark" | "light";

// Descobre qual seção está sob o header (a última cujo topo já passou de 40% da tela)
function secaoAtual(): string | null {
  const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (noFim) return "contato";

  const linha = window.innerHeight * 0.4;
  let atual: string | null = null;
  for (const { id } of links) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= linha) atual = id;
  }
  return atual;
}

function Header() {
  const [tema, setTema] = useState<Tema>(() =>
    document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
  );
  const [menuAberto, setMenuAberto] = useState(false);
  const [ativo, setAtivo] = useState<string | null>(null);

  useEffect(() => {
    if (!menuAberto) return;
    function fecharComEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuAberto(false);
    }
    window.addEventListener("keydown", fecharComEsc);
    return () => window.removeEventListener("keydown", fecharComEsc);
  }, [menuAberto]);

  useEffect(() => {
    let quadro = 0;
    function atualizar() {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => setAtivo(secaoAtual()));
    }
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  function alternarTema() {
    const novo: Tema = tema === "dark" ? "light" : "dark";
    setTema(novo);
    document.documentElement.setAttribute("data-theme", novo);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", corDoTema[novo]);
    try {
      localStorage.setItem("tema", novo);
    } catch {}
  }

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="box-content mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <a
          href="#inicio"
          onClick={() => setMenuAberto(false)}
          className={`inline-flex min-h-11 items-center font-display text-base font-semibold text-heading ${classeFoco}`}
        >
          Maicon Casagranda
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav aria-label="Principal" className="hidden sm:block">
            <ul className="flex items-center gap-8 font-body">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    aria-current={ativo === l.id ? "true" : undefined}
                    className={classeLink}
                  >
                    {l.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={alternarTema}
              aria-label={tema === "dark" ? "Mudar para o tema claro" : "Mudar para o tema escuro"}
              className={classeBotao}
            >
              {tema === "dark" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuAberto((aberto) => !aberto)}
              aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuAberto}
              aria-controls="menu-mobile"
              className={`${classeBotao} sm:hidden`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {menuAberto ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuAberto && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="sm:hidden border-t border-border px-4 py-2 font-body"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.id} className="border-b border-border/50 last:border-0">
                <a
                  href={`#${l.id}`}
                  onClick={() => setMenuAberto(false)}
                  aria-current={ativo === l.id ? "true" : undefined}
                  className={`block px-2 py-3 text-base text-text-secondary transition-colors hover:text-heading aria-[current=true]:text-heading aria-[current=true]:font-medium ${classeFoco}`}
                >
                  {l.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;
