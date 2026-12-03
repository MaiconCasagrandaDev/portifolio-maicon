import type { Projeto } from "./projects.data";

const etiquetas = {
  online: { texto: "Online", classe: "border-success/40 text-success" },
  desenvolvimento: { texto: "Em desenvolvimento", classe: "border-warning/40 text-warning" },
};

export function CardProjeto({
  titulo,
  descricao,
  tecnologias,
  imagens,
  status,
  links,
}: Projeto) {
  const selo = status && (
    <span
      className={`absolute right-3 top-3 rounded-full border bg-surface/80 px-2.5 py-1 font-mono text-xs backdrop-blur ${etiquetas[status].classe}`}
    >
      {etiquetas[status].texto}
    </span>
  );

  return (
    <article className="flex flex-col shrink-0 snap-start w-[88%] sm:w-[55%] md:w-[44%] lg:w-[calc((100%-3rem)/3)] rounded-xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary">
      {imagens && imagens.length > 0 ? (
        <div className="relative flex justify-center gap-4 h-72 overflow-hidden bg-background pt-6">
          {imagens.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Tela ${i + 1} do projeto ${titulo}`}
              width={393}
              height={852}
              loading="lazy"
              decoding="async"
              className={`h-80 w-auto shrink-0 rounded-t-[1.75rem] border border-b-0 border-border object-cover object-top ${
                i % 2 === 1 ? "mt-8" : ""
              }`}
            />
          ))}
          {selo}
        </div>
      ) : (
        <div className="relative h-72 w-full flex items-center justify-center bg-background font-mono text-3xl text-primary">
          {"</>"}
          {selo}
        </div>
      )}

      <div className="flex flex-col flex-1 gap-3 p-5">
        <h3 className="font-display text-xl font-semibold text-heading">{titulo}</h3>

        <p className="font-body text-sm text-text-secondary leading-relaxed">{descricao}</p>

        <div className="flex flex-wrap gap-2">
          {tecnologias.map((tec) => (
            <span
              key={tec}
              className="px-2 py-0.5 rounded border border-border font-mono text-xs text-text-secondary"
            >
              {tec}
            </span>
          ))}
        </div>
      </div>

      {links.length > 0 && (
        <div className="flex flex-wrap gap-2 border-t border-border px-5 py-4">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`px-3 py-1.5 rounded-lg border font-body text-sm transition-colors ${
                link.destaque
                  ? "border-primary bg-primary text-white hover:opacity-90"
                  : "border-border text-text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {link.rotulo}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
