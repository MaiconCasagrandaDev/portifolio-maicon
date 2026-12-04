// Estilo único dos botões do site: raio de 4px, hover que escurece e clique que afunda 1px
const classeBotaoComum =
  "group inline-flex items-center justify-center gap-2 rounded-btn border font-semibold transition-[background-color,border-color,transform] duration-150 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:active:translate-y-0";

const primario = "border-transparent bg-button text-white hover:bg-button-hover";
const secundario = "border-border-alt text-heading hover:border-text-tertiary hover:bg-surface-alt";

// Tamanho normal (48px): hero e chamadas
export const classeBotaoBase = `${classeBotaoComum} h-12 px-6 text-sm`;
export const classeBotaoPrimario = `${classeBotaoBase} ${primario}`;
export const classeBotaoSecundario = `${classeBotaoBase} ${secundario}`;

// Tamanho pequeno (40px): botões dentro de cards
const classeBotaoPequeno = `${classeBotaoComum} h-10 px-4 text-sm`;
export const classeBotaoPequenoPrimario = `${classeBotaoPequeno} ${primario}`;
export const classeBotaoPequenoSecundario = `${classeBotaoPequeno} ${secundario}`;

export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/5554996229897?text=${encodeURIComponent(mensagem)}`;
