"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  ExternalLink,
  Trash2,
  FileText,
  Search,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import type { Page } from "@/lib/types";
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
  Select,
  Empty,
  EmptyIcon,
  EmptyTitle,
  EmptyText,
} from "@/components/admin/ui/styles";
import * as S from "./styles";

export default function PagesPage() {
  const router = useRouter();
  const {
    activeTenantId,
    getSitesByTenant,
    getPagesBySite,
    createPage,
    deletePage,
    notify,
    hydrated,
  } = useStore();

  const sites = getSitesByTenant(activeTenantId);
  const rows = sites.flatMap((site) =>
    getPagesBySite(site.id).map((page) => ({ page, site }))
  );

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ siteId: "", title: "" });
  const [deleteTarget, setDeleteTarget] = useState<Page | null>(null);

  const filtered = rows.filter(
    (r) =>
      r.page.title.toLowerCase().includes(query.toLowerCase()) ||
      r.site.name.toLowerCase().includes(query.toLowerCase())
  );

  const openCreate = () => {
    setForm({ siteId: sites[0]?.id ?? "", title: "" });
    setOpen(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.siteId || !form.title.trim()) return;
    createPage(form.siteId, form.title.trim());
    notify(`Página "${form.title.trim()}" criada`);
    setForm({ siteId: sites[0]?.id ?? "", title: "" });
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deletePage(deleteTarget.id);
    notify(`Página "${deleteTarget.title}" removida`, "info");
    setDeleteTarget(null);
  };

  const hrefFor = (page: Page, siteSlug: string) =>
    page.path === "/" ? `/s/${siteSlug}` : `/s/${siteSlug}${page.path}`;

  return (
    <>
      <PageHeader
        title="Páginas"
        subtitle="Todas as páginas dos sites do seu workspace."
        actions={
          <PrimaryBtn onClick={openCreate} disabled={sites.length === 0}>
            <Plus size={16} /> Nova página
          </PrimaryBtn>
        }
      />

      <S.Toolbar>
        <div style={{ position: "relative", width: 280, maxWidth: "100%" }}>
          <Search
            size={16}
            style={{
              position: "absolute",
              left: 13,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#8a93a6",
            }}
          />
          <Input
            placeholder="Buscar páginas..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ paddingLeft: 38 }}
          />
        </div>
      </S.Toolbar>

      {hydrated && rows.length === 0 ? (
        <Empty>
          <EmptyIcon>
            <FileText size={24} />
          </EmptyIcon>
          <EmptyTitle>Nenhuma página ainda</EmptyTitle>
          <EmptyText>
            Crie um site primeiro e depois adicione páginas para montar com
            blocos.
          </EmptyText>
          <PrimaryBtn onClick={openCreate} disabled={sites.length === 0}>
            <Plus size={16} /> Nova página
          </PrimaryBtn>
        </Empty>
      ) : (
        <S.TableWrap>
          <S.Table>
            <S.THead>
              <tr>
                <S.TH>Página</S.TH>
                <S.TH>Site</S.TH>
                <S.TH>Status</S.TH>
                <S.TH>Atualizado</S.TH>
                <S.TH style={{ textAlign: "right" }}>Ações</S.TH>
              </tr>
            </S.THead>
            <S.TBody>
              {filtered.map(({ page, site }) => (
                <S.TRow key={page.id}>
                  <S.TD>
                    <S.PageCell>
                      <S.PageIcon>
                        <FileText size={17} />
                      </S.PageIcon>
                      <S.PageMeta>
                        <S.PageTitle>{page.title}</S.PageTitle>
                        <S.PagePath>{page.path}</S.PagePath>
                      </S.PageMeta>
                    </S.PageCell>
                  </S.TD>
                  <S.TD>
                    <S.SiteTag>
                      <S.SiteDot $color={site.primaryColor} />
                      {site.name}
                    </S.SiteTag>
                  </S.TD>
                  <S.TD>
                    <Badge $tone={page.isPublished ? "success" : "warning"}>
                      {page.isPublished ? "Publicada" : "Rascunho"}
                    </Badge>
                  </S.TD>
                  <S.TD>{formatDate(page.updatedAt)}</S.TD>
                  <S.TD>
                    <S.RowActions>
                      <IconBtn
                        onClick={() => router.push(`/editor/${page.id}`)}
                        aria-label="Editar página"
                        title="Editar"
                      >
                        <Pencil size={16} />
                      </IconBtn>
                      <IconBtn
                        onClick={() =>
                          window.open(hrefFor(page, site.slug), "_blank")
                        }
                        aria-label="Abrir página"
                        title="Abrir no site"
                      >
                        <ExternalLink size={16} />
                      </IconBtn>
                      <IconBtn
                        onClick={() => setDeleteTarget(page)}
                        aria-label="Excluir página"
                        title="Excluir"
                      >
                        <Trash2 size={16} />
                      </IconBtn>
                    </S.RowActions>
                  </S.TD>
                </S.TRow>
              ))}
            </S.TBody>
          </S.Table>
        </S.TableWrap>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Nova página"
        description="Escolha o site e dê um título para a nova página."
        footer={
          <>
            <GhostBtn type="button" onClick={() => setOpen(false)}>
              Cancelar
            </GhostBtn>
            <PrimaryBtn type="submit" form="create-page-form">
              Criar página
            </PrimaryBtn>
          </>
        }
      >
        <form id="create-page-form" onSubmit={handleCreate}>
          <S.FormStack>
            <Field>
              <Label>Site</Label>
              <Select
                value={form.siteId}
                onChange={(e) => setForm({ ...form, siteId: e.target.value })}
              >
                {sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field>
              <Label>Título da página</Label>
              <Input
                autoFocus
                placeholder="Ex.: Sobre nós"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </Field>
          </S.FormStack>
        </form>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Excluir página"
        description={`Excluir "${deleteTarget?.title}"? Esta ação não pode ser desfeita.`}
        footer={
          <>
            <GhostBtn onClick={() => setDeleteTarget(null)}>Cancelar</GhostBtn>
            <DangerBtn onClick={confirmDelete}>
              <Trash2 size={15} /> Excluir
            </DangerBtn>
          </>
        }
      >
        <p style={{ fontSize: 14, color: "#5b6478", lineHeight: 1.6 }}>
          A página e seus blocos serão removidos permanentemente.
        </p>
      </Modal>
    </>
  );
}
