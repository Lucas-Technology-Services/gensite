import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

export const Container = styled.aside`
  width: 264px;
  flex-shrink: 0;
  height: 100vh;
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  background: ${theme.colors.dark};
  border-right: 1px solid ${theme.colors.darkBorder};
  padding: 22px 16px;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const BrandRow = styled.div`
  padding: 4px 8px 22px;
`;

export const SectionLabel = styled.span`
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(148, 163, 184, 0.7);
  padding: 0 12px;
  margin: 14px 0 8px;
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const NavItem = styled(Link)<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: ${theme.radii.md};
  font-size: 14.5px;
  font-weight: 500;
  color: ${({ $active }) => ($active ? "#ffffff" : "rgba(203, 213, 225, 0.78)")};
  background: ${({ $active }) =>
    $active ? "rgba(99, 102, 241, 0.22)" : "transparent"};
  border: 1px solid
    ${({ $active }) => ($active ? "rgba(99, 102, 241, 0.5)" : "transparent")};
  transition: all 0.16s ease;

  svg {
    color: ${({ $active }) => ($active ? "#a5b4fc" : "rgba(148, 163, 184, 0.9)")};
  }

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    color: #fff;
  }
`;

export const Spacer = styled.div`
  flex: 1;
`;

export const TenantCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${theme.colors.darkBorder};
  border-radius: ${theme.radii.lg};
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const TenantRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const TenantAvatar = styled.span<{ $color: string }>`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: ${({ $color }) => $color};
  color: #fff;
  font-weight: 700;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const TenantMeta = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  overflow: hidden;
`;

export const TenantName = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const TenantPlan = styled.span`
  font-size: 11.5px;
  color: rgba(148, 163, 184, 0.9);
  text-transform: capitalize;
`;

export const BackLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(203, 213, 225, 0.85);
  padding: 8px 12px;
  border-radius: ${theme.radii.md};

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    color: #fff;
  }
`;
