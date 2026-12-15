import { Fragment, useEffect, useRef, type ReactNode } from "react";

// Pedaços do código com as cores do tema
const Chave = ({ children }: { children: ReactNode }) => <span className="text-primary">{children}</span>;
const Nome = ({ children }: { children: ReactNode }) => <span className="text-heading">{children}</span>;
const Texto = ({ children }: { children: ReactNode }) => <span className="text-accent">"{children}"</span>;
const Sinal = ({ children }: { children: ReactNode }) => <span className="text-text-tertiary">{children}</span>;
const Booleano = ({ children }: { children: ReactNode }) => <span className="font-medium text-success">{children}</span>;
const Comentario = ({ children }: { children: ReactNode }) => <span className="italic text-text-tertiary">{children}</span>;

const linhas: ReactNode[] = [
  <Fragment key={1}><Chave>const</Chave> <Nome>maicon</Nome> <Sinal>= {"{"}</Sinal></Fragment>,
  <Fragment key={2}>  <Nome>cidade</Nome><Sinal>:</Sinal> <Texto>Bento Gonçalves, RS</Texto><Sinal>,</Sinal></Fragment>,
  <Fragment key={3}>  <Nome>formacao</Nome><Sinal>:</Sinal> <Texto>ADS · UCS</Texto><Sinal>,</Sinal></Fragment>,
  <Fragment key={4}>  <Nome>antes</Nome><Sinal>:</Sinal> <Texto>4+ anos na indústria</Texto><Sinal>,</Sinal></Fragment>,
  <Fragment key={5}>  <Nome>stack</Nome><Sinal>: [</Sinal><Texto>React</Texto><Sinal>,</Sinal> <Texto>TypeScript</Texto><Sinal>,</Sinal></Fragment>,
  <Fragment key={6}>          <Texto>Node.js</Texto><Sinal>,</Sinal> <Texto>PostgreSQL</Texto><Sinal>],</Sinal></Fragment>,
  <Fragment key={7}>  <Nome>foco</Nome><Sinal>:</Sinal> <Texto>sites, sistemas e IA</Texto><Sinal>,</Sinal></Fragment>,
  <Fragment key={8}>  <Nome>disponivel</Nome><Sinal>:</Sinal> <Booleano>true</Booleano><Sinal>,</Sinal> <Comentario>// TI e projetos</Comentario></Fragment>,
  <Sinal key={9}>{"};"}</Sinal>,
];

// O que o leitor de tela lê no lugar do código
const resumo =
  "Resumo em código: Maicon, de Bento Gonçalves, RS; formação em ADS na UCS; mais de 4 anos na indústria; stack React, TypeScript, Node.js e PostgreSQL; foco em sites, sistemas e IA; disponível para vagas em TI e projetos.";

// Janela de editor com um resumo em código. Quando aparece na tela pela primeira vez, as linhas são
// digitadas uma vez (cerca de 2,5 s) e o cursor pisca 4 vezes no fim.
// Se o cartão já estiver na tela ao abrir a página, sem JavaScript ou com "reduzir movimento", o código aparece inteiro.
export function CartaoCodigo() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const cartao = ref.current;
    if (!cartao) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Já visível ao carregar: não esconde nada que a pessoa já está lendo
    if (cartao.getBoundingClientRect().top < window.innerHeight) return;

    const codigos = [...cartao.querySelectorAll<HTMLElement>(".cod")];
    const animacoes: Animation[] = [];
    cartao.classList.add("digitando");

    function digitar() {
      let atraso = 150;
      codigos.forEach((linha, n) => {
        const letras = Math.max(1, linha.textContent?.length ?? 1);
        const duracao = Math.max(120, letras * 14);
        const a = linha.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
          duration: duracao,
          delay: atraso,
          easing: `steps(${letras}, end)`,
          fill: "forwards",
        });
        animacoes.push(a);
        if (n === codigos.length - 1) {
          a.finished.then(
            () => {
              cartao!.classList.remove("digitando");
              animacoes.forEach((x) => x.cancel());
              linha.classList.add("cursor-final");
            },
            () => {},
          );
        }
        atraso += duracao + 60;
      });
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          observador.disconnect();
          digitar();
        }
      },
      { threshold: 0.5 },
    );
    observador.observe(cartao);

    return () => {
      observador.disconnect();
      animacoes.forEach((a) => a.cancel());
      cartao.classList.remove("digitando");
    };
  }, []);

  return (
    <figure
      ref={ref}
      aria-label={resumo}
      className="overflow-hidden rounded-card border border-border bg-surface shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-text-tertiary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Barra da janela: 3 bolinhas e o nome do arquivo */}
      <div aria-hidden="true" className="flex h-10 items-center gap-1.5 border-b border-border bg-surface-alt px-3.5">
        <span className="size-2.5 rounded-full bg-border-alt" />
        <span className="size-2.5 rounded-full bg-border-alt" />
        <span className="size-2.5 rounded-full bg-border-alt" />
        <span className="ml-2.5 font-mono text-xs text-text-tertiary">maicon.ts</span>
      </div>

      <pre aria-hidden="true" className="overflow-x-auto pt-4.5 pb-5 font-mono text-[12.5px] leading-[1.75] max-[359px]:text-[11px] md:text-sm">
        <code className="block">
          {linhas.map((linha, n) => (
            <span key={n} className="flex whitespace-pre">
              <span className="w-8.5 shrink-0 select-none pr-3 max-[359px]:w-7 max-[359px]:pr-2 text-right text-text-tertiary/60 md:w-11 md:pr-4">{n + 1}</span>
              <span className="cod relative">{linha}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
