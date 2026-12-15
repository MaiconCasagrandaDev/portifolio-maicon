import { TextoQueAcende } from "./TextoQueAcende";
import { CartaoCodigo } from "./CartaoCodigo";

const paragrafos = [
    "Oi, eu sou o Maicon, de Bento Gonçalves (RS). Vim da indústria, onde passei mais de quatro anos. Foi lá que aprendi a me comunicar, me organizar e resolver problemas, e é isso que levo para o desenvolvimento.",
    "Construo interfaces com React e TypeScript e também desenvolvo APIs com Node.js, Express, Prisma e PostgreSQL, como nos meus projetos de agendamento e de atendimento pelo WhatsApp. Fiz ainda um jogo mobile em Flutter, em equipe, na faculdade. Também pratico Python e automações.",
];

export function Sobre() {
    return (
        <div className="box-content mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-heading text-balance">
                Sobre mim
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-[3fr_2fr] md:gap-16 items-start">
                {/* O "momento" do site: as palavras acendem conforme a rolagem */}
                <TextoQueAcende
                    paragrafos={paragrafos}
                    classeParagrafo="font-body text-base sm:text-lg text-text-secondary leading-relaxed text-pretty"
                />

                {/* Formação, experiência, stack e disponibilidade num cartão de código que se digita ao aparecer */}
                <CartaoCodigo />
            </div>
        </div>
    );
}
