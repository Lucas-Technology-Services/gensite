import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Shell = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${theme.colors.bg};
`;

export const Main = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const Topbar = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 28px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${theme.colors.border};

  @media (max-width: 640px) {
    padding: 0 16px;
  }
`;

export const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const MobileBrand = styled.div`
  display: none;

  @media (max-width: 1024px) {
    display: inline-flex;
  }
`;

export const Hamburger = styled.button`
  display: none;
  width: 40px;
  height: 40px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceAlt};
  color: ${theme.colors.text};
  align-items: center;
  justify-content: center;

  @media (max-width: 1024px) {
    display: inline-flex;
  }
`;

export const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13.5px;
  color: ${theme.colors.textFaint};
  font-weight: 500;

  strong {
    color: ${theme.colors.text};
    font-weight: 600;
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const UserChip = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
`;

export const UserAvatar = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: ${theme.gradients.brand};
  color: #fff;
  font-size: 12.5px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const UserName = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: ${theme.colors.text};

  @media (max-width: 640px) {
    display: none;
  }
`;

export const Content = styled.main`
  flex: 1;
  padding: 28px;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: 640px) {
    padding: 18px;
  }
`;

export const DrawerOverlay = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: 1024px) {
    display: ${({ $open }) => ($open ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: rgba(11, 16, 32, 0.55);
    backdrop-filter: blur(2px);
    z-index: 90;
  }
`;

export const Drawer = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: 1024px) {
    display: flex;
    flex-direction: column;
    gap: 4px;
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 280px;
    background: ${theme.colors.dark};
    padding: 20px 16px;
    z-index: 100;
    transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
    transition: transform 0.26s ease;
  }
`;

export const DrawerBrand = styled.div`
  padding: 4px 8px 18px;
`;

export const DrawerItem = styled.a<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: ${theme.radii.md};
  font-size: 14.5px;
  font-weight: 500;
  color: ${({ $active }) => ($active ? "#fff" : "rgba(203, 213, 225, 0.8)")};
  background: ${({ $active }) =>
    $active ? "rgba(99, 102, 241, 0.22)" : "transparent"};

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    color: #fff;
  }
`;
