import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
  flex-wrap: wrap;
`;

export const TableWrap = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const THead = styled.thead`
  background: ${theme.colors.surfaceAlt};
`;

export const TH = styled.th`
  text-align: left;
  padding: 12px 18px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${theme.colors.textFaint};
  white-space: nowrap;
`;

export const TBody = styled.tbody``;

export const TRow = styled.tr`
  border-top: 1px solid ${theme.colors.border};

  &:hover {
    background: #fafbff;
  }
`;

export const TD = styled.td`
  padding: 14px 18px;
  font-size: 13.5px;
  color: ${theme.colors.textMuted};
  vertical-align: middle;
`;

export const PageCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const PageIcon = styled.span`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: ${theme.colors.primarySoft};
  color: ${theme.colors.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const PageMeta = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.35;
`;

export const PageTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const PagePath = styled.span`
  font-size: 12px;
  color: ${theme.colors.textFaint};
  font-family: ui-monospace, monospace;
`;

export const SiteTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: ${theme.colors.text};
`;

export const SiteDot = styled.span<{ $color: string }>`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

export const RowActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  justify-content: flex-end;
`;

export const FormStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
