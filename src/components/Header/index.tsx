import { useEffect, useState } from "react";

const classeLink =
  "px-2 py-1 text-text-secondary hover:text-primary transition-colors";

const classeBotao =
  "absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full border border-border text-text-secondary transition-colors hover:border-primary hover:text-primary cursor-pointer";

const links = [
  { href: "#inicio", rotulo: "Início" },
  { href: "#skills", rotulo: "Skills" },
  { href: "#servicos", rotulo: "Negócios" },
  { href: "#projetos", rotulo: "Projetos" },
  { href: "#contato", rotulo: "Contato" },
];

type Tema = "dark" | "light";

function Header() {
    const [tema, setTema] = useState<Tema>(() =>
        document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"
    );
    const [menuAberto, setMenuAberto] = useState(false);

    useEffect(() => {
        if (!menuAberto) return;
        function fecharComEsc(e: KeyboardEvent) {
            if (e.key === "Escape") setMenuAberto(false);
        }
        window.addEventListener("keydown", fecharComEsc);
        return () => window.removeEventListener("keydown", fecharComEsc);
    }, [menuAberto]);

    function alternarTema() {
        const novo: Tema = tema === "dark" ? "light" : "dark";
        setTema(novo);
        document.documentElement.setAttribute("data-theme", novo);
        try {
            localStorage.setItem("tema", novo);
        } catch {}
    }

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="relative h-14 sm:h-auto">
                <nav className="hidden sm:flex justify-center gap-10 py-5 font-body text-lg">
                    {links.map((l) => (
                        <a key={l.href} href={l.href} className={classeLink}>
                            {l.rotulo}
                        </a>
                    ))}
                </nav>

                <a
                    href="#inicio"
                    className="sm:hidden absolute inset-0 flex items-center justify-center font-display text-base font-semibold text-heading"
                >
                    Maicon Casagranda
                </a>

                <button
                    type="button"
                    onClick={() => setMenuAberto((aberto) => !aberto)}
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                    aria-controls="menu-mobile"
                    className={`${classeBotao} sm:hidden left-2`}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {menuAberto ? (
                            <path d="M18 6 6 18M6 6l12 12" />
                        ) : (
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        )}
                    </svg>
                </button>

                <button
                    type="button"
                    onClick={alternarTema}
                    aria-label={tema === "dark" ? "Mudar para o tema claro" : "Mudar para o tema escuro"}
                    className={`${classeBotao} right-2 sm:right-6`}
                >
                    {tema === "dark" ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                        </svg>
                    ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    )}
                </button>
            </div>

            {menuAberto && (
                <nav
                    id="menu-mobile"
                    className="sm:hidden flex flex-col border-t border-border px-4 py-2 font-body text-lg"
                >
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={() => setMenuAberto(false)}
                            className="border-b border-border/50 px-2 py-3 text-text-secondary transition-colors last:border-0 hover:text-primary"
                        >
                            {l.rotulo}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    )
}

export default Header;