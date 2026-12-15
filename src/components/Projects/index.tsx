import { projetos } from "./projects.data";
import { CardProjeto } from "./CardProjeto";

// Desktop: os projetos em destaque ocupam uma linha inteira cada; os outros vêm em 4 colunas (2 no tablet).
// Celular: uma faixa de arrastar para o lado, com rolagem nativa; a borda do próximo card aparece.
function Projects() {
  return (
    <section id="projetos" className="scroll-mt-20 sm:scroll-mt-24 box-content mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">Projetos</h2>
      <p className="font-body text-base sm:text-lg text-text-secondary mt-3 max-w-2xl text-pretty">
        Abra, teste e veja o código. Os marcados como Online funcionam direto no navegador.
      </p>

      <div
        role="region"
        aria-label="Lista de projetos"
        className="mt-10 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:p-0 lg:grid-cols-4"
      >
        {projetos.map((projeto) => (
          <CardProjeto key={projeto.titulo} {...projeto} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
