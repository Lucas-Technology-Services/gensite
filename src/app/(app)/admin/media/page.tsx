"use client";

import { useRef, useState } from "react";
import {
  FileText,
  Upload,
  Plus,
  Copy,
  Trash2,
  Image as ImageIcon,
  File as FileIcon,
  Type,
  ImagePlus,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatBytes, formatDate } from "@/lib/utils";
import type { MediaAsset, TextAsset } from "@/lib/types";
import PageHeader from "@/components/admin/pageHeader/pageHeader";
import Modal from "@/components/shared/modal/modal";
import {
  PrimaryBtn,
  GhostBtn,
  DangerBtn,
  IconBtn,
  Badge,
  Field,
  Label,
  Input,
  Textarea,
  Empty,
  EmptyIcon,
  EmptyTitle,
  EmptyText,
} from "@/components/admin/ui/styles";
import * as S from "./styles";

export default function MediaPage() {
  const {
    activeTenantId,
    textAssets,
    media,
    addTextAsset,
    deleteTextAsset,
    addMedia,
    deleteMedia,
    notify,
  } = useStore();

  const texts = textAssets.filter((t) => t.tenantId === activeTenantId);
  const files = media.filter((m) => m.tenantId === activeTenantId);

  const [tab, setTab] = useState<"texts" | "media">("texts");

  const [textOpen, setTextOpen] = useState(false);
  const [textForm, setTextForm] = useState({ name: "", content: "" });
  const [deleteText, setDeleteText] = useState<TextAsset | null>(null);
  const [deleteFile, setDeleteFile] = useState<MediaAsset | null>(null);

  const mediaInput = useRef<HTMLInputElement>(null);

  const resetTextForm = () => setTextForm({ name: "", content: "" });

  const openNewText = () => {
    resetTextForm();
    setTextOpen(true);
  };

  const handleTextFile = (file?: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setTextForm({ name: file.name, content: String(reader.result || "") });
      notify(`Arquivo "${file.name}" carregado`, "info");
    };
    reader.readAsText(file);
  };

  const saveText = (e: React.FormEvent) => {
    e.preventDefault();
    const name = textForm.name.trim();
    if (!name) return;
    addTextAsset(name, textForm.content);
    notify(`Texto "${name}" salvo`);
    resetTextForm();
    setTextOpen(false);
  };

  const copyText = async (asset: TextAsset) => {
    try {
      await navigator.clipboard.writeText(asset.content);
      notify("Texto copiado", "info");
    } catch {
      notify("Não foi possível copiar", "error");
    }
  };

  const confirmDeleteText = () => {
    if (!deleteText) return;
    deleteTextAsset(deleteText.id);
    notify(`Texto "${deleteText.name}" removido`, "info");
    setDeleteText(null);
  };

  const handleMediaFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    Array.from(fileList).forEach((file) => {
      const isImage = file.type.startsWith("image/");
      if (isImage) {
        const reader = new FileReader();
        reader.onload = () => {
          addMedia({
            name: file.name,
            kind: "image",
            size: file.size,
            url: String(reader.result || ""),
          });
          notify(`"${file.name}" enviado`);
        };
        reader.readAsDataURL(file);
      } else {
        addMedia({
          name: file.name,
          kind: "file",
          size: file.size,
          url: "",
        });
        notify(`"${file.name}" enviado`);
      }
    });
    if (mediaInput.current) mediaInput.current.value = "";
  };

  const confirmDeleteFile = () => {
    if (!deleteFile) return;
    deleteMedia(deleteFile.id);
    notify(`"${deleteFile.name}" removido`, "info");
    setDeleteFile(null);
  };

  return (
    <>
      <PageHeader
        title="Textos & Mídia"
        subtitle="Biblioteca de textos e arquivos do workspace."
      />

      <S.Toolbar>
        <S.Tabs>
          <S.Tab $active={tab === "texts"} onClick={() => setTab("texts")}>
            <Type size={15} /> Textos ({texts.length})
          </S.Tab>
          <S.Tab $active={tab === "media"} onClick={() => setTab("media")}>
            <ImageIcon size={15} /> Mídia ({files.length})
          </S.Tab>
        </S.Tabs>

        {tab === "texts" ? (
          <PrimaryBtn onClick={openNewText}>
            <Plus size={16} /> Carregar texto
          </PrimaryBtn>
        ) : (
          <>
            <input
              ref={mediaInput}
              type="file"
              multiple
              accept="image/*,application/pdf,.doc,.docx,.txt"
              style={{ display: "none" }}
              onChange={(e) => handleMediaFiles(e.target.files)}
            />
            <PrimaryBtn onClick={() => mediaInput.current?.click()}>
              <Upload size={16} /> Enviar mídia
            </PrimaryBtn>
          </>
        )}
      </S.Toolbar>

      {tab === "texts" && (
        <>
          {texts.length === 0 ? (
            <Empty>
              <EmptyIcon>
                <Type size={24} />
              </EmptyIcon>
              <EmptyTitle>Nenhum texto ainda</EmptyTitle>
              <EmptyText>
                Carregue arquivos .txt ou .md, ou escreva um texto novo para usar
                nas suas páginas.
              </EmptyText>
              <PrimaryBtn onClick={openNewText}>
                <Plus size={16} /> Carregar texto
              </PrimaryBtn>
            </Empty>
          ) : (
            <S.TextGrid>
              {texts.map((asset) => (
                <S.TextCard key={asset.id}>
                  <S.TextTop>
                    <S.TextIcon>
                      <FileText size={18} />
                    </S.TextIcon>
                    <div style={{ minWidth: 0 }}>
                      <S.TextName>{asset.name}</S.TextName>
                      <S.TextDate>{formatDate(asset.createdAt)}</S.TextDate>
                    </div>
                  </S.TextTop>
                  <S.TextPreview>{asset.content || "(vazio)"}</S.TextPreview>
                  <S.TextFooter>
                    <GhostBtn
                      onClick={() => copyText(asset)}
                      style={{ height: 34, padding: "0 12px" }}
                    >
                      <Copy size={14} /> Copiar
                    </GhostBtn>
                    <div style={{ marginLeft: "auto" }}>
                      <IconBtn
                        onClick={() => setDeleteText(asset)}
                        aria-label="Excluir texto"
                      >
                        <Trash2 size={16} />
                      </IconBtn>
                    </div>
                  </S.TextFooter>
                </S.TextCard>
              ))}
            </S.TextGrid>
          )}
        </>
      )}

      {tab === "media" && (
        <>
          {files.length === 0 ? (
            <Empty>
              <EmptyIcon>
                <ImagePlus size={24} />
              </EmptyIcon>
              <EmptyTitle>Nenhum arquivo ainda</EmptyTitle>
              <EmptyText>
                Envie imagens e documentos para usar nos blocos dos seus sites.
              </EmptyText>
              <PrimaryBtn onClick={() => mediaInput.current?.click()}>
                <Upload size={16} /> Enviar mídia
              </PrimaryBtn>
            </Empty>
          ) : (
            <S.MediaGrid>
              {files.map((asset) => (
                <S.MediaCard key={asset.id}>
                  <S.Thumb>
                    {asset.kind === "image" && asset.url ? (
                      <img src={asset.url} alt={asset.name} />
                    ) : asset.kind === "image" ? (
                      <ImageIcon size={28} color="#8a93a6" />
                    ) : (
                      <FileIcon size={28} color="#8a93a6" />
                    )}
                  </S.Thumb>
                  <S.MediaBody>
                    <S.MediaName>{asset.name}</S.MediaName>
                    <S.MediaMeta>
                      <span>{formatBytes(asset.size)}</span>
                      <IconBtn
                        onClick={() => setDeleteFile(asset)}
                        aria-label="Excluir arquivo"
                      >
                        <Trash2 size={14} />
                      </IconBtn>
                    </S.MediaMeta>
                  </S.MediaBody>
                </S.MediaCard>
              ))}
            </S.MediaGrid>
          )}
        </>
      )}

      <Modal
        open={textOpen}
        onClose={() => setTextOpen(false)}
        title="Carregar texto"
        description="Importe um arquivo .txt ou .md, ou escreva diretamente."
        footer={
          <>
            <GhostBtn type="button" onClick={() => setTextOpen(false)}>
              Cancelar
            </GhostBtn>
            <PrimaryBtn type="submit" form="text-form">
              Salvar texto
            </PrimaryBtn>
          </>
        }
      >
        <form id="text-form" onSubmit={saveText}>
          <S.FormStack>
            <S.DropZone>
              <input
                type="file"
                accept=".txt,.md,text/plain,text/markdown"
                onChange={(e) => handleTextFile(e.target.files?.[0])}
              />
              <Upload size={22} color="#4f46e5" />
              <S.DropText>Importar arquivo</S.DropText>
              <S.DropHint>.txt ou .md · clique para selecionar</S.DropHint>
            </S.DropZone>

            <Field>
              <Label>Nome</Label>
              <Input
                placeholder="Ex.: Manifesto da marca.txt"
                value={textForm.name}
                onChange={(e) =>
                  setTextForm({ ...textForm, name: e.target.value })
                }
              />
            </Field>
            <Field>
              <Label>Conteúdo</Label>
              <Textarea
                placeholder="Escreva ou cole o texto aqui..."
                value={textForm.content}
                onChange={(e) =>
                  setTextForm({ ...textForm, content: e.target.value })
                }
                style={{ minHeight: 160 }}
              />
            </Field>
          </S.FormStack>
        </form>
      </Modal>

      <Modal
        open={!!deleteText}
        onClose={() => setDeleteText(null)}
        title="Excluir texto"
        description={`Remover "${deleteText?.name}"?`}
        footer={
          <>
            <GhostBtn onClick={() => setDeleteText(null)}>Cancelar</GhostBtn>
            <DangerBtn onClick={confirmDeleteText}>
              <Trash2 size={15} /> Excluir
            </DangerBtn>
          </>
        }
      >
        <p style={{ fontSize: 14, color: "#5b6478", lineHeight: 1.6 }}>
          O texto será removido da biblioteca do workspace.
        </p>
      </Modal>

      <Modal
        open={!!deleteFile}
        onClose={() => setDeleteFile(null)}
        title="Excluir arquivo"
        description={`Remover "${deleteFile?.name}"?`}
        footer={
          <>
            <GhostBtn onClick={() => setDeleteFile(null)}>Cancelar</GhostBtn>
            <DangerBtn onClick={confirmDeleteFile}>
              <Trash2 size={15} /> Excluir
            </DangerBtn>
          </>
        }
      >
        <p style={{ fontSize: 14, color: "#5b6478", lineHeight: 1.6 }}>
          O arquivo será removido da biblioteca do workspace.
        </p>
      </Modal>
    </>
  );
}
