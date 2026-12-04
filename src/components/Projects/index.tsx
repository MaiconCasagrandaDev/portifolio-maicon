import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { projetos } from "./projects.data";
import { CardProjeto } from "./CardProjeto";

const classeSeta =
  "flex size-11 items-center justify-center rounded-btn border border-border-alt text-heading transition-[background-color,border-color,transform] duration-150 hover:border-text-tertiary hover:bg-surface-alt active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none cursor-pointer";

const total = projetos.length;
const doisDigitos = (n: number) => String(n).padStart(2, "0");

function querMenosMovimento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Distância entre o primeiro card de um conjunto e o primeiro card do conjunto seguinte
function larguraDoConjunto(faixa: HTMLElement) {
  const cards = faixa.querySelectorAll<HTMLElement>("article");
  if (cards.length <= total) return 0;
  return cards[total].offsetLeft - cards[0].offsetLeft;
}

// Qual projeto (0 a total-1) está encostado na esquerda da faixa
function indiceAtual(faixa: HTMLElement) {
  const cards = faixa.querySelectorAll<HTMLElement>("article");
  if (cards.length < 2) return 0;
  const passo = cards[1].offsetLeft - cards[0].offsetLeft;
  const bruto = Math.round((faixa.scrollLeft - larguraDoConjunto(faixa)) / passo);
  return ((bruto % total) + total) % total;
}

function Projects() {
  const faixa = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const quadro = useRef(0);
  const [atual, setAtual] = useState(0);

  const irParaOMeio = useCallback(() => {
    const el = faixa.current;
    if (!el) return;
    const largura = larguraDoConjunto(el);
    if (largura) el.scrollTo({ left: largura, behavior: "instant" });
  }, []);

  // Começa no conjunto do meio, antes de a tela ser pintada
  useLayoutEffect(() => {
    irParaOMeio();
  }, [irParaOMeio]);

  const larguraJanela = useRef(0);

  useEffect(() => {
    larguraJanela.current = window.innerWidth;

    function aoRedimensionar() {
      // Barra de endereço aparecendo ou sumindo muda só a altura: ignora
      if (window.innerWidth === larguraJanela.current) return;
      larguraJanela.current = window.innerWidth;
      irParaOMeio();
    }

    window.addEventListener("resize", aoRedimensionar);
    return () => {
      window.removeEventListener("resize", aoRedimensionar);
      cancelAnimationFrame(quadro.current);
      window.clearTimeout(timer.current);
    };
  }, [irParaOMeio]);

  // Quando a rolagem para, volta para o conjunto do meio sem que se note
  function corrigirPosicao() {
    const el = faixa.current;
    if (!el) return;
    const largura = larguraDoConjunto(el);
    if (!largura) return;

    if (el.scrollLeft < largura - 4) {
      el.scrollTo({ left: el.scrollLeft + largura, behavior: "instant" });
    } else if (el.scrollLeft >= largura * 2 - 4) {
      el.scrollTo({ left: el.scrollLeft - largura, behavior: "instant" });
    }
  }

  function aoRolar() {
    // Atualiza o contador uma vez por quadro
    cancelAnimationFrame(quadro.current);
    quadro.current = requestAnimationFrame(() => {
      if (faixa.current) setAtual(indiceAtual(faixa.current));
    });

    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(corrigirPosicao, 120);
  }

  function rolar(direcao: 1 | -1) {
    const el = faixa.current;
    if (!el) return;
    el.scrollBy({
      left: direcao * el.clientWidth * 0.9,
      behavior: querMenosMovimento() ? "instant" : "smooth",
    });
  }

  function aoTeclar(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rolar(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rolar(-1);
    }
  }

  return (
    <section id="projetos" className="scroll-mt-20 sm:scroll-mt-24 py-8 sm:py-12">
      {/* Título à esquerda; contador e setas à direita */}
      <div className="box-content mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 sm:px-6">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">
          Projetos
        </h2>

        <div className="flex items-center gap-4">
          <p className="font-mono text-sm text-text-tertiary tabular-nums">
            <span className="sr-only">Projeto {atual + 1} de {total}</span>
            <span aria-hidden="true">
              <span className="text-heading">{doisDigitos(atual + 1)}</span> / {doisDigitos(total)}
            </span>
          </p>

          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="Projetos anteriores" onClick={() => rolar(-1)} className={classeSeta}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            <button type="button" aria-label="Próximos projetos" onClick={() => rolar(1)} className={classeSeta}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10">
        {/* Faixa rolável: recebe foco e anda com as setas do teclado.
            Em telas largas, as laterais esmaecem para indicar que há mais cards. */}
        <div
          ref={faixa}
          onScroll={aoRolar}
          onKeyDown={aoTeclar}
          tabIndex={0}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Projetos (use as setas do teclado para navegar)"
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-[max(1.5rem,calc((100%_-_72rem)/2))] px-[max(1.5rem,calc((100%_-_72rem)/2))] pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary xl:[mask-image:linear-gradient(to_right,transparent,black_3rem,black_calc(100%-3rem),transparent)]"
        >
          {[0, 1, 2].map((copia) => (
            <div key={copia} className="contents" aria-hidden={copia !== 1}>
              {projetos.map((projeto) => (
                <CardProjeto key={projeto.titulo} {...projeto} copia={copia !== 1} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
