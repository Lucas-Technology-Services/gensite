"use client";

import {
  Palette,
  Layout,
  Code,
  Zap,
  Shield,
  Activity,
  Globe,
  Star,
  Heart,
  Check,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import type { Block } from "@/lib/types";
import * as S from "./styles";

const ICONS: Record<string, LucideIcon> = {
  palette: Palette,
  layout: Layout,
  code: Code,
  zap: Zap,
  shield: Shield,
  activity: Activity,
  globe: Globe,
  star: Star,
  heart: Heart,
  check: Check,
};

function iconFor(name: string): LucideIcon {
  return ICONS[name] ?? Sparkles;
}

function Paragraphs({ text }: { text: string }) {
  if (text && text.includes("<")) {
    return <S.TextBody dangerouslySetInnerHTML={{ __html: text }} />;
  }
  const parts = (text || "").split(/\n{2,}/).filter(Boolean);
  return (
    <S.TextBody>
      {parts.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </S.TextBody>
  );
}

export default function BlockRenderer({
  block,
  primary,
  accent,
}: {
  block: Block;
  primary: string;
  accent: string;
}) {
  const p = block.props || {};

  switch (block.type) {
    case "hero":
      return (
        <S.HeroSection $primary={primary} $accent={accent}>
          <S.HeroInner>
            <S.HeroCopy>
              {p.eyebrow && <S.HeroEyebrow>{p.eyebrow}</S.HeroEyebrow>}
              <S.HeroTitle>{p.title}</S.HeroTitle>
              {p.subtitle && <S.HeroText>{p.subtitle}</S.HeroText>}
              {p.ctaLabel && (
                <S.HeroCta href={p.ctaHref || "#"} $fg={primary}>
                  {p.ctaLabel} <ArrowRight size={16} />
                </S.HeroCta>
              )}
            </S.HeroCopy>
            <S.HeroMedia>
              {p.image ? (
                <S.HeroImage src={p.image} alt={p.title || ""} />
              ) : (
                <S.HeroPlaceholder />
              )}
            </S.HeroMedia>
          </S.HeroInner>
        </S.HeroSection>
      );

    case "text":
      return (
        <S.Section $tight>
          <S.Container>
            <S.TextWrap $align={p.align || "left"}>
              {p.title && <S.TextTitle>{p.title}</S.TextTitle>}
              <Paragraphs text={p.body || ""} />
            </S.TextWrap>
          </S.Container>
        </S.Section>
      );

    case "image":
      return (
        <S.Section $tight>
          <S.Container>
            <S.Figure>
              {p.src ? (
                <S.Image src={p.src} alt={p.alt || ""} />
              ) : (
                <S.ImgPlaceholder $primary={primary} $accent={accent} />
              )}
              {p.caption && <S.Caption>{p.caption}</S.Caption>}
            </S.Figure>
          </S.Container>
        </S.Section>
      );

    case "features": {
      const items: any[] = Array.isArray(p.items) ? p.items : [];
      return (
        <S.Section>
          <S.Container>
            {(p.title || p.subtitle) && (
              <S.SectionHead>
                {p.title && <S.SectionTitle>{p.title}</S.SectionTitle>}
                {p.subtitle && <S.SectionSub>{p.subtitle}</S.SectionSub>}
              </S.SectionHead>
            )}
            <S.FeaturesGrid>
              {items.map((item, i) => {
                const Icon = iconFor(item.icon);
                return (
                  <S.FeatureCard key={i}>
                    <S.FeatureIcon $primary={primary}>
                      <Icon size={22} />
                    </S.FeatureIcon>
                    <S.FeatureTitle>{item.title}</S.FeatureTitle>
                    <S.FeatureText>{item.text}</S.FeatureText>
                  </S.FeatureCard>
                );
              })}
            </S.FeaturesGrid>
          </S.Container>
        </S.Section>
      );
    }

    case "cta":
      return (
        <S.Section $tight>
          <S.Container>
            <S.CtaPanel $primary={primary} $accent={accent}>
              <S.CtaTitle>{p.title}</S.CtaTitle>
              {p.subtitle && <S.CtaText>{p.subtitle}</S.CtaText>}
              {p.ctaLabel && (
                <S.CtaBtn href={p.ctaHref || "#"} $fg={primary}>
                  {p.ctaLabel} <ArrowRight size={16} />
                </S.CtaBtn>
              )}
            </S.CtaPanel>
          </S.Container>
        </S.Section>
      );

    case "gallery": {
      const images: any[] = Array.isArray(p.images) ? p.images : [];
      return (
        <S.Section>
          <S.Container>
            {p.title && (
              <S.SectionHead>
                <S.SectionTitle>{p.title}</S.SectionTitle>
              </S.SectionHead>
            )}
            <S.GalleryGrid>
              {images.map((img, i) => (
                <S.GalleryItem key={i}>
                  {img.src ? (
                    <img src={img.src} alt={img.alt || ""} />
                  ) : (
                    <S.GalleryPlaceholder $primary={primary} $accent={accent} />
                  )}
                </S.GalleryItem>
              ))}
            </S.GalleryGrid>
          </S.Container>
        </S.Section>
      );
    }

    case "quote":
      return (
        <S.Section>
          <S.Container>
            <S.QuoteBlock>
              <S.QuoteText $primary={primary}>{p.text}</S.QuoteText>
              {p.author && <S.QuoteAuthor>— {p.author}</S.QuoteAuthor>}
            </S.QuoteBlock>
          </S.Container>
        </S.Section>
      );

    case "divider":
      return (
        <S.Section $tight>
          <S.DividerLine />
        </S.Section>
      );

    case "spacer":
      return <S.SpacerBox $h={Number(p.height) || 40} />;

    default:
      return null;
  }
}
