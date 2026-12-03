import imagemAtendente from "../../assets/images/atendente-conversa-painel.webp";
import imagemSite from "../../assets/images/landing-colono-burger.webp";

type Exemplo = {
  imagem: string;
  alt: string;
  link: string;
};

type Servico = {
  titulo: string;
  descricao: string;
  exemplo?: Exemplo;
};

const IconeOlho = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const linkWhatsapp = `https://wa.me/5554996229897?text=${encodeURIComponent(
  "Olá Maicon! Vi seu portfólio e quero melhorar o meu negócio."
)}`;

const servicos: Servico[] = [
  {
    titulo: "Sites e landing pages",
    descricao:
      "Página rápida, bonita no celular e pronta para o cliente te encontrar e chamar no WhatsApp.",
    exemplo: {
      imagem: imagemSite,
      alt: "Landing page da hamburgueria Colono Burger",
      link: "https://colono-burger.vercel.app/",
    },
  },
  {
    titulo: "Atendente virtual com IA",
    descricao:
      "Responde dúvidas, passa preços e coleta pedidos no WhatsApp, até quando você não pode atender.",
    exemplo: {
      imagem: imagemAtendente,
      alt: "Conversa do atendente virtual no WhatsApp",
      link: "https://atendente-digital.onrender.com/simulador",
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
    <section id="servicos" className="scroll-mt-20 sm:scroll-mt-24 box-content mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-center">Quer melhorar o seu negócio?</h2>
      <p className="font-body text-text-secondary text-center mt-3">
        Faço soluções sob medida para pequenos negócios. Veja o que posso criar para você:
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {servicos.map((s) => (
          <div
            key={s.titulo}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:border-primary/50"
          >
            {s.exemplo && (
              <div className="relative aspect-[2/1] overflow-hidden">
                <img
                  src={s.exemplo.imagem}
                  alt={s.exemplo.alt}
                  width={800}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-surface/80 px-2.5 py-1 text-xs font-medium text-primary backdrop-blur">
                  <IconeOlho />
                  Exemplo clicável
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-xl font-semibold text-heading">{s.titulo}</h3>
              <p className="mt-2 font-body text-sm text-text-tertiary">{s.descricao}</p>
            </div>

            {s.exemplo && (
              <a
                href={s.exemplo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-t border-border px-5 py-3 text-sm font-medium text-primary after:absolute after:inset-0"
              >
                Ver exemplo
                <span aria-hidden="true">→</span>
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
