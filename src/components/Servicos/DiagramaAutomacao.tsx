import { useState } from "react";
import { useCardAtivo } from "./useCardAtivo";

// TODO: provisório. Este diagrama ocupa o lugar de um projeto real de agenda/automação.

const saidas = [
  { y: 28, texto: "Aviso" },
  { y: 84, texto: "Lembrete" },
  { y: 140, texto: "Relatório" },
];

const caminhoEntrada = "M112 100H152";
const caminhoSaida = (y: number) => `M248 100C268 100 268 ${y + 16} 288 ${y + 16}`;

// Um pedido entra, a automação distribui. Pulsos de luz correm pelas linhas:
// uma vez quando o card aparece e em repetição enquanto o mouse está em cima.
export function DiagramaAutomacao() {
  const [rodada, setRodada] = useState(0);
  const [hover, setHover] = useState(false);

  const ref = useCardAtivo<SVGSVGElement>({
    aoAparecer: () => setRodada((r) => r + 1),
    aoEntrar: () => {
      setHover(true);
      setRodada((r) => r + 1);
    },
    aoSair: () => setHover(false),
  });

  // A chave "rodada" recria os pulsos, o que reinicia a animação do começo
  const classePulso = hover ? "pulso pulso-repetir" : "pulso";

  return (
    <svg
      ref={ref}
      viewBox="0 0 400 200"
      role="img"
      aria-label="Um novo pedido passa pela automação, que envia aviso, lembrete e relatório"
      className="h-full w-full font-body"
    >
      {/* Linhas */}
      <g className="fill-none stroke-border-alt" strokeWidth="1.5">
        <path d={caminhoEntrada} />
        {saidas.map((s) => (
          <path key={s.texto} d={caminhoSaida(s.y)} />
        ))}
      </g>

      {/* Pulsos: um traço curto que percorre cada linha */}
      {rodada > 0 && (
        <g key={rodada} className="fill-none stroke-primary" strokeWidth="3" strokeLinecap="round">
          <path d={caminhoEntrada} pathLength={100} className={`${classePulso} pulso-entrada`} />
          {saidas.map((s) => (
            <path key={s.texto} d={caminhoSaida(s.y)} pathLength={100} className={`${classePulso} pulso-saida`} />
          ))}
        </g>
      )}

      {/* Entrada */}
      <rect x="16" y="80" width="96" height="40" rx="4" className="fill-surface stroke-border-alt" />
      <text x="64" y="105" textAnchor="middle" fontSize="14" className="fill-heading">
        Novo pedido
      </text>

      {/* Automação, em destaque */}
      <rect x="152" y="74" width="96" height="52" rx="4" className="fill-primary/15 stroke-primary" />
      <text x="200" y="105" textAnchor="middle" fontSize="14" fontWeight="600" className="fill-heading">
        Automação
      </text>

      {/* Saídas */}
      {saidas.map((s) => (
        <g key={s.texto}>
          <rect x="288" y={s.y} width="96" height="32" rx="4" className="fill-surface stroke-border-alt" />
          <text x="336" y={s.y + 21} textAnchor="middle" fontSize="14" className="fill-text-secondary">
            {s.texto}
          </text>
        </g>
      ))}
    </svg>
  );
}
