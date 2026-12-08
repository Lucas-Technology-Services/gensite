"use client";

import { ArrowRight, Play, Zap, Check, Rocket, Sparkles } from "lucide-react";
import * as S from "./styles";

export default function Hero() {
  return (
    <S.Section>
      <S.Grid>
        <S.Copy>
          <S.Eyebrow>
            <S.Dot /> Editor visual com blocos · novo
          </S.Eyebrow>

          <S.Title>
            Crie sites incríveis
            <br />
            <span>sem escrever código.</span>
          </S.Title>

          <S.Subtitle>
            O GenSite é um gerador de sites moderno e multi-tenant. Monte páginas
            com blocos, edite textos, carregue conteúdo e publique em minutos —
            tudo em um só lugar.
          </S.Subtitle>

          <S.Actions>
            <S.PrimaryCta href="/admin">
              Começar grátis <ArrowRight size={17} />
            </S.PrimaryCta>
            <S.SecondaryCta href="/s/aurora-portfolio">
              <Play size={16} /> Ver demonstração
            </S.SecondaryCta>
          </S.Actions>

          <S.TrustRow>
            <S.TrustItem>
              <Check size={15} color="#4ade80" /> Sem cartão de crédito
            </S.TrustItem>
            <S.TrustItem>
              <Check size={15} color="#4ade80" /> Publique em minutos
            </S.TrustItem>
            <S.TrustItem>
              <Check size={15} color="#4ade80" /> Multi-tenant
            </S.TrustItem>
          </S.TrustRow>
        </S.Copy>

        <S.MockWrap>
          <S.Mockup>
            <S.MockBar>
              <S.TrafficDot $c="#f87171" />
              <S.TrafficDot $c="#fbbf24" />
              <S.TrafficDot $c="#34d399" />
              <S.MockUrl>gensite.app/editor</S.MockUrl>
            </S.MockBar>
            <S.MockBody>
              <S.MockSidebar>
                <S.MockLabel>Blocos</S.MockLabel>
                <S.MockBlock $active>Hero</S.MockBlock>
                <S.MockBlock>Recursos</S.MockBlock>
                <S.MockBlock>Galeria</S.MockBlock>
                <S.MockBlock>CTA</S.MockBlock>
                <S.MockLabel>Texto</S.MockLabel>
                <S.MockBlock>Título</S.MockBlock>
                <S.MockBlock>Parágrafo</S.MockBlock>
              </S.MockSidebar>
              <S.MockCanvas>
                <S.MockHero>
                  <S.MockHeroLine $w="70%" $h={14} $light />
                  <S.MockHeroLine $w="90%" />
                  <S.MockHeroLine $w="55%" />
                </S.MockHero>
                <S.MockRow>
                  <S.MockCard />
                  <S.MockCard />
                  <S.MockCard />
                </S.MockRow>
              </S.MockCanvas>
            </S.MockBody>
          </S.Mockup>

          <S.FloatTop>
            <S.FloatIcon $bg="rgba(34,197,94,0.18)">
              <Check size={16} color="#4ade80" />
            </S.FloatIcon>
            <S.FloatText>
              <S.FloatTitle>Site publicado</S.FloatTitle>
              <S.FloatSub>em 1 clique</S.FloatSub>
            </S.FloatText>
          </S.FloatTop>

          <S.FloatBottom>
            <S.FloatIcon $bg="rgba(99,102,241,0.2)">
              <Sparkles size={16} color="#a5b4fc" />
            </S.FloatIcon>
            <S.FloatText>
              <S.FloatTitle>+12 blocos</S.FloatTitle>
              <S.FloatSub>prontos para usar</S.FloatSub>
            </S.FloatText>
          </S.FloatBottom>
        </S.MockWrap>
      </S.Grid>
    </S.Section>
  );
}
