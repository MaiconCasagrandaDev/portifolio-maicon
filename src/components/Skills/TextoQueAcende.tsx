import { Fragment, useEffect, useRef, type CSSProperties } from "react";

type Props = {
    paragrafos: string[];
    classeParagrafo?: string;
};

// Texto que começa apagado e acende palavra por palavra conforme a rolagem.
// Com "reduzir movimento" ligado, o CSS deixa tudo aceso e o efeito não roda.
export function TextoQueAcende({ paragrafos, classeParagrafo }: Props) {
    const ref = useRef<HTMLDivElement>(null);

    const palavrasPorParagrafo = paragrafos.map((p) => p.split(" "));
    const total = palavrasPorParagrafo.reduce((soma, palavras) => soma + palavras.length, 0);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let quadro = 0;
        function atualizar() {
            cancelAnimationFrame(quadro);
            quadro = requestAnimationFrame(() => {
                if (!el) return;
                const caixa = el.getBoundingClientRect();
                const altura = window.innerHeight;
                // 0 quando o topo do texto chega a 85% da tela; 1 quando o fim do texto sobe até 50%
                const inicio = altura * 0.85;
                const fim = altura * 0.5;
                const progresso = (inicio - caixa.top) / (caixa.height + inicio - fim);
                el.style.setProperty("--progresso", String(Math.min(1, Math.max(0, progresso))));
            });
        }

        atualizar();
        window.addEventListener("scroll", atualizar, { passive: true });
        window.addEventListener("resize", atualizar);
        return () => {
            cancelAnimationFrame(quadro);
            window.removeEventListener("scroll", atualizar);
            window.removeEventListener("resize", atualizar);
        };
    }, []);

    let indice = 0;

    return (
        <div ref={ref} className="space-y-4" style={{ "--total": total } as CSSProperties}>
            {palavrasPorParagrafo.map((palavras, p) => (
                <p key={p} className={classeParagrafo}>
                    {palavras.map((palavra, j) => {
                        const i = indice++;
                        return (
                            <Fragment key={j}>
                                <span className="palavra" style={{ "--i": i } as CSSProperties}>
                                    {palavra}
                                </span>{" "}
                            </Fragment>
                        );
                    })}
                </p>
            ))}
        </div>
    );
}
