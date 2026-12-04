import type { PointerEvent } from "react";

// Passa a posição do mouse para o CSS da luz (.spotlight em globals.css), sem re-renderizar o React.
// Uso: <article className="spotlight ..." onPointerMove={seguirMouse}>
export function seguirMouse(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const card = e.currentTarget;
  const caixa = card.getBoundingClientRect();
  card.style.setProperty("--x", `${e.clientX - caixa.left}px`);
  card.style.setProperty("--y", `${e.clientY - caixa.top}px`);
}
