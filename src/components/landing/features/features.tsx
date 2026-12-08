"use client";

import {
  Blocks,
  Type,
  Image as ImageIcon,
  Globe2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import * as S from "./styles";

const features = [
  {
    icon: Blocks,
    title: "Editor visual por blocos",
    text: "Monte páginas arrastando blocos prontos: hero, recursos, galeria, CTA e mais. Sem código.",
    bg: "#eef0ff",
    fg: "#4f46e5",
  },
  {
    icon: Type,
    title: "Editor de texto rico",
    text: "Formate títulos, listas, negrito e links com um editor de texto moderno e direto ao ponto.",
    bg: "#e6f6fe",
    fg: "#0ea5e9",
  },
  {
    icon: ImageIcon,
    title: "Carregador de textos e mídia",
    text: "Importe arquivos .txt e .md, cole conteúdo e organize imagens em um único lugar.",
    bg: "#e8f7ee",
    fg: "#16a34a",
  },
  {
    icon: Globe2,
    title: "Multi-tenant por padrão",
    text: "Cada equipe tem seu próprio workspace, sites e permissões — totalmente isolados.",
    bg: "#fdf3e3",
    fg: "#d97706",
  },
  {
    icon: ShieldCheck,
    title: "Publicação segura",
    text: "Publique com um clique e mantenha versões de rascunho. Você no controle total.",
    bg: "#fdeaea",
    fg: "#dc2626",
  },
  {
    icon: Zap,
    title: "Rápido e responsivo",
    text: "Sites que carregam rápido e ficam perfeitos em qualquer tela, do mobile ao desktop.",
    bg: "#f5f0ff",
    fg: "#7c3aed",
  },
];

export default function Features() {
  return (
    <S.Section id="recursos">
      <S.Inner>
        <S.Head>
          <S.Kicker>Recursos</S.Kicker>
          <S.Title>Tudo o que você precisa para publicar</S.Title>
          <S.Subtitle>
            Do primeiro bloco ao site publicado, o GenSite cuida do design e da
            estrutura para você focar no conteúdo.
          </S.Subtitle>
        </S.Head>

        <S.Grid>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <S.Card key={f.title}>
                <S.IconBox $bg={f.bg} $fg={f.fg}>
                  <Icon size={22} />
                </S.IconBox>
                <S.CardTitle>{f.title}</S.CardTitle>
                <S.CardText>{f.text}</S.CardText>
              </S.Card>
            );
          })}
        </S.Grid>
      </S.Inner>
    </S.Section>
  );
}
