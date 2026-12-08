import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Panel = styled.aside`
  width: 264px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: ${theme.colors.surface};
  border-right: 1px solid ${theme.colors.border};
  overflow: hidden;

  @media (max-width: 1100px) {
    display: none;
  }
`;

export const Scroll = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 14px;
`;

export const SectionLabel = styled.div`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${theme.colors.textFaint};
  margin: 4px 4px 10px;
`;

export const Palette = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 22px;
`;

export const PaletteBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 8px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
  color: ${theme.colors.textMuted};
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: ${theme.colors.primary};
    background: ${theme.colors.primarySoft};
    color: ${theme.colors.primary};
  }
`;

export const PaletteIcon = styled.span`
  display: inline-flex;
`;

export const PaletteLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
`;

export const BlocksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const BlockRow = styled.div<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 10px;
  border-radius: ${theme.radii.sm};
  cursor: pointer;
  border: 1px solid
    ${({ $active }) => ($active ? theme.colors.primary : "transparent")};
  background: ${({ $active }) =>
    $active ? theme.colors.primarySoft : "transparent"};

  &:hover {
    background: ${({ $active }) =>
      $active ? theme.colors.primarySoft : theme.colors.surfaceAlt};
  }
`;

export const RowIcon = styled.span<{ $active?: boolean }>`
  display: inline-flex;
  color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.textFaint};
`;

export const RowLabel = styled.span<{ $active?: boolean }>`
  flex: 1;
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const RowBtns = styled.div`
  display: flex;
  align-items: center;
  gap: 1px;
`;

export const RowBtn = styled.button`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textFaint};
  background: transparent;

  &:hover {
    background: rgba(15, 23, 42, 0.06);
    color: ${theme.colors.text};
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;

export const EmptyHint = styled.div`
  font-size: 12.5px;
  color: ${theme.colors.textFaint};
  text-align: center;
  padding: 16px 8px;
  line-height: 1.5;
`;
