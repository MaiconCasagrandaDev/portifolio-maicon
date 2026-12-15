import type { Projeto } from "./projects.data";
import { classeBotaoPequenoPrimario, classeBotaoPequenoSecundario } from "../ui/botao";
import { IconeLinkExterno } from "../ui/icones";
import { seguirMouse } from "../ui/spotlight";

const etiquetas = {
  online: { texto: "Online", classe: "text-success" },
  desenvolvimento: { texto: "Em desenvolvimento", classe: "text-warning" },
};

// Dois jeitos de card:
// - destaque: no desktop fica deitado, ocupando a linha inteira (celulares à esquerda, texto à direita)
// - compacto: em pé, sem as tecnologias e com a descrição em até 3 linhas
// No celular os dois ficam em pé, um ao lado do outro numa faixa de arrastar.
const estilos = {
  destaque: {
    card: "md:col-span-2 lg:col-span-4 md:flex-row",
    telas:
      "md:h-auto md:min-h-85 md:w-80 lg:w-100 md:shrink-0 md:items-start md:gap-4 md:p-6 md:pb-0 md:border-b-0 md:border-r",
    imagem: "md:h-auto md:w-32 lg:w-41 md:rounded-t-[1.75rem]",
    corpo: "md:p-7 md:pb-5",
    titulo: "md:text-2xl",
    descricao: "md:text-[15px] md:max-w-[60ch]",
    links: "md:px-7",
  },
  compacto: {
    card: "",
    telas: "md:h-56 lg:gap-2.5 xl:gap-3",
    imagem: "md:h-58 lg:h-[206px] lg:rounded-t-[1.125rem] xl:h-58 xl:rounded-t-[1.375rem]",
    corpo: "",
    titulo: "md:text-lg",
    descricao: "line-clamp-3",
    links: "p-4! lg:px-3! xl:px-4!",
  },
};

export function CardProjeto({ titulo, descricao, tecnologias, imagens, status, links, destaque = false }: Projeto) {
  const e = destaque ? estilos.destaque : estilos.compacto;

  return (
    <article
      onPointerMove={seguirMouse}
      className={`spotlight group/card relative flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-card border border-border bg-surface transition-[transform,border-color] duration-150 md:w-auto md:hover:-translate-y-0.5 hover:border-text-tertiary motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${e.card}`}
    >
      {/* Barra azul que cresce da esquerda para a direita no topo do card */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-2 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/card:scale-x-100 motion-reduce:transition-none"
      />

      {imagens && imagens.length > 0 ? (
        <div
          className={`relative flex h-60 max-[359px]:h-52 justify-center gap-3 overflow-hidden border-b border-border bg-background pt-5 ${e.telas}`}
        >
          {imagens.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Captura de tela ${i + 1} de ${titulo}`}
              width={393}
              height={852}
              loading="lazy"
              decoding="async"
              className={`h-68 max-[359px]:h-56 w-auto shrink-0 rounded-t-[1.375rem] border border-b-0 border-border object-cover object-top ${e.imagem} ${
                i % 2 === 1 ? "mt-6 md:mt-8" : ""
              }`}
            />
          ))}
        </div>
      ) : (
        <div className="relative flex h-60 w-full items-center justify-center border-b border-border bg-background font-mono text-3xl text-primary">
          {"</>"}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className={`flex flex-1 flex-col gap-3 p-5 ${e.corpo}`}>
          {/* Título e status na mesma linha; o status quebra para baixo se faltar espaço */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className={`font-display text-xl font-semibold text-heading ${e.titulo}`}>{titulo}</h3>
            {status && (
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-xs ${etiquetas[status].classe}`}
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                {etiquetas[status].texto}
              </span>
            )}
          </div>

          <p className={`font-body text-sm text-text-secondary leading-relaxed text-pretty ${e.descricao}`}>
            {descricao}
          </p>

          {destaque && (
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
          )}
        </div>

        {links.length > 0 && (
          <div className={`flex flex-wrap gap-2 border-t border-border px-5 py-4 ${e.links}`}>
            {links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link.destaque ? classeBotaoPequenoPrimario : classeBotaoPequenoSecundario} font-body ${
                  destaque ? "" : "gap-1.5! px-3! lg:px-2.5! lg:text-[13px]! xl:px-3! xl:text-sm!"
                }`}
              >
                {link.rotulo}
                <span className="sr-only"> de {titulo} (abre em nova aba)</span>
                <IconeLinkExterno />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
