import styled from "styled-components";
import { theme } from "@/lib/theme";

export const PageWrap = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  color: #0f172a;
`;

export const Header = styled.header<{ $primary: string }>`
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${theme.colors.border};
`;

export const HeaderInner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  height: 64px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const Brand = styled.a<{ $primary: string }>`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: ${theme.fonts.display};
  font-weight: 800;
  font-size: 16.5px;
  letter-spacing: -0.02em;
  color: #0f172a;
`;

export const BrandMark = styled.span<{ $primary: string; $accent: string }>`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: linear-gradient(135deg, ${({ $primary }) => $primary}, ${({ $accent }) => $accent});
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 720px) {
    display: none;
  }
`;

export const NavLink = styled.a<{ $active?: boolean; $primary: string }>`
  padding: 8px 13px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  color: ${({ $active }) => ($active ? "#0f172a" : "#5b6478")};
  background: ${({ $active, $primary }) =>
    $active ? `${$primary}14` : "transparent"};
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    color: #0f172a;
    background: ${theme.colors.surfaceAlt};
  }
`;

export const HeaderCta = styled.a<{ $primary: string }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  background: ${({ $primary }) => $primary};
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
  }

  @media (max-width: 720px) {
    display: none;
  }
`;

export const Main = styled.main`
  flex: 1;
`;

export const Footer = styled.footer`
  border-top: 1px solid ${theme.colors.border};
  background: #0b1020;
  color: #94a3b8;
  padding: 40px 24px;
`;

export const FooterInner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const FooterBrand = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const FooterName = styled.span`
  color: #fff;
  font-weight: 700;
  font-size: 14.5px;
`;

export const FooterText = styled.span`
  font-size: 12.5px;
`;

export const FooterCredit = styled.a`
  font-size: 12.5px;
  color: #94a3b8;

  strong {
    color: #c7d2fe;
  }

  &:hover strong {
    color: #fff;
  }
`;

export const State = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  padding: 24px;
`;

export const StateTitle = styled.h1`
  font-family: ${theme.fonts.display};
  font-size: 26px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const StateText = styled.p`
  font-size: 14.5px;
  color: ${theme.colors.textMuted};
  max-width: 360px;
  line-height: 1.5;
`;

export const StateLink = styled.a`
  margin-top: 8px;
  padding: 11px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
  background: ${theme.gradients.brand};
`;
