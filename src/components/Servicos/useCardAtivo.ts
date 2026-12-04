import { useEffect, useRef } from "react";

type Eventos = {
  aoAparecer?: () => void;
  aoSumir?: () => void;
};

// Avisa toda vez que o visual entra ou sai da tela.
export function useCardAtivo<T extends HTMLElement | SVGSVGElement>(eventos: Eventos) {
  const ref = useRef<T>(null);
  const eventosRef = useRef(eventos);

  // Mantém sempre as funções mais recentes, sem reinstalar o observador
  useEffect(() => {
    eventosRef.current = eventos;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) eventosRef.current.aoAparecer?.();
        else eventosRef.current.aoSumir?.();
      },
      { threshold: 0.3 },
    );
    observador.observe(el);

    return () => observador.disconnect();
  }, []);

  return ref;
}
