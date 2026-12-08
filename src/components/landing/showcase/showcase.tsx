"use client";

import { Check } from "lucide-react";
import * as S from "./styles";

const editorBullets = [
  "Arraste e reordene blocos com um clique",
  "Edite textos com formatação rica",
  "Pré-visualize em desktop, tablet e mobile",
  "Publique rascunhos quando estiver pronto",
];

const tenantBullets = [
  "Workspaces isolados para cada equipe",
  "Troque de tenant sem sair do painel",
  "Sites, páginas e mídia organizados por conta",
  "Pronto para escalar de 1 para 1000 clientes",
];

export default function Showcase() {
  return (
    <S.Section id="produto">
      <S.Inner>
        <S.Row>
          <S.Copy>
            <S.Kicker>Editor visual</S.Kicker>
            <S.Title>Um construtor de páginas que flui</S.Title>
            <S.Text>
              Escolha um bloco, solte na tela e ajuste as propriedades no painel
              lateral. É simples assim — e o resultado é sempre bonito.
            </S.Text>
            <S.BulletList>
              {editorBullets.map((b) => (
                <S.Bullet key={b}>
                  <S.BulletDot>
                    <Check size={13} />
                  </S.BulletDot>
                  {b}
                </S.Bullet>
              ))}
            </S.BulletList>
          </S.Copy>

          <S.Mock>
            <S.MockTop>
              <S.Dot $c="#f87171" />
              <S.Dot $c="#fbbf24" />
              <S.Dot $c="#34d399" />
            </S.MockTop>
            <S.MockGrid>
              <S.MockAside>
                <S.AsideLabel>Blocos</S.AsideLabel>
                <S.AsideItem $active>Hero</S.AsideItem>
                <S.AsideItem>Recursos</S.AsideItem>
                <S.AsideItem>Galeria</S.AsideItem>
                <S.AsideItem>CTA</S.AsideItem>
                <S.AsideItem>Texto</S.AsideItem>
              </S.MockAside>
              <S.MockCanvas>
                <S.CanvasHero>
                  <S.Bar $w="68%" $h={12} $tone="strong" />
                  <S.Bar $w="90%" />
                  <S.Bar $w="52%" />
                </S.CanvasHero>
                <S.CanvasRow>
                  <S.CanvasCard />
                  <S.CanvasCard />
                  <S.CanvasCard />
                </S.CanvasRow>
                <S.CanvasCard style={{ height: 42 }} />
              </S.MockCanvas>
            </S.MockGrid>
          </S.Mock>
        </S.Row>

        <S.Row $reverse>
          <S.Workspace>
            <S.WsHeader>
              <S.WsTitle>Workspaces</S.WsTitle>
              <S.WsBadge>Multi-tenant</S.WsBadge>
            </S.WsHeader>
            <S.WsItem $active>
              <S.WsAvatar $c="#4f46e5">AS</S.WsAvatar>
              <S.WsMeta>
                <S.WsName>Aurora Studio</S.WsName>
                <S.WsSub>2 sites · Plano Pro</S.WsSub>
              </S.WsMeta>
            </S.WsItem>
            <S.WsItem>
              <S.WsAvatar $c="#0ea5e9">NL</S.WsAvatar>
              <S.WsMeta>
                <S.WsName>Nimbus Labs</S.WsName>
                <S.WsSub>2 sites · Enterprise</S.WsSub>
              </S.WsMeta>
            </S.WsItem>
            <S.WsItem>
              <S.WsAvatar $c="#16a34a">+</S.WsAvatar>
              <S.WsMeta>
                <S.WsName>Novo workspace</S.WsName>
                <S.WsSub>Crie em segundos</S.WsSub>
              </S.WsMeta>
            </S.WsItem>
          </S.Workspace>

          <S.Copy>
            <S.Kicker>Multi-tenancy</S.Kicker>
            <S.Title>Uma plataforma, infinitos sites</S.Title>
            <S.Text>
              O GenSite foi feito para agências e equipes que gerenciam vários
              clientes. Cada workspace tem seus próprios sites, páginas e textos,
              com total isolamento.
            </S.Text>
            <S.BulletList>
              {tenantBullets.map((b) => (
                <S.Bullet key={b}>
                  <S.BulletDot>
                    <Check size={13} />
                  </S.BulletDot>
                  {b}
                </S.Bullet>
              ))}
            </S.BulletList>
          </S.Copy>
        </S.Row>
      </S.Inner>
    </S.Section>
  );
}
