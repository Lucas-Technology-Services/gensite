"use client";

import {
  LayoutTemplate,
  Type,
  Image as ImageIcon,
  Sparkles,
  Megaphone,
  Images,
  Quote,
  Minus,
  MoveVertical,
  ArrowUp,
  ArrowDown,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import type { Block, BlockType } from "@/lib/types";
import { BLOCK_LABELS, BLOCK_ORDER } from "@/lib/blocks";
import * as S from "./styles";

export const BLOCK_ICONS: Record<BlockType, LucideIcon> = {
  hero: LayoutTemplate,
  text: Type,
  image: ImageIcon,
  features: Sparkles,
  cta: Megaphone,
  gallery: Images,
  quote: Quote,
  divider: Minus,
  spacer: MoveVertical,
};

export default function BlockLibrary({
  blocks,
  selectedId,
  onAdd,
  onSelect,
  onRemove,
  onMove,
}: {
  blocks: Block[];
  selectedId: string | null;
  onAdd: (type: BlockType) => void;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, dir: "up" | "down") => void;
}) {
  return (
    <S.Panel>
      <S.Scroll>
        <S.SectionLabel>Adicionar bloco</S.SectionLabel>
        <S.Palette>
          {BLOCK_ORDER.map((type) => {
            const Icon = BLOCK_ICONS[type];
            return (
              <S.PaletteBtn key={type} onClick={() => onAdd(type)}>
                <S.PaletteIcon>
                  <Icon size={18} />
                </S.PaletteIcon>
                <S.PaletteLabel>{BLOCK_LABELS[type]}</S.PaletteLabel>
              </S.PaletteBtn>
            );
          })}
        </S.Palette>

        <S.SectionLabel>Estrutura da página</S.SectionLabel>
        {blocks.length === 0 ? (
          <S.EmptyHint>
            Nenhum bloco ainda. Adicione um bloco acima para começar.
          </S.EmptyHint>
        ) : (
          <S.BlocksList>
            {blocks.map((block, index) => {
              const Icon = BLOCK_ICONS[block.type];
              const active = block.id === selectedId;
              return (
                <S.BlockRow
                  key={block.id}
                  $active={active}
                  onClick={() => onSelect(block.id)}
                >
                  <S.RowIcon $active={active}>
                    <Icon size={15} />
                  </S.RowIcon>
                  <S.RowLabel $active={active}>
                    {BLOCK_LABELS[block.type]}
                  </S.RowLabel>
                  <S.RowBtns onClick={(e) => e.stopPropagation()}>
                    <S.RowBtn
                      onClick={() => onMove(block.id, "up")}
                      disabled={index === 0}
                      aria-label="Mover para cima"
                    >
                      <ArrowUp size={13} />
                    </S.RowBtn>
                    <S.RowBtn
                      onClick={() => onMove(block.id, "down")}
                      disabled={index === blocks.length - 1}
                      aria-label="Mover para baixo"
                    >
                      <ArrowDown size={13} />
                    </S.RowBtn>
                    <S.RowBtn
                      onClick={() => onRemove(block.id)}
                      aria-label="Remover bloco"
                    >
                      <Trash2 size={13} />
                    </S.RowBtn>
                  </S.RowBtns>
                </S.BlockRow>
              );
            })}
          </S.BlocksList>
        )}
      </S.Scroll>
    </S.Panel>
  );
}
