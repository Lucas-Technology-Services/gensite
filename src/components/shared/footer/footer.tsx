"use client";

import Logo from "@/components/shared/logo/logo";
import * as S from "./styles";

const columns = [
  {
    title: "Produto",
    links: [
      { label: "Recursos", href: "#recursos" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: "Preços", href: "#precos" },
      { label: "Templates", href: "#produto" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", href: "#produto" },
      { label: "Blog", href: "#produto" },
      { label: "Carreiras", href: "#produto" },
      { label: "Contato", href: "#produto" },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Documentação", href: "#recursos" },
      { label: "Guia de início", href: "#como-funciona" },
      { label: "Comunidade", href: "#recursos" },
      { label: "Status", href: "#recursos" },
    ],
  },
];

export default function Footer() {
  return (
    <S.Container>
      <S.Inner>
        <S.Top>
          <S.BrandCol>
            <Logo size={32} />
            <S.Tagline>
              O gerador de sites moderno para equipes que querem publicar rápido,
              sem abrir mão do design.
            </S.Tagline>
            <S.Badge>Feito com Next.js</S.Badge>
          </S.BrandCol>

          {columns.map((col) => (
            <S.Col key={col.title}>
              <S.ColTitle>{col.title}</S.ColTitle>
              {col.links.map((link) => (
                <S.FooterLink key={link.label} href={link.href}>
                  {link.label}
                </S.FooterLink>
              ))}
            </S.Col>
          ))}
        </S.Top>

        <S.Bottom>
          <S.Copyright>
            © {new Date().getFullYear()} GenSite. Todos os direitos reservados.
          </S.Copyright>
          <S.Copyright>Termos · Privacidade · Cookies</S.Copyright>
        </S.Bottom>
      </S.Inner>
    </S.Container>
  );
}
