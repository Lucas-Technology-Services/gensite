import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Section = styled.section`
  padding: 96px 28px;
  background: ${theme.colors.surface};

  @media (max-width: 720px) {
    padding: 60px 18px;
  }
`;

export const Inner = styled.div`
  max-width: 1160px;
  margin: 0 auto;
`;

export const Head = styled.div`
  text-align: center;
  max-width: 640px;
  margin: 0 auto 56px;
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
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  padding: 26px;
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${theme.colors.borderStrong};
    box-shadow: ${theme.shadows.md};
  }
`;

export const IconBox = styled.div<{ $bg: string; $fg: string }>`
  width: 46px;
  height: 46px;
  border-radius: 13px;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
`;

export const CardTitle = styled.h3`
  font-size: 17px;
  font-weight: 700;
  color: ${theme.colors.text};
  margin-bottom: 8px;
  letter-spacing: -0.01em;
`;

export const CardText = styled.p`
  font-size: 14.5px;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
`;
