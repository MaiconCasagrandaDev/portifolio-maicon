import imagemAtendente from "../../assets/images/conversa.webp";

type Exemplo = {
  imagem: string;
  alt: string;
  link: string;
  rotulo: string;
  etiqueta: string;
};

type Servico = {
  titulo: string;
  descricao: string;
  exemplo?: Exemplo;
};

const linkWhatsapp = `https://wa.me/5554996229897?text=${encodeURIComponent(
  "Olá Maicon! Vi seu portfólio e quero melhorar o meu negócio."
)}`;

const servicos: Servico[] = [
  {
    titulo: "Sites e landing pages",
    descricao:
      "Página rápida, bonita no celular e pronta para o cliente te encontrar e chamar no WhatsApp.",
  },
  {
    titulo: "Atendente virtual com IA",
    descricao:
      "Responde dúvidas, passa preços e coleta pedidos no WhatsApp, até quando você não pode atender.",
    exemplo: {
      etiqueta: "Demo ao vivo",
      imagem: imagemAtendente,
      alt: "Conversa com o atendente virtual fazendo um pedido",
      link: "https://atendente-digital.onrender.com/simulador",
      rotulo: "Testar o atendente",
    },
  },
  {
    titulo: "Agenda e automações",
    descricao:
      "Avisos de pedido, lembretes e relatórios automáticos para você perder menos tempo com tarefas repetidas.",
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="scroll-mt-20 sm:scroll-mt-24 max-w-4xl mx-4 sm:mx-auto pb-16">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-center mt-16">Quer melhorar o seu negócio?</h2>
      <p className="font-body text-text-secondary text-center mt-3">
        Faço soluções sob medida para pequenos negócios. Veja o que posso criar para você:
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {servicos.map((s) => (
          <div
            key={s.titulo}
            className="flex flex-col rounded-xl border border-border bg-surface p-5"
          >
            {s.exemplo && (
              <div className="relative mb-4 h-48 overflow-hidden rounded-lg border border-border">
                <img
                  src={s.exemplo.imagem}
                  alt={s.exemplo.alt}
                  width={393}
                  height={852}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-surface to-transparent"
                />

                <span className="absolute bottom-2 left-2 rounded-full border border-primary/40 bg-surface/80 px-2.5 py-0.5 text-xs font-medium text-primary backdrop-blur">
                  {s.exemplo.etiqueta}
                </span>
              </div>
            )}

            <h3 className="font-display text-xl font-semibold text-heading">{s.titulo}</h3>
            <p className="mt-2 font-body text-sm text-text-tertiary">{s.descricao}</p>

            {s.exemplo && (
              <a
                href={s.exemplo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-4 text-sm font-medium text-primary hover:underline"
              >
                {s.exemplo.rotulo} →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <a
          href={linkWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-transparent bg-primary px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          Falar comigo no WhatsApp
        </a>
      </div>
    </section>
  );
}
