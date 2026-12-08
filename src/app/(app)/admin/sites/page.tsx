"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  ExternalLink,
  Trash2,
  Globe,
  FileText,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import type { Site } from "@/lib/types";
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

const PRESETS = [
  ["#4f46e5", "#7c3aed"],
  ["#0ea5e9", "#6366f1"],
  ["#16a34a", "#14b8a6"],
  ["#f97316", "#ef4444"],
  ["#db2777", "#7c3aed"],
  ["#0f172a", "#334155"],
];

export default function SitesPage() {
  const {
    activeTenantId,
    getSitesByTenant,
    getPagesBySite,
    createSite,
    deleteSite,
    notify,
    hydrated,
  } = useStore();

  const router = useRouter();
  const sites = getSitesByTenant(activeTenantId);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    primaryColor: "#4f46e5",
    accentColor: "#7c3aed",
  });
  const [deleteTarget, setDeleteTarget] = useState<Site | null>(null);

  const resetForm = () =>
    setForm({
      name: "",
      description: "",
      primaryColor: "#4f46e5",
      accentColor: "#7c3aed",
    });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    createSite({
      name: form.name.trim(),
      description: form.description.trim(),
      primaryColor: form.primaryColor,
      accentColor: form.accentColor,
    });
    notify(`Site "${form.name.trim()}" criado`);
    resetForm();
    setOpen(false);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteSite(deleteTarget.id);
    notify(`Site "${deleteTarget.name}" removido`, "info");
    setDeleteTarget(null);
  };

  return (
    <>
      <PageHeader
        title="Sites"
        subtitle="Crie e gerencie os sites do seu workspace."
        actions={
          <PrimaryBtn onClick={() => setOpen(true)}>
            <Plus size={16} /> Novo site
          </PrimaryBtn>
        }
      />

      {hydrated && sites.length === 0 ? (
        <Empty>
          <EmptyIcon>
            <Globe size={24} />
          </EmptyIcon>
          <EmptyTitle>Nenhum site ainda</EmptyTitle>
          <EmptyText>
            Crie seu primeiro site para começar a montar páginas com o editor
            visual.
          </EmptyText>
          <PrimaryBtn onClick={() => setOpen(true)}>
            <Plus size={16} /> Criar site
          </PrimaryBtn>
        </Empty>
      ) : (
        <S.Grid>
          {sites.map((site) => {
            const pages = getPagesBySite(site.id);
            const home = pages.find((p) => p.path === "/");
            return (
              <S.Card key={site.id}>
                <S.Preview
                  $bg={`linear-gradient(135deg, ${site.primaryColor}, ${site.accentColor})`}
                >
                  <S.PreviewGlow />
                  <S.PreviewName>{site.name}</S.PreviewName>
                </S.Preview>
                <S.Body>
                  <S.TitleRow>
                    <S.Name>{site.name}</S.Name>
                    <Badge $tone={site.isPublished ? "success" : "warning"}>
                      {site.isPublished ? "Publicado" : "Rascunho"}
                    </Badge>
                  </S.TitleRow>
                  <S.Desc>{site.description || "Sem descrição."}</S.Desc>
                  <S.Meta>
                    <span>
                      <FileText size={12} style={{ verticalAlign: "-2px" }} />{" "}
                      {pages.length} página{pages.length === 1 ? "" : "s"}
                    </span>
                    <span>Atualizado {formatDate(site.updatedAt)}</span>
                  </S.Meta>
                  <S.Actions>
                    <PrimaryBtn
                      disabled={!home}
                      onClick={() => home && router.push(`/editor/${home.id}`)}
                      style={{ height: 34, padding: "0 12px" }}
                    >
                      <Pencil size={14} /> Editar
                    </PrimaryBtn>
                    <GhostBtn
                      onClick={() => window.open(`/s/${site.slug}`, "_blank")}
                      style={{ height: 34, padding: "0 12px" }}
                    >
                      <ExternalLink size={14} />
                    </GhostBtn>
                    <div style={{ marginLeft: "auto" }}>
                      <IconBtn
                        onClick={() => setDeleteTarget(site)}
                        aria-label="Excluir site"
                      >
                        <Trash2 size={16} />
                      </IconBtn>
                    </div>
                  </S.Actions>
                </S.Body>
              </S.Card>
            );
          })}
        </S.Grid>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Novo site"
        description="Defina o nome e as cores. Você poderá ajustar tudo depois."
        footer={
          <>
            <GhostBtn type="button" onClick={() => setOpen(false)}>
              Cancelar
            </GhostBtn>
            <PrimaryBtn type="submit" form="create-site-form">
              Criar site
            </PrimaryBtn>
          </>
        }
      >
        <form id="create-site-form" onSubmit={handleCreate}>
          <S.FormStack>
            <Field>
              <Label>Nome do site</Label>
              <Input
                autoFocus
                placeholder="Ex.: Meu Portfólio"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Field>
            <Field>
              <Label>Descrição</Label>
              <Textarea
                placeholder="Uma frase sobre o site..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                style={{ minHeight: 80 }}
              />
            </Field>
            <Field>
              <Label>Cores da marca</Label>
              <S.ColorRow>
                <S.ColorField>
                  <S.Swatch
                    type="color"
                    value={form.primaryColor}
                    onChange={(e) =>
                      setForm({ ...form, primaryColor: e.target.value })
                    }
                  />
                  <S.ColorText>{form.primaryColor}</S.ColorText>
                </S.ColorField>
                <S.ColorField>
                  <S.Swatch
                    type="color"
                    value={form.accentColor}
                    onChange={(e) =>
                      setForm({ ...form, accentColor: e.target.value })
                    }
                  />
                  <S.ColorText>{form.accentColor}</S.ColorText>
                </S.ColorField>
              </S.ColorRow>
              <S.ColorRow style={{ marginTop: 10 }}>
                {PRESETS.map(([a, b]) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() =>
                      setForm({ ...form, primaryColor: a, accentColor: b })
                    }
                    aria-label={`Tema ${a}`}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: `linear-gradient(135deg, ${a}, ${b})`,
                      border:
                        form.primaryColor === a
                          ? "2px solid #0f172a"
                          : "2px solid transparent",
                    }}
                  />
                ))}
              </S.ColorRow>
            </Field>
          </S.FormStack>
        </form>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Excluir site"
        description={`Tem certeza que deseja excluir "${deleteTarget?.name}"? Todas as páginas serão removidas.`}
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
          Esta ação não pode ser desfeita.
        </p>
      </Modal>
    </>
  );
}
