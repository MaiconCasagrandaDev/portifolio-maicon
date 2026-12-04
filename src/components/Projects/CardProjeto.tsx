import type { Projeto } from "./projects.data";
import { classeBotaoPequenoPrimario, classeBotaoPequenoSecundario } from "../ui/botao";
import { IconeLinkExterno } from "../ui/icones";
import { seguirMouse } from "../ui/spotlight";

const etiquetas = {
  online: { texto: "Online", classe: "text-success" },
  desenvolvimento: { texto: "Em desenvolvimento", classe: "text-warning" },
};

type Props = Projeto & {
  // Cópia usada só para o carrossel parecer infinito: fica fora do Tab e do leitor de tela
  copia?: boolean;
};

export function CardProjeto({
  titulo,
  descricao,
  tecnologias,
  imagens,
  status,
  links,
  copia = false,
}: Props) {
  return (
    <article
      onPointerMove={seguirMouse}
      className="spotlight group/card relative flex flex-col shrink-0 snap-start w-[88%] sm:w-[55%] md:w-[44%] lg:w-[calc((100%-3rem)/3)] overflow-hidden rounded-card border border-border bg-surface transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-text-tertiary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Barra azul que cresce da esquerda para a direita no topo do card */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-2 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/card:scale-x-100 motion-reduce:transition-none"
      />

      {imagens && imagens.length > 0 ? (
        <div className="relative flex justify-center gap-4 h-72 overflow-hidden border-b border-border bg-background pt-6">
          {imagens.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Captura de tela ${i + 1} de ${titulo}`}
              width={393}
              height={852}
              loading="lazy"
              decoding="async"
              className={`h-80 w-auto shrink-0 rounded-t-[1.75rem] border border-b-0 border-border object-cover object-top ${
                i % 2 === 1 ? "mt-8" : ""
              }`}
            />
          ))}
        </div>
      ) : (
        <div className="relative h-72 w-full flex items-center justify-center border-b border-border bg-background font-mono text-3xl text-primary">
          {"</>"}
        </div>
      )}

      <div className="flex flex-col flex-1 gap-3 p-5">
        {/* Título e status na mesma linha; o status quebra para baixo se faltar espaço */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="font-display text-xl font-semibold text-heading">{titulo}</h3>
          {status && (
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-xs ${etiquetas[status].classe}`}
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              {etiquetas[status].texto}
            </span>
          )}
        </div>

        <p className="font-body text-sm text-text-secondary leading-relaxed text-pretty">{descricao}</p>

        <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
          {tecnologias.map((tec) => (
            <li
              key={tec}
              translate="no"
              className="px-2 py-0.5 rounded-btn border border-border font-mono text-xs text-text-secondary"
            >
              {tec}
            </li>
          ))}
        </ul>
      </div>

      {links.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-border px-5 py-4">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={copia ? -1 : undefined}
              className={`${link.destaque ? classeBotaoPequenoPrimario : classeBotaoPequenoSecundario} font-body`}
            >
              {link.rotulo}
              <span className="sr-only"> de {titulo} (abre em nova aba)</span>
              <IconeLinkExterno />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
