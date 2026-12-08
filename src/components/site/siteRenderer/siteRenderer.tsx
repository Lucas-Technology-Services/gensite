"use client";

import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import BlockRenderer from "@/components/site/blockRenderer/blockRenderer";
import * as S from "./styles";

function siteHomeHref(slug: string) {
  return `/s/${slug}`;
}

export default function SiteRenderer({
  slug,
  pagePath,
}: {
  slug: string;
  pagePath: string;
}) {
  const pathname = usePathname();
  const { hydrated, getSiteBySlug, getPageByPath, getPagesBySite } = useStore();

  if (!hydrated) {
    return (
      <S.State>
        <S.StateTitle>Carregando…</S.StateTitle>
        <S.StateText>Preparando o site.</S.StateText>
      </S.State>
    );
  }

  const site = getSiteBySlug(slug);
  if (!site) {
    return (
      <S.State>
        <S.StateTitle>Site não encontrado</S.StateTitle>
        <S.StateText>
          O endereço que você tentou acessar não existe ou foi removido.
        </S.StateText>
        <S.StateLink href="/">Voltar ao GenSite</S.StateLink>
      </S.State>
    );
  }

  const page = getPageByPath(site.id, pagePath);
  if (!page) {
    return (
      <S.State>
        <S.StateTitle>Página não encontrada</S.StateTitle>
        <S.StateText>
          Esta página não existe neste site. Verifique o endereço.
        </S.StateText>
        <S.StateLink href={siteHomeHref(site.slug)}>Ir para o início</S.StateLink>
      </S.State>
    );
  }

  const publishedPages = getPagesBySite(site.id).filter((p) => p.isPublished);
  const navPages = publishedPages.length > 0 ? publishedPages : [page];

  const hrefFor = (path: string) =>
    path === "/" ? siteHomeHref(site.slug) : `/s/${site.slug}${path}`;

  return (
    <S.PageWrap>
      <S.Header $primary={site.primaryColor}>
        <S.HeaderInner>
          <S.Brand href={siteHomeHref(site.slug)} $primary={site.primaryColor}>
            <S.BrandMark $primary={site.primaryColor} $accent={site.accentColor}>
              {site.name.charAt(0)}
            </S.BrandMark>
            {site.name}
          </S.Brand>

          <S.Nav>
            {navPages.map((p) => {
              const href = hrefFor(p.path);
              return (
                <S.NavLink
                  key={p.id}
                  href={href}
                  $primary={site.primaryColor}
                  $active={pathname === href}
                >
                  {p.title}
                </S.NavLink>
              );
            })}
          </S.Nav>

          <S.HeaderCta href={hrefFor("/")} $primary={site.primaryColor}>
            Início
          </S.HeaderCta>
        </S.HeaderInner>
      </S.Header>

      <S.Main>
        {page.blocks.map((block) => (
          <BlockRenderer
            key={block.id}
            block={block}
            primary={site.primaryColor}
            accent={site.accentColor}
          />
        ))}
      </S.Main>

      <S.Footer>
        <S.FooterInner>
          <S.FooterBrand>
            <S.FooterName>{site.name}</S.FooterName>
            <S.FooterText>
              © {new Date().getFullYear()} {site.name}. Todos os direitos
              reservados.
            </S.FooterText>
          </S.FooterBrand>
          <S.FooterCredit href="/">
            Criado com <strong>GenSite</strong>
          </S.FooterCredit>
        </S.FooterInner>
      </S.Footer>
    </S.PageWrap>
  );
}
