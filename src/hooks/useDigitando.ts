import { useEffect, useState, useSyncExternalStore } from "react";

type Opcoes = {
  velocidadeDigitar?: number;
  velocidadeApagar?: number;
  pausaCompleta?: number;
  pausaApagado?: number;
};

const consultaMenosMovimento = "(prefers-reduced-motion: reduce)";

function assinarMenosMovimento(aoMudar: () => void) {
  const consulta = window.matchMedia(consultaMenosMovimento);
  consulta.addEventListener("change", aoMudar);
  return () => consulta.removeEventListener("change", aoMudar);
}

function querMenosMovimento() {
  return window.matchMedia(consultaMenosMovimento).matches;
}

export function useDigitando(
  frases: string[],
  {
    velocidadeDigitar = 90,
    velocidadeApagar = 45,
    pausaCompleta = 1800,
    pausaApagado = 400,
  }: Opcoes = {},
) {
  const menosMovimento = useSyncExternalStore(assinarMenosMovimento, querMenosMovimento);
  const [indiceFrase, setIndiceFrase] = useState(0);
  // Começa com a primeira frase inteira: quem chega lê a frase completa antes de ela apagar
  const [tamanho, setTamanho] = useState(() => frases[0].length);
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    // Com "reduzir movimento" ligado no sistema, não anima
    if (menosMovimento) return;

    const frase = frases[indiceFrase];
    let atraso: number;
    let proximoPasso: () => void;

    if (!apagando && tamanho < frase.length) {
      atraso = velocidadeDigitar;
      proximoPasso = () => setTamanho(tamanho + 1);
    } else if (!apagando) {
      atraso = pausaCompleta;
      proximoPasso = () => setApagando(true);
    } else if (tamanho > 0) {
      atraso = velocidadeApagar;
      proximoPasso = () => setTamanho(tamanho - 1);
    } else {
      atraso = pausaApagado;
      proximoPasso = () => {
        setApagando(false);
        setIndiceFrase((indiceFrase + 1) % frases.length);
      };
    }

    const timer = setTimeout(proximoPasso, atraso);
    return () => clearTimeout(timer);
  }, [
    menosMovimento,
    frases,
    indiceFrase,
    tamanho,
    apagando,
    velocidadeDigitar,
    velocidadeApagar,
    pausaCompleta,
    pausaApagado,
  ]);

  // Sem animação: mostra a primeira frase inteira, parada
  if (menosMovimento) return frases[0];

  return frases[indiceFrase].slice(0, tamanho);
}
