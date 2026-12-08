import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Area = styled.div`
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  background: #eef1f7;
  padding: 26px;
  display: flex;
  justify-content: center;

  @media (max-width: 640px) {
    padding: 12px;
  }
`;

export const Frame = styled.div<{ $device: "desktop" | "tablet" | "mobile" }>`
  width: ${({ $device }) =>
    $device === "mobile" ? "390px" : $device === "tablet" ? "820px" : "100%"};
  max-width: 100%;
  align-self: flex-start;
  background: #fff;
  border-radius: ${({ $device }) => ($device === "desktop" ? "14px" : "22px")};
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);
  overflow: hidden;
  transition: width 0.25s ease;
`;

export const BrowserBar = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 14px;
  background: #f8fafc;
  border-bottom: 1px solid ${theme.colors.border};
`;

export const Dot = styled.span<{ $c: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $c }) => $c};
`;

export const Url = styled.span`
  margin-left: 12px;
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
  background: #fff;
  border: 1px solid ${theme.colors.border};
  padding: 4px 14px;
  border-radius: 999px;
`;

export const Surface = styled.div`
  min-height: 400px;
`;

export const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  padding: 90px 24px;
  color: ${theme.colors.textMuted};
`;

export const EmptyTitle = styled.h3`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const EmptyText = styled.p`
  font-size: 13.5px;
  max-width: 300px;
  line-height: 1.5;
`;

export const BlockWrap = styled.div<{ $selected?: boolean }>`
  position: relative;
  outline: ${({ $selected }) =>
    $selected ? `2px solid ${theme.colors.primary}` : "2px solid transparent"};
  outline-offset: -2px;
  transition: outline-color 0.12s ease;
  cursor: pointer;

  &:hover {
    outline: ${({ $selected }) =>
      $selected
        ? `2px solid ${theme.colors.primary}`
        : `2px solid ${theme.colors.borderStrong}`};
  }
`;

export const BlockBadge = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.03em;
  color: #fff;
  background: ${theme.colors.primary};
  padding: 3px 9px;
  border-radius: 0 0 8px 0;
  pointer-events: none;
`;

export const Controls = styled.div<{ $visible?: boolean }>`
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 3;
  display: ${({ $visible }) => ($visible ? "flex" : "none")};
  gap: 3px;
  background: #fff;
  border: 1px solid ${theme.colors.border};
  border-radius: 9px;
  padding: 3px;
  box-shadow: ${theme.shadows.sm};
`;

export const CtrlBtn = styled.button`
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textMuted};
  background: transparent;

  &:hover {
    background: ${theme.colors.surfaceAlt};
    color: ${theme.colors.text};
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;
