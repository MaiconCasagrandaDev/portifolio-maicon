// "Local" saiu daqui: a cidade já aparece no hero e no rodapé
const fatos = [
    { rotulo: "Formação", valor: "Análise e Desenvolvimento de Sistemas, UCS" },
    { rotulo: "Experiência", valor: "Mais de 4 anos na indústria antes da programação" },
    { rotulo: "Disponibilidade", valor: "Aberto a oportunidades na área de TI e a novos projetos" },
];

export function Sobre() {
    return (
        <div className="box-content mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">
                Sobre mim
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-[3fr_2fr] md:gap-16 items-start">
                <div className="space-y-4">
                    <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed text-pretty">
                        Oi, eu sou o Maicon, de Bento Gonçalves (RS). Vim da indústria, onde
                        passei mais de quatro anos. Foi lá que aprendi a me comunicar, me organizar e
                        resolver problemas, e é isso que levo para o desenvolvimento.
                    </p>

                    <p className="font-body text-base sm:text-lg text-text-secondary leading-relaxed text-pretty">
                        Construo interfaces com React e TypeScript e também desenvolvo APIs com
                        Node.js, Express, Prisma e PostgreSQL, como nos meus projetos de
                        agendamento e de atendimento pelo WhatsApp. Fiz ainda um jogo mobile em
                        Flutter, em equipe, na faculdade. Também pratico Python e automações.
                    </p>
                </div>

                {/* Fatos em lista simples, separados por linhas finas, sem caixas */}
                <dl className="divide-y divide-border border-y border-border">
                    {fatos.map((fato) => (
                        <div key={fato.rotulo} className="py-4">
                            <dt className="font-body text-sm text-text-tertiary">{fato.rotulo}</dt>
                            <dd className="mt-1 font-body text-base text-heading">{fato.valor}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}
