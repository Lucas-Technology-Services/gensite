import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

export const Container = styled.footer`
  border-top: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
  padding: 56px 28px 32px;

  @media (max-width: 720px) {
    padding: 40px 18px 28px;
  }
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const Top = styled.div`
  display: grid;
  grid-template-columns: 1.4fr repeat(3, 1fr);
  gap: 40px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }
`;

export const BrandCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 300px;
`;

export const Tagline = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
`;

export const Col = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ColTitle = styled.h4`
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${theme.colors.textFaint};
  margin-bottom: 4px;
`;

export const FooterLink = styled(Link)`
  font-size: 14px;
  color: ${theme.colors.textMuted};
  transition: color 0.16s ease;

  &:hover {
    color: ${theme.colors.primary};
  }
`;

export const Bottom = styled.div`
  margin-top: 44px;
  padding-top: 22px;
  border-top: 1px solid ${theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const Copyright = styled.span`
  font-size: 13px;
  color: ${theme.colors.textFaint};
`;

export const Badge = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: ${theme.colors.primary};
  background: ${theme.colors.primarySoft};
  padding: 6px 12px;
  border-radius: ${theme.radii.pill};
`;
