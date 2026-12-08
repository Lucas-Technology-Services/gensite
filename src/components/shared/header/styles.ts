import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

export const Container = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid ${theme.colors.border};
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  height: 72px;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 720px) {
    height: 64px;
    padding: 0 18px;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;

  @media (max-width: 860px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-size: 14.5px;
  font-weight: 500;
  color: ${theme.colors.textMuted};
  transition: color 0.18s ease;

  &:hover {
    color: ${theme.colors.text};
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 860px) {
    display: none;
  }
`;

export const GhostLink = styled(Link)`
  font-size: 14.5px;
  font-weight: 600;
  color: ${theme.colors.text};
  padding: 9px 16px;
  border-radius: ${theme.radii.pill};
  transition: background 0.18s ease;

  &:hover {
    background: ${theme.colors.surfaceAlt};
  }
`;

export const PrimaryLink = styled(Link)`
  font-size: 14.5px;
  font-weight: 600;
  color: #fff;
  padding: 10px 18px;
  border-radius: ${theme.radii.pill};
  background: ${theme.gradients.brand};
  box-shadow: 0 8px 20px rgba(79, 70, 229, 0.28);
  transition: transform 0.16s ease, box-shadow 0.16s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 26px rgba(79, 70, 229, 0.36);
  }
`;

export const Hamburger = styled.button`
  display: none;
  width: 42px;
  height: 42px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceAlt};
  color: ${theme.colors.text};
  align-items: center;
  justify-content: center;

  @media (max-width: 860px) {
    display: inline-flex;
  }
`;

export const MobileMenu = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: 860px) {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: ${({ $open }) => ($open ? "12px 18px 20px" : "0 18px")};
    border-top: ${({ $open }) =>
      $open ? `1px solid ${theme.colors.border}` : "none"};
    background: ${theme.colors.surface};
    max-height: ${({ $open }) => ($open ? "420px" : "0")};
    overflow: hidden;
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    transition: max-height 0.28s ease, opacity 0.2s ease;
  }
`;

export const MobileLink = styled(Link)`
  padding: 12px 10px;
  border-radius: ${theme.radii.md};
  font-weight: 500;
  color: ${theme.colors.textMuted};

  &:hover {
    background: ${theme.colors.surfaceAlt};
    color: ${theme.colors.text};
  }
`;

export const MobileCta = styled(Link)`
  margin-top: 8px;
  text-align: center;
  padding: 13px;
  border-radius: ${theme.radii.md};
  font-weight: 700;
  color: #fff;
  background: ${theme.gradients.brand};
`;
