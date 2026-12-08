"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/shared/logo/logo";
import * as S from "./styles";

const navLinks = [
  { label: "Produto", href: "#produto" },
  { label: "Recursos", href: "#recursos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Preços", href: "#precos" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <S.Container>
      <S.Inner>
        <Logo size={34} />

        <S.Nav>
          {navLinks.map((link) => (
            <S.NavLink key={link.href} href={link.href}>
              {link.label}
            </S.NavLink>
          ))}
        </S.Nav>

        <S.Actions>
          <S.GhostLink href="/admin">Entrar</S.GhostLink>
          <S.PrimaryLink href="/admin">Começar grátis</S.PrimaryLink>
        </S.Actions>

        <S.Hamburger onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </S.Hamburger>
      </S.Inner>

      <S.MobileMenu $open={open}>
        {navLinks.map((link) => (
          <S.MobileLink
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </S.MobileLink>
        ))}
        <S.MobileLink href="/admin" onClick={() => setOpen(false)}>
          Entrar
        </S.MobileLink>
        <S.MobileCta href="/admin" onClick={() => setOpen(false)}>
          Começar grátis
        </S.MobileCta>
      </S.MobileMenu>
    </S.Container>
  );
}
