// Estilo único dos botões do site: mesma altura, raio de 4px, hover que escurece e clique que afunda 1px
export const classeBotaoBase =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-btn border px-6 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:active:translate-y-0";

export const classeBotaoPrimario = `${classeBotaoBase} border-transparent bg-button text-white hover:bg-button-hover`;

export const classeBotaoSecundario = `${classeBotaoBase} border-border-alt text-heading hover:border-text-tertiary hover:bg-surface-alt`;

export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/5554996229897?text=${encodeURIComponent(mensagem)}`;
