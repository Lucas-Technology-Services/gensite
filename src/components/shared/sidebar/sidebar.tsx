"use client";

import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Globe,
  FileText,
  Image as ImageIcon,
  Settings,
  ArrowLeft,
} from "lucide-react";
import Logo from "@/components/shared/logo/logo";
import { useStore } from "@/lib/store";
import { initials } from "@/lib/utils";
import * as S from "./styles";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/sites", label: "Sites", icon: Globe, exact: false },
  { href: "/admin/pages", label: "Páginas", icon: FileText, exact: false },
  { href: "/admin/media", label: "Textos & Mídia", icon: ImageIcon, exact: false },
  { href: "/admin/settings", label: "Configurações", icon: Settings, exact: false },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { tenants, activeTenantId, getTenant } = useStore();
  const tenant = getTenant(activeTenantId) ?? tenants[0];

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <S.Container>
      <S.BrandRow>
        <Logo size={32} light />
      </S.BrandRow>

      <S.SectionLabel>Workspace</S.SectionLabel>
      <S.Nav>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <S.NavItem
              key={item.href}
              href={item.href}
              $active={isActive(item.href, item.exact)}
            >
              <Icon size={18} />
              {item.label}
            </S.NavItem>
          );
        })}
      </S.Nav>

      <S.Spacer />

      {tenant && (
        <S.TenantCard>
          <S.TenantRow>
            <S.TenantAvatar $color={tenant.brandColor}>
              {initials(tenant.name)}
            </S.TenantAvatar>
            <S.TenantMeta>
              <S.TenantName>{tenant.name}</S.TenantName>
              <S.TenantPlan>Plano {tenant.plan.toLowerCase()}</S.TenantPlan>
            </S.TenantMeta>
          </S.TenantRow>
        </S.TenantCard>
      )}

      <S.BackLink href="/" style={{ marginTop: 10 }}>
        <ArrowLeft size={16} />
        Voltar ao site
      </S.BackLink>
    </S.Container>
  );
}
