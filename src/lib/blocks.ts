import type { BlockType } from "./types";

export const BLOCK_ORDER: BlockType[] = [
  "hero",
  "text",
  "features",
  "gallery",
  "cta",
  "quote",
  "image",
  "divider",
  "spacer",
];

export const BLOCK_LABELS: Record<BlockType, string> = {
  hero: "Hero",
  text: "Texto",
  image: "Imagem",
  features: "Recursos",
  cta: "Chamada (CTA)",
  gallery: "Galeria",
  quote: "Citação",
  divider: "Divisor",
  spacer: "Espaçador",
};

export const BLOCK_DESCRIPTIONS: Record<BlockType, string> = {
  hero: "Cabeçalho com título e botão",
  text: "Bloco de texto formatado",
  image: "Imagem com legenda",
  features: "Grade de benefícios",
  cta: "Faixa de chamada para ação",
  gallery: "Grade de imagens",
  quote: "Depoimento ou citação",
  divider: "Linha divisória",
  spacer: "Espaço vertical",
};
