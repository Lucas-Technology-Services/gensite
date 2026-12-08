import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Section = styled.section<{ $tight?: boolean }>`
  padding: ${({ $tight }) => ($tight ? "40px 24px" : "80px 24px")};
  width: 100%;

  @media (max-width: 640px) {
    padding: ${({ $tight }) => ($tight ? "28px 18px" : "52px 18px")};
  }
`;

export const Container = styled.div`
  max-width: 1080px;
  margin: 0 auto;
`;

/* ---------- Hero ---------- */

export const HeroSection = styled.section<{ $primary: string; $accent: string }>`
  position: relative;
  overflow: hidden;
  padding: 84px 24px;
  background: linear-gradient(135deg, ${({ $primary }) => $primary}, ${({ $accent }) => $accent});
  color: #fff;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      700px 400px at 85% 0%,
      rgba(255, 255, 255, 0.22),
      transparent 60%
    );
    pointer-events: none;
  }

  @media (max-width: 640px) {
    padding: 56px 18px;
  }
`;

export const HeroInner = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1080px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 48px;
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const HeroCopy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const HeroEyebrow = styled.span`
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 6px 13px;
  border-radius: 999px;
  margin-bottom: 18px;
`;

export const HeroTitle = styled.h1`
  font-family: ${theme.fonts.display};
  font-size: clamp(30px, 4.2vw, 50px);
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 18px;
`;

export const HeroText = styled.p`
  font-size: clamp(15px, 1.6vw, 17.5px);
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 26px;
  max-width: 500px;
`;

export const HeroCta = styled.a<{ $fg: string }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 26px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14.5px;
  background: #fff;
  color: ${({ $fg }) => $fg || "#111827"};
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.18);

  &:hover {
    transform: translateY(-2px);
  }
`;

export const HeroMedia = styled.div`
  position: relative;
`;

export const HeroImage = styled.img`
  width: 100%;
  height: 340px;
  object-fit: cover;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.28);

  @media (max-width: 860px) {
    height: 260px;
  }
`;

export const HeroPlaceholder = styled.div`
  width: 100%;
  height: 340px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.28),
    rgba(255, 255, 255, 0.08)
  );
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.22);

  @media (max-width: 860px) {
    height: 220px;
  }
`;

/* ---------- Text ---------- */

export const SectionHead = styled.div`
  text-align: center;
  max-width: 620px;
  margin: 0 auto 44px;
`;

export const SectionTitle = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.16;
  color: #0f172a;
  margin-bottom: 10px;
`;

export const SectionSub = styled.p`
  font-size: 15.5px;
  line-height: 1.6;
  color: #5b6478;
`;

export const TextWrap = styled.div<{ $align: "left" | "center" | "right" }>`
  max-width: 760px;
  margin: 0 auto;
  text-align: ${({ $align }) => $align};
`;

export const TextTitle = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(22px, 2.8vw, 30px);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #0f172a;
  margin-bottom: 14px;
`;

export const TextBody = styled.div`
  font-size: 16px;
  line-height: 1.75;
  color: #3f4859;

  p {
    margin-bottom: 14px;
  }

  p:last-child {
    margin-bottom: 0;
  }
`;

/* ---------- Image ---------- */

export const Figure = styled.figure`
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
`;

export const Image = styled.img`
  width: 100%;
  border-radius: 16px;
  border: 1px solid ${theme.colors.border};
  box-shadow: ${theme.shadows.md};
`;

export const ImgPlaceholder = styled.div<{ $primary: string; $accent: string }>`
  width: 100%;
  height: 320px;
  border-radius: 16px;
  background: linear-gradient(135deg, ${({ $primary }) => $primary}22, ${({ $accent }) => $accent}33);
  border: 1px dashed ${({ $primary }) => $primary}55;
`;

export const Caption = styled.figcaption`
  margin-top: 12px;
  font-size: 13.5px;
  color: #8a93a6;
`;

/* ---------- Features ---------- */

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.div`
  padding: 26px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid ${theme.colors.border};
  box-shadow: ${theme.shadows.sm};
`;

export const FeatureIcon = styled.div<{ $primary: string }>`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: ${({ $primary }) => $primary}1a;
  color: ${({ $primary }) => $primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`;

export const FeatureTitle = styled.h3`
  font-size: 16.5px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 7px;
`;

export const FeatureText = styled.p`
  font-size: 14.5px;
  line-height: 1.6;
  color: #5b6478;
`;

/* ---------- CTA ---------- */

export const CtaPanel = styled.div<{ $primary: string; $accent: string }>`
  border-radius: 22px;
  padding: 56px 32px;
  text-align: center;
  color: #fff;
  background: linear-gradient(135deg, ${({ $primary }) => $primary}, ${({ $accent }) => $accent});

  @media (max-width: 640px) {
    padding: 40px 22px;
  }
`;

export const CtaTitle = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
`;

export const CtaText = styled.p`
  font-size: 15.5px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 26px;
`;

export const CtaBtn = styled.a<{ $fg: string }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 28px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14.5px;
  background: #fff;
  color: ${({ $fg }) => $fg};
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.18);
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

/* ---------- Gallery ---------- */

export const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const GalleryItem = styled.div`
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surfaceAlt};

  img {
    width: 100%;
    height: 220px;
    object-fit: cover;
    display: block;
  }
`;

export const GalleryPlaceholder = styled.div<{ $primary: string; $accent: string }>`
  width: 100%;
  height: 220px;
  background: linear-gradient(135deg, ${({ $primary }) => $primary}33, ${({ $accent }) => $accent}44);
`;

/* ---------- Quote ---------- */

export const QuoteBlock = styled.blockquote`
  max-width: 760px;
  margin: 0 auto;
  text-align: center;
  padding: 0 12px;
`;

export const QuoteText = styled.p<{ $primary: string }>`
  font-family: ${theme.fonts.display};
  font-size: clamp(20px, 2.6vw, 28px);
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: #0f172a;
  margin-bottom: 16px;

  &::before {
    content: "“";
    color: ${({ $primary }) => $primary};
  }

  &::after {
    content: "”";
    color: ${({ $primary }) => $primary};
  }
`;

export const QuoteAuthor = styled.cite`
  font-size: 13.5px;
  font-weight: 600;
  font-style: normal;
  color: #8a93a6;
`;

/* ---------- Divider / Spacer ---------- */

export const DividerLine = styled.hr`
  max-width: 1080px;
  margin: 0 auto;
  border: none;
  border-top: 1px solid ${theme.colors.border};
`;

export const SpacerBox = styled.div<{ $h: number }>`
  height: ${({ $h }) => $h}px;
`;
