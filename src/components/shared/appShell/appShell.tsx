"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  Globe,
  FileText,
  Image as ImageIcon,
  Settings,
} from "lucide-react";
import Logo from "@/components/shared/logo/logo";
import Sidebar from "@/components/shared/sidebar/sidebar";
import TenantSwitcher from "@/components/admin/tenantSwitcher/tenantSwitcher";
import * as S from "./styles";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/sites", label: "Sites", icon: Globe, exact: false },
  { href: "/admin/pages", label: "Páginas", icon: FileText, exact: false },
  { href: "/admin/media", label: "Textos & Mídia", icon: ImageIcon, exact: false },
  { href: "/admin/settings", label: "Configurações", icon: Settings, exact: false },
];

function crumbFor(pathname: string): string {
  if (pathname.startsWith("/admin/sites")) return "Sites";
  if (pathname.startsWith("/admin/pages")) return "Páginas";
  if (pathname.startsWith("/admin/media")) return "Textos & Mídia";
  if (pathname.startsWith("/admin/settings")) return "Configurações";
  return "Dashboard";
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <S.Shell>
      <Sidebar />
      <S.Main>
        <S.Topbar>
          <S.Left>
            <S.MobileBrand>
              <Logo size={30} />
            </S.MobileBrand>
            <S.Breadcrumb>
              Workspace <span>/</span> <strong>{crumbFor(pathname)}</strong>
            </S.Breadcrumb>
          </S.Left>

          <S.Right>
            <TenantSwitcher />
            <S.UserChip>
              <S.UserAvatar>LC</S.UserAvatar>
              <S.UserName>Lester C.</S.UserName>
            </S.UserChip>
            <S.Hamburger onClick={() => setOpen(true)} aria-label="Abrir menu">
              <Menu size={19} />
            </S.Hamburger>
          </S.Right>
        </S.Topbar>

        <S.Content>{children}</S.Content>
      </S.Main>

      <S.DrawerOverlay $open={open} onClick={() => setOpen(false)} />
      <S.Drawer $open={open}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 8px 18px",
          }}
        >
          <Logo size={28} light />
          <button
            onClick={() => setOpen(false)}
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: 10,
              width: 36,
              height: 36,
              color: "#fff",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <S.DrawerItem
              key={item.href}
              href={item.href}
              $active={isActive(item.href, item.exact)}
              onClick={() => setOpen(false)}
            >
              <Icon size={18} />
              {item.label}
            </S.DrawerItem>
          );
        })}
      </S.Drawer>
    </S.Shell>
  );
}
