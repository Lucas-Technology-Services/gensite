"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  Heading2,
  List,
  Link2,
  Plus,
  Trash2,
  MousePointerClick,
  FileText,
  Palette,
  Layout,
  Code,
  Zap,
  Shield,
  Activity,
  Globe,
  Star,
  Heart,
  Check,
  type LucideIcon,
} from "lucide-react";
import type { Block } from "@/lib/types";
import { BLOCK_LABELS } from "@/lib/blocks";
import { useStore } from "@/lib/store";
import Modal from "@/components/shared/modal/modal";
import {
  Field,
  Label,
  Input,
  Textarea,
  Select,
  Hint,
} from "@/components/admin/ui/styles";
import * as S from "./styles";

const ICON_OPTIONS: { name: string; icon: LucideIcon }[] = [
  { name: "palette", icon: Palette },
  { name: "layout", icon: Layout },
  { name: "code", icon: Code },
  { name: "zap", icon: Zap },
  { name: "shield", icon: Shield },
  { name: "activity", icon: Activity },
  { name: "globe", icon: Globe },
  { name: "star", icon: Star },
  { name: "heart", icon: Heart },
  { name: "check", icon: Check },
];

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function toHtml(text: string) {
  const v = text || "";
  if (v.includes("<")) return v;
  return v
    .split(/\n{2,}/)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
}

function RichText({
  initial,
  onChange,
}: {
  initial: string;
  onChange: (html: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.innerHTML = toHtml(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sync = () => {
    if (ref.current) onChange(ref.current.innerHTML);
  };

  const exec = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    sync();
  };

  const onLink = () => {
    const url = window.prompt("URL do link:", "https://");
    if (url) exec("createLink", url);
  };

  return (
    <div>
      <S.Toolbar>
        <S.ToolBtn
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("bold")}
          title="Negrito"
        >
          <Bold size={14} />
        </S.ToolBtn>
        <S.ToolBtn
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("italic")}
          title="Itálico"
        >
          <Italic size={14} />
        </S.ToolBtn>
        <S.ToolBtn
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("underline")}
          title="Sublinhado"
        >
          <Underline size={14} />
        </S.ToolBtn>
        <S.ToolBtn
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("formatBlock", "<h2>")}
          title="Título"
        >
          <Heading2 size={14} />
        </S.ToolBtn>
        <S.ToolBtn
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => exec("insertUnorderedList")}
          title="Lista"
        >
          <List size={14} />
        </S.ToolBtn>
        <S.ToolBtn
          onMouseDown={(e) => e.preventDefault()}
          onClick={onLink}
          title="Link"
        >
          <Link2 size={14} />
        </S.ToolBtn>
      </S.Toolbar>
      <S.RichArea
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={sync}
      />
    </div>
  );
}

export default function PropertiesPanel({
  block,
  primary,
  onUpdate,
}: {
  block: Block | null;
  primary: string;
  onUpdate: (patch: Record<string, any>) => void;
}) {
  const { textAssets, activeTenantId } = useStore();
  const [loaderOpen, setLoaderOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  if (!block) {
    return (
      <S.Panel>
        <S.Head>
          <S.HeadTitle>Propriedades</S.HeadTitle>
        </S.Head>
        <S.EmptyState>
          <MousePointerClick size={26} color="#8a93a6" />
          <S.EmptyTitle>Nenhum bloco selecionado</S.EmptyTitle>
          <S.EmptyText>
            Selecione um bloco no canvas para editar suas propriedades.
          </S.EmptyText>
        </S.EmptyState>
      </S.Panel>
    );
  }

  const p = block.props || {};
  const set = (patch: Record<string, any>) => onUpdate(patch);

  const texts = textAssets.filter((t) => t.tenantId === activeTenantId);

  return (
    <S.Panel>
      <S.Head>
        <S.HeadTitle>Propriedades</S.HeadTitle>
        <S.TypeBadge>{BLOCK_LABELS[block.type]}</S.TypeBadge>
      </S.Head>

      <S.Body>
        {block.type === "hero" && (
          <>
            <Field>
              <Label>Chamada superior</Label>
              <Input
                value={p.eyebrow || ""}
                onChange={(e) => set({ eyebrow: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Título</Label>
              <Input
                value={p.title || ""}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Subtítulo</Label>
              <Textarea
                value={p.subtitle || ""}
                onChange={(e) => set({ subtitle: e.target.value })}
                style={{ minHeight: 90 }}
              />
            </Field>
            <Field>
              <Label>Texto do botão</Label>
              <Input
                value={p.ctaLabel || ""}
                onChange={(e) => set({ ctaLabel: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Link do botão</Label>
              <Input
                value={p.ctaHref || ""}
                onChange={(e) => set({ ctaHref: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Imagem (URL)</Label>
              <Input
                value={p.image || ""}
                onChange={(e) => set({ image: e.target.value })}
                placeholder="https://..."
              />
              <Hint>Deixe vazio para usar um fundo gradiente.</Hint>
            </Field>
          </>
        )}

        {block.type === "text" && (
          <>
            <Field>
              <Label>Título</Label>
              <Input
                value={p.title || ""}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Conteúdo</Label>
              <RichText
                key={`${block.id}:${reloadKey}`}
                initial={p.body || ""}
                onChange={(html) => set({ body: html })}
              />
            </Field>
            <Field>
              <Label>Alinhamento</Label>
              <Select
                value={p.align || "left"}
                onChange={(e) => set({ align: e.target.value })}
              >
                <option value="left">Esquerda</option>
                <option value="center">Centro</option>
                <option value="right">Direita</option>
              </Select>
            </Field>
            <S.AddBtn type="button" onClick={() => setLoaderOpen(true)}>
              <FileText size={15} /> Carregar texto da biblioteca
            </S.AddBtn>
          </>
        )}

        {block.type === "image" && (
          <>
            <Field>
              <Label>URL da imagem</Label>
              <Input
                value={p.src || ""}
                onChange={(e) => set({ src: e.target.value })}
                placeholder="https://..."
              />
            </Field>
            <Field>
              <Label>Texto alternativo</Label>
              <Input
                value={p.alt || ""}
                onChange={(e) => set({ alt: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Legenda</Label>
              <Input
                value={p.caption || ""}
                onChange={(e) => set({ caption: e.target.value })}
              />
            </Field>
          </>
        )}

        {block.type === "features" && (
          <>
            <Field>
              <Label>Título</Label>
              <Input
                value={p.title || ""}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Subtítulo</Label>
              <Input
                value={p.subtitle || ""}
                onChange={(e) => set({ subtitle: e.target.value })}
              />
            </Field>
            <S.ListSection>
              <S.ListLabel>Itens</S.ListLabel>
              {(p.items || []).map((item: any, i: number) => {
                const updateItem = (patch: Record<string, any>) => {
                  const items = (p.items || []).map((it: any, idx: number) =>
                    idx === i ? { ...it, ...patch } : it
                  );
                  set({ items });
                };
                return (
                  <S.ListItem key={i}>
                    <S.ListItemHead>
                      <S.ListItemIndex>Item {i + 1}</S.ListItemIndex>
                      <S.RemoveBtn
                        type="button"
                        onClick={() =>
                          set({
                            items: (p.items || []).filter(
                              (_: any, idx: number) => idx !== i
                            ),
                          })
                        }
                        aria-label="Remover item"
                      >
                        <Trash2 size={13} />
                      </S.RemoveBtn>
                    </S.ListItemHead>
                    <S.IconGrid>
                      {ICON_OPTIONS.map(({ name, icon: Icon }) => (
                        <S.IconChoice
                          key={name}
                          type="button"
                          $active={(item.icon || "zap") === name}
                          onClick={() => updateItem({ icon: name })}
                          title={name}
                        >
                          <Icon size={14} />
                        </S.IconChoice>
                      ))}
                    </S.IconGrid>
                    <Input
                      placeholder="Título do item"
                      value={item.title || ""}
                      onChange={(e) => updateItem({ title: e.target.value })}
                    />
                    <Textarea
                      placeholder="Descrição"
                      value={item.text || ""}
                      onChange={(e) => updateItem({ text: e.target.value })}
                      style={{ minHeight: 64 }}
                    />
                  </S.ListItem>
                );
              })}
              <S.AddBtn
                type="button"
                onClick={() =>
                  set({
                    items: [
                      ...(p.items || []),
                      { icon: "zap", title: "Novo item", text: "Descrição." },
                    ],
                  })
                }
              >
                <Plus size={15} /> Adicionar item
              </S.AddBtn>
            </S.ListSection>
          </>
        )}

        {block.type === "cta" && (
          <>
            <Field>
              <Label>Título</Label>
              <Input
                value={p.title || ""}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Subtítulo</Label>
              <Textarea
                value={p.subtitle || ""}
                onChange={(e) => set({ subtitle: e.target.value })}
                style={{ minHeight: 70 }}
              />
            </Field>
            <Field>
              <Label>Texto do botão</Label>
              <Input
                value={p.ctaLabel || ""}
                onChange={(e) => set({ ctaLabel: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Link do botão</Label>
              <Input
                value={p.ctaHref || ""}
                onChange={(e) => set({ ctaHref: e.target.value })}
              />
            </Field>
          </>
        )}

        {block.type === "gallery" && (
          <>
            <Field>
              <Label>Título</Label>
              <Input
                value={p.title || ""}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <S.ListSection>
              <S.ListLabel>Imagens</S.ListLabel>
              {(p.images || []).map((img: any, i: number) => {
                const updateImg = (patch: Record<string, any>) => {
                  const images = (p.images || []).map((it: any, idx: number) =>
                    idx === i ? { ...it, ...patch } : it
                  );
                  set({ images });
                };
                return (
                  <S.ListItem key={i}>
                    <S.ListItemHead>
                      <S.ListItemIndex>Imagem {i + 1}</S.ListItemIndex>
                      <S.RemoveBtn
                        type="button"
                        onClick={() =>
                          set({
                            images: (p.images || []).filter(
                              (_: any, idx: number) => idx !== i
                            ),
                          })
                        }
                        aria-label="Remover imagem"
                      >
                        <Trash2 size={13} />
                      </S.RemoveBtn>
                    </S.ListItemHead>
                    <Input
                      placeholder="URL da imagem"
                      value={img.src || ""}
                      onChange={(e) => updateImg({ src: e.target.value })}
                    />
                    <Input
                      placeholder="Texto alternativo"
                      value={img.alt || ""}
                      onChange={(e) => updateImg({ alt: e.target.value })}
                    />
                  </S.ListItem>
                );
              })}
              <S.AddBtn
                type="button"
                onClick={() =>
                  set({
                    images: [...(p.images || []), { src: "", alt: "" }],
                  })
                }
              >
                <Plus size={15} /> Adicionar imagem
              </S.AddBtn>
            </S.ListSection>
          </>
        )}

        {block.type === "quote" && (
          <>
            <Field>
              <Label>Citação</Label>
              <Textarea
                value={p.text || ""}
                onChange={(e) => set({ text: e.target.value })}
                style={{ minHeight: 90 }}
              />
            </Field>
            <Field>
              <Label>Autor</Label>
              <Input
                value={p.author || ""}
                onChange={(e) => set({ author: e.target.value })}
              />
            </Field>
          </>
        )}

        {block.type === "divider" && (
          <S.Note>
            Este bloco apenas desenha uma linha divisória entre seções.
          </S.Note>
        )}

        {block.type === "spacer" && (
          <>
            <Field>
              <Label>Altura (px)</Label>
              <Input
                type="number"
                min={8}
                max={200}
                value={Number(p.height) || 40}
                onChange={(e) => set({ height: Number(e.target.value) })}
              />
            </Field>
            <S.Note>Ajuste o espaço vertical entre os blocos.</S.Note>
          </>
        )}
      </S.Body>

      <Modal
        open={loaderOpen}
        onClose={() => setLoaderOpen(false)}
        title="Carregar texto"
        description="Escolha um texto da biblioteca do workspace."
      >
        {texts.length === 0 ? (
          <S.Note>
            Nenhum texto na biblioteca. Adicione textos em "Textos & Mídia".
          </S.Note>
        ) : (
          <S.ModalList>
            {texts.map((asset) => (
              <S.LoaderBtn
                key={asset.id}
                type="button"
                onClick={() => {
                  set({ body: toHtml(asset.content) });
                  setReloadKey((k) => k + 1);
                  setLoaderOpen(false);
                }}
              >
                <FileText size={18} color={primary} />
                <S.LoaderMeta>
                  <S.LoaderName>{asset.name}</S.LoaderName>
                  <S.LoaderPreview>
                    {asset.content.slice(0, 60) || "(vazio)"}
                  </S.LoaderPreview>
                </S.LoaderMeta>
              </S.LoaderBtn>
            ))}
          </S.ModalList>
        )}
      </Modal>
    </S.Panel>
  );
}
