import { useEffect, useRef } from "react";

type Eventos = {
  aoAparecer?: () => void;
  aoEntrar?: () => void;
  aoSair?: () => void;
};

// Avisa quando o visual aparece na tela (uma vez) e quando o mouse entra ou sai do card que o contém.
// O hover é lido no <article> inteiro, porque o link do card cobre tudo por cima.
export function useCardAtivo<T extends HTMLElement | SVGSVGElement>(eventos: Eventos) {
  const ref = useRef<T>(null);
  const eventosRef = useRef(eventos);

  // Mantém sempre as funções mais recentes, sem reinstalar os observadores
  useEffect(() => {
    eventosRef.current = eventos;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          eventosRef.current.aoAparecer?.();
          observador.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observador.observe(el);

    const card = el.closest("article") ?? el;
    const entrar = () => eventosRef.current.aoEntrar?.();
    const sair = () => eventosRef.current.aoSair?.();
    card.addEventListener("mouseenter", entrar);
    card.addEventListener("mouseleave", sair);

    return () => {
      observador.disconnect();
      card.removeEventListener("mouseenter", entrar);
      card.removeEventListener("mouseleave", sair);
    };
  }, []);

  return ref;
}

export function querMenosMovimento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
