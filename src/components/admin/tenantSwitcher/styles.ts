import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Wrapper = styled.div`
  position: relative;
`;

export const Trigger = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px 7px 8px;
  border-radius: ${theme.radii.pill};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  transition: border-color 0.16s ease, box-shadow 0.16s ease;

  &:hover {
    border-color: ${theme.colors.borderStrong};
    box-shadow: ${theme.shadows.sm};
  }
`;

export const Avatar = styled.span<{ $color: string; $size?: number }>`
  width: ${({ $size = 28 }) => $size}px;
  height: ${({ $size = 28 }) => $size}px;
  border-radius: 9px;
  background: ${({ $color }) => $color};
  color: #fff;
  font-weight: 700;
  font-size: 11.5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const Name = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: ${theme.colors.text};
  max-width: 140px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: 640px) {
    display: none;
  }
`;

export const Dropdown = styled.div<{ $open: boolean }>`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 280px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.lg};
  padding: 8px;
  z-index: 60;
  display: ${({ $open }) => ($open ? "block" : "none")};
`;

export const DropLabel = styled.span`
  display: block;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${theme.colors.textFaint};
  padding: 8px 10px 6px;
`;

export const Item = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border-radius: ${theme.radii.md};
  text-align: left;
  background: ${({ $active }) => ($active ? theme.colors.primarySoft : "transparent")};

  &:hover {
    background: ${({ $active }) =>
      $active ? theme.colors.primarySoft : theme.colors.surfaceAlt};
  }
`;

export const ItemMeta = styled.span`
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  overflow: hidden;
`;

export const ItemName = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ItemPlan = styled.span`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
  text-transform: capitalize;
`;

export const Divider = styled.div`
  height: 1px;
  background: ${theme.colors.border};
  margin: 8px 4px;
`;

export const NewForm = styled.form`
  display: flex;
  gap: 8px;
  padding: 4px;
`;

export const NewInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 9px 11px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  font-size: 13.5px;
  background: ${theme.colors.surfaceAlt};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

export const NewBtn = styled.button`
  padding: 9px 12px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.primary};
  color: #fff;
  font-size: 13px;
  font-weight: 600;

  &:hover {
    background: ${theme.colors.primaryHover};
  }
`;
