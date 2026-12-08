"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { slugify } from "@/lib/utils";
import type { BlockType } from "@/lib/types";
import EditorTopbar, {
  type Device,
} from "@/components/editor/topbar/topbar";
import BlockLibrary from "@/components/editor/library/library";
import Canvas from "@/components/editor/canvas/canvas";
import PropertiesPanel from "@/components/editor/properties/properties";
import Modal from "@/components/shared/modal/modal";
import {
  PrimaryBtn,
  GhostBtn,
  Field,
  Label,
  Input,
  Textarea,
  Hint,
} from "@/components/admin/ui/styles";
import * as S from "./styles";

export default function EditorPage() {
  const params = useParams<{ pageId: string }>();
  const router = useRouter();
  const pageId = String(params.pageId);

  const {
    hydrated,
    pages,
    sites,
    addBlock,
    updateBlock,
    removeBlock,
    moveBlock,
    updatePage,
    notify,
  } = useStore();

  const page = pages.find((p) => p.id === pageId);
  const site = page ? sites.find((s) => s.id === page.siteId) : undefined;

  const [device, setDevice] = useState<Device>("desktop");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    seoTitle: "",
    seoDesc: "",
  });

  const initialized = useRef(false);
  useEffect(() => {
    if (!initialized.current && page && page.blocks.length > 0) {
      setSelectedId(page.blocks[0].id);
      initialized.current = true;
    }
  }, [page]);

  if (!hydrated) {
    return (
      <S.NotFound>
        <S.NotFoundTitle>Carregando editor…</S.NotFoundTitle>
      </S.NotFound>
    );
  }

  if (!page || !site) {
    return (
      <S.NotFound>
        <S.NotFoundTitle>Página não encontrada</S.NotFoundTitle>
        <S.NotFoundText>
          A página que você tentou editar não existe ou foi removida.
        </S.NotFoundText>
        <Link href="/admin/pages">
          <PrimaryBtn>Voltar para páginas</PrimaryBtn>
        </Link>
      </S.NotFound>
    );
  }

  const selectedBlock =
    page.blocks.find((b) => b.id === selectedId) ?? null;

  const siteUrl =
    page.path === "/"
      ? `gensite.app/s/${site.slug}`
      : `gensite.app/s/${site.slug}${page.path}`;

  const handleAdd = (type: BlockType) => {
    addBlock(page.id, type);
    notify("Bloco adicionado", "info");
  };

  const handleRemove = (id: string) => {
    removeBlock(page.id, id);
    if (selectedId === id) setSelectedId(null);
    notify("Bloco removido", "info");
  };

  const handleUpdateSelected = (patch: Record<string, any>) => {
    if (!selectedBlock) return;
    updateBlock(page.id, selectedBlock.id, patch);
  };

  const togglePublish = () => {
    updatePage(page.id, { isPublished: !page.isPublished });
    notify(
      page.isPublished ? "Página despublicada" : "Página publicada",
      page.isPublished ? "info" : "success"
    );
  };

  const openSettings = () => {
    setForm({
      title: page.title,
      slug: page.slug,
      seoTitle: page.seo?.title ?? "",
      seoDesc: page.seo?.description ?? "",
    });
    setSettingsOpen(true);
  };

  const saveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = slugify(form.slug) || page.slug;
    updatePage(page.id, {
      title: form.title.trim() || page.title,
      slug,
      path: slug === "home" ? "/" : `/${slug}`,
      seo: { title: form.seoTitle, description: form.seoDesc },
    });
    notify("Configurações da página salvas");
    setSettingsOpen(false);
  };

  const preview = () => {
    const url =
      page.path === "/"
        ? `/s/${site.slug}`
        : `/s/${site.slug}${page.path}`;
    window.open(url, "_blank");
  };

  return (
    <S.EditorWrap>
      <EditorTopbar
        pageTitle={page.title}
        siteName={site.name}
        device={device}
        onDeviceChange={setDevice}
        onBack={() => router.push("/admin/pages")}
        onPreview={preview}
        onSettings={openSettings}
        published={page.isPublished}
        onTogglePublish={togglePublish}
      />

      <S.Body>
        <BlockLibrary
          blocks={page.blocks}
          selectedId={selectedId}
          onAdd={handleAdd}
          onSelect={setSelectedId}
          onRemove={handleRemove}
          onMove={(id, dir) => moveBlock(page.id, id, dir)}
        />

        <Canvas
          blocks={page.blocks}
          selectedId={selectedId}
          device={device}
          siteUrl={siteUrl}
          primary={site.primaryColor}
          accent={site.accentColor}
          onSelect={setSelectedId}
          onRemove={handleRemove}
          onMove={(id, dir) => moveBlock(page.id, id, dir)}
        />

        <PropertiesPanel
          block={selectedBlock}
          primary={site.primaryColor}
          onUpdate={handleUpdateSelected}
        />
      </S.Body>

      <Modal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Configurações da página"
        description="Título, endereço e SEO da página."
        footer={
          <>
            <GhostBtn type="button" onClick={() => setSettingsOpen(false)}>
              Cancelar
            </GhostBtn>
            <PrimaryBtn type="submit" form="page-settings-form">
              Salvar
            </PrimaryBtn>
          </>
        }
      >
        <form id="page-settings-form" onSubmit={saveSettings}>
          <S.ModalForm>
            <Field>
              <Label>Título</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Slug / endereço</Label>
              <Input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
              <Hint>
                A página ficará em{" "}
                <code>
                  /s/{site.slug}/
                  {slugify(form.slug) === "home" ? "" : slugify(form.slug)}
                </code>
              </Hint>
            </Field>
            <Field>
              <Label>Título para SEO</Label>
              <Input
                value={form.seoTitle}
                onChange={(e) =>
                  setForm({ ...form, seoTitle: e.target.value })
                }
              />
            </Field>
            <Field>
              <Label>Descrição para SEO</Label>
              <Textarea
                value={form.seoDesc}
                onChange={(e) => setForm({ ...form, seoDesc: e.target.value })}
                style={{ minHeight: 80 }}
              />
            </Field>
          </S.ModalForm>
        </form>
      </Modal>
    </S.EditorWrap>
  );
}
