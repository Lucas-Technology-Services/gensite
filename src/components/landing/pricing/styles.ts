import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

export const Section = styled.section`
  padding: 96px 28px;
  background: ${theme.colors.surfaceAlt};

  @media (max-width: 720px) {
    padding: 60px 18px;
  }
`;

export const Inner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
`;

export const Head = styled.div`
  text-align: center;
  max-width: 600px;
  margin: 0 auto 52px;
`;

export const Kicker = styled.span`
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.primary};
  margin-bottom: 14px;
`;

export const Title = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(28px, 3.6vw, 42px);
  font-weight: 800;
  letter-spacing: -0.025em;
  color: ${theme.colors.text};
  line-height: 1.12;
  margin-bottom: 14px;
`;

export const Subtitle = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
  align-items: stretch;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    max-width: 440px;
    margin: 0 auto;
  }
`;

export const Plan = styled.div<{ $featured?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 30px 26px;
  border-radius: ${theme.radii.xl};
  background: ${({ $featured }) =>
    $featured ? theme.colors.dark : theme.colors.surface};
  color: ${({ $featured }) => ($featured ? "#fff" : theme.colors.text)};
  border: 1px solid
    ${({ $featured }) => ($featured ? "transparent" : theme.colors.border)};
  box-shadow: ${({ $featured }) =>
    $featured ? "0 30px 60px rgba(15,23,42,0.35)" : theme.shadows.sm};
`;

export const Tag = styled.span`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: #fff;
  background: ${theme.gradients.brand};
  padding: 6px 14px;
  border-radius: 999px;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.4);
`;

export const PlanName = styled.h3<{ $featured?: boolean }>`
  font-size: 16px;
  font-weight: 700;
  color: ${({ $featured }) => ($featured ? "#c7d2fe" : theme.colors.textMuted)};
  margin-bottom: 10px;
`;

export const Price = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 6px;
`;

export const Amount = styled.span`
  font-family: ${theme.fonts.display};
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.03em;
`;

export const Period = styled.span<{ $featured?: boolean }>`
  font-size: 13px;
  color: ${({ $featured }) => ($featured ? "#94a3b8" : theme.colors.textFaint)};
`;

export const PlanDesc = styled.p<{ $featured?: boolean }>`
  font-size: 13.5px;
  line-height: 1.5;
  color: ${({ $featured }) => ($featured ? "#94a3b8" : theme.colors.textMuted)};
  margin-bottom: 22px;
`;

export const FeatureList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 26px;
  flex: 1;
`;

export const Feature = styled.li<{ $featured?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: ${({ $featured }) => ($featured ? "#e2e8f0" : theme.colors.text)};

  svg {
    color: ${({ $featured }) => ($featured ? "#818cf8" : theme.colors.primary)};
    flex-shrink: 0;
  }
`;

export const Cta = styled(Link)<{ $featured?: boolean }>`
  display: block;
  text-align: center;
  padding: 13px;
  border-radius: ${theme.radii.md};
  font-weight: 700;
  font-size: 14.5px;
  transition: transform 0.16s ease, background 0.16s ease;

  ${({ $featured }) =>
    $featured
      ? `
        color: #fff;
        background: ${theme.gradients.brand};
        box-shadow: 0 12px 26px rgba(79,70,229,0.5);
        &:hover { transform: translateY(-2px); }
      `
      : `
        color: ${theme.colors.text};
        background: ${theme.colors.surfaceAlt};
        border: 1px solid ${theme.colors.border};
        &:hover { background: ${theme.colors.primarySoft}; color: ${theme.colors.primary}; }
      `}
`;
