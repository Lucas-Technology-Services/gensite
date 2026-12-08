import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 26px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  padding: 20px;
  box-shadow: ${theme.shadows.sm};
`;

export const StatTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

export const StatIcon = styled.div<{ $bg: string; $fg: string }>`
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const StatValue = styled.div`
  font-family: ${theme.fonts.display};
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${theme.colors.text};
  line-height: 1;
`;

export const StatLabel = styled.div`
  font-size: 13px;
  font-weight: 600;
  color: ${theme.colors.textMuted};
  margin-top: 6px;
`;

export const StatSub = styled.div`
  font-size: 12px;
  color: ${theme.colors.textFaint};
  margin-top: 3px;
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 20px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Panel = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;
`;

export const PanelHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid ${theme.colors.border};
`;

export const PanelTitle = styled.h2`
  font-size: 14.5px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const PanelLink = styled.a`
  font-size: 12.5px;
  font-weight: 600;
  color: ${theme.colors.primary};
  display: inline-flex;
  align-items: center;
  gap: 4px;
`;

export const SiteRow = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 14px 20px;
  border-bottom: 1px solid ${theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

export const SiteDot = styled.span<{ $color: string }>`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: ${({ $color }) => $color};
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const SiteMeta = styled.div`
  min-width: 0;
  flex: 1;
`;

export const SiteName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SiteSub = styled.div`
  font-size: 12px;
  color: ${theme.colors.textFaint};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const SiteAction = styled.a`
  font-size: 12.5px;
  font-weight: 600;
  color: ${theme.colors.primary};
  padding: 6px 10px;
  border-radius: 8px;
  flex-shrink: 0;

  &:hover {
    background: ${theme.colors.primarySoft};
  }
`;

export const Quick = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const QuickBtn = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 14px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
  transition: border-color 0.15s ease, background 0.15s ease;

  &:hover {
    border-color: ${theme.colors.borderStrong};
    background: ${theme.colors.surfaceAlt};
  }
`;

export const QuickIcon = styled.span<{ $bg: string; $fg: string }>`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: ${({ $bg }) => $bg};
  color: ${({ $fg }) => $fg};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const QuickText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.3;
`;

export const QuickTitle = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const QuickSub = styled.span`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
`;
