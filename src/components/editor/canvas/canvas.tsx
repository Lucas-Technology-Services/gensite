"use client";

import { ArrowUp, ArrowDown, Trash2, MousePointerClick } from "lucide-react";
import type { Block } from "@/lib/types";
import { BLOCK_LABELS } from "@/lib/blocks";
import BlockRenderer from "@/components/site/blockRenderer/blockRenderer";
import type { Device } from "@/components/editor/topbar/topbar";
import * as S from "./styles";

export default function Canvas({
  blocks,
  selectedId,
  device,
  siteUrl,
  primary,
  accent,
  onSelect,
  onRemove,
  onMove,
}: {
  blocks: Block[];
  selectedId: string | null;
  device: Device;
  siteUrl: string;
  primary: string;
  accent: string;
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, dir: "up" | "down") => void;
}) {
  return (
    <S.Area>
      <S.Frame $device={device}>
        <S.BrowserBar>
          <S.Dot $c="#f87171" />
          <S.Dot $c="#fbbf24" />
          <S.Dot $c="#34d399" />
          <S.Url>{siteUrl}</S.Url>
        </S.BrowserBar>
        <S.Surface>
          {blocks.length === 0 ? (
            <S.Empty>
              <MousePointerClick size={30} color="#8a93a6" />
              <S.EmptyTitle>Página vazia</S.EmptyTitle>
              <S.EmptyText>
                Adicione blocos pelo painel à esquerda para montar sua página.
              </S.EmptyText>
            </S.Empty>
          ) : (
            blocks.map((block, index) => {
              const selected = block.id === selectedId;
              return (
                <S.BlockWrap
                  key={block.id}
                  $selected={selected}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onSelect(block.id);
                  }}
                >
                  {selected && (
                    <>
                      <S.BlockBadge>{BLOCK_LABELS[block.type]}</S.BlockBadge>
                      <S.Controls $visible onClick={(e) => e.stopPropagation()}>
                        <S.CtrlBtn
                          onClick={() => onMove(block.id, "up")}
                          disabled={index === 0}
                          aria-label="Mover para cima"
                        >
                          <ArrowUp size={14} />
                        </S.CtrlBtn>
                        <S.CtrlBtn
                          onClick={() => onMove(block.id, "down")}
                          disabled={index === blocks.length - 1}
                          aria-label="Mover para baixo"
                        >
                          <ArrowDown size={14} />
                        </S.CtrlBtn>
                        <S.CtrlBtn
                          onClick={() => onRemove(block.id)}
                          aria-label="Remover bloco"
                        >
                          <Trash2 size={14} />
                        </S.CtrlBtn>
                      </S.Controls>
                    </>
                  )}
                  <BlockRenderer block={block} primary={primary} accent={accent} />
                </S.BlockWrap>
              );
            })
          )}
        </S.Surface>
      </S.Frame>
    </S.Area>
  );
}
