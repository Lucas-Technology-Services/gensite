"use client";

import Link from "next/link";
import {
  Globe,
  FileText,
  Type,
  Image as ImageIcon,
  ArrowRight,
  Plus,
  ExternalLink,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { initials } from "@/lib/utils";
import PageHeader from "@/components/admin/pageHeader/pageHeader";
import { PrimaryLink } from "@/components/admin/ui/styles";
import * as S from "./styles";

export default function DashboardPage() {
  const {
    tenants,
    activeTenantId,
    getTenant,
    getSitesByTenant,
    getPagesBySite,
    textAssets,
    media,
    hydrated,
  } = useStore();

  const tenant = getTenant(activeTenantId) ?? tenants[0];
  const sites = getSitesByTenant(activeTenantId);
  const pagesCount = sites.reduce((acc, s) => acc + getPagesBySite(s.id).length, 0);
  const published = sites.filter((s) => s.isPublished).length;
  const texts = textAssets.filter((t) => t.tenantId === activeTenantId).length;
  const medias = media.filter((m) => m.tenantId === activeTenantId).length;

  const stats = [
    {
      icon: Globe,
      value: sites.length,
      label: "Sites",
      sub: `${published} publicado${published === 1 ? "" : "s"}`,
      bg: "#eef0ff",
      fg: "#4f46e5",
    },
    {
      icon: FileText,
      value: pagesCount,
      label: "Páginas",
      sub: `em ${sites.length} site${sites.length === 1 ? "" : "s"}`,
      bg: "#e6f6fe",
      fg: "#0ea5e9",
    },
    {
      icon: Type,
      value: texts,
      label: "Textos",
      sub: "biblioteca do workspace",
      bg: "#e8f7ee",
      fg: "#16a34a",
    },
    {
      icon: ImageIcon,
      value: medias,
      label: "Mídia",
      sub: "arquivos enviados",
      bg: "#fdf3e3",
      fg: "#d97706",
    },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle={
          tenant
            ? `Visão geral do workspace ${tenant.name}.`
            : "Visão geral do workspace."
        }
        actions={
          <PrimaryLink href="/admin/sites">
            <Plus size={16} /> Novo site
          </PrimaryLink>
        }
      />

      <S.Stats>
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <S.StatCard key={s.label}>
              <S.StatTop>
                <S.StatIcon $bg={s.bg} $fg={s.fg}>
                  <Icon size={20} />
                </S.StatIcon>
              </S.StatTop>
              <S.StatValue>{hydrated ? s.value : "—"}</S.StatValue>
              <S.StatLabel>{s.label}</S.StatLabel>
              <S.StatSub>{s.sub}</S.StatSub>
            </S.StatCard>
          );
        })}
      </S.Stats>

      <S.Columns>
        <S.Panel>
          <S.PanelHead>
            <S.PanelTitle>Sites recentes</S.PanelTitle>
            <Link href="/admin/sites">
              <S.PanelLink as="span">
                Ver todos <ArrowRight size={14} />
              </S.PanelLink>
            </Link>
          </S.PanelHead>

          {sites.length === 0 ? (
            <div style={{ padding: 24, textAlign: "center", color: "#8a93a6", fontSize: 13.5 }}>
              Nenhum site neste workspace ainda.
            </div>
          ) : (
            sites.slice(0, 5).map((site) => {
              const home = getPagesBySite(site.id).find((p) => p.path === "/");
              return (
                <S.SiteRow key={site.id}>
                  <S.SiteDot $color={site.primaryColor}>
                    {initials(site.name)}
                  </S.SiteDot>
                  <S.SiteMeta>
                    <S.SiteName>{site.name}</S.SiteName>
                    <S.SiteSub>
                      {site.isPublished ? "Publicado" : "Rascunho"} · /s/{site.slug}
                    </S.SiteSub>
                  </S.SiteMeta>
                  {home && (
                    <Link href={`/editor/${home.id}`}>
                      <S.SiteAction as="span">Editar</S.SiteAction>
                    </Link>
                  )}
                  <Link href={`/s/${site.slug}`} target="_blank">
                    <S.SiteAction as="span">
                      <ExternalLink size={13} style={{ verticalAlign: "-2px" }} />
                    </S.SiteAction>
                  </Link>
                </S.SiteRow>
              );
            })
          )}
        </S.Panel>

        <S.Panel>
          <S.PanelHead>
            <S.PanelTitle>Ações rápidas</S.PanelTitle>
          </S.PanelHead>
          <S.Quick>
            <Link href="/admin/sites">
              <S.QuickBtn as="span">
                <S.QuickIcon $bg="#eef0ff" $fg="#4f46e5">
                  <Globe size={18} />
                </S.QuickIcon>
                <S.QuickText>
                  <S.QuickTitle>Criar um site</S.QuickTitle>
                  <S.QuickSub>Comece a partir de um modelo</S.QuickSub>
                </S.QuickText>
              </S.QuickBtn>
            </Link>
            <Link href="/admin/media">
              <S.QuickBtn as="span">
                <S.QuickIcon $bg="#e8f7ee" $fg="#16a34a">
                  <Type size={18} />
                </S.QuickIcon>
                <S.QuickText>
                  <S.QuickTitle>Carregar textos</S.QuickTitle>
                  <S.QuickSub>Importe .txt e .md</S.QuickSub>
                </S.QuickText>
              </S.QuickBtn>
            </Link>
            <Link href="/admin/pages">
              <S.QuickBtn as="span">
                <S.QuickIcon $bg="#e6f6fe" $fg="#0ea5e9">
                  <LayoutDashboard size={18} />
                </S.QuickIcon>
                <S.QuickText>
                  <S.QuickTitle>Gerenciar páginas</S.QuickTitle>
                  <S.QuickSub>Edite e publique</S.QuickSub>
                </S.QuickText>
              </S.QuickBtn>
            </Link>
            <Link href="/admin/settings">
              <S.QuickBtn as="span">
                <S.QuickIcon $bg="#fdf3e3" $fg="#d97706">
                  <Settings size={18} />
                </S.QuickIcon>
                <S.QuickText>
                  <S.QuickTitle>Configurações</S.QuickTitle>
                  <S.QuickSub>Workspace e marca</S.QuickSub>
                </S.QuickText>
              </S.QuickBtn>
            </Link>
          </S.Quick>
        </S.Panel>
      </S.Columns>
    </>
  );
}
