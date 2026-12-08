import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Bar = styled.header`
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 16px;
  background: ${theme.colors.surface};
  border-bottom: 1px solid ${theme.colors.border};
  flex-shrink: 0;
  z-index: 20;
`;

export const Group = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

export const BackBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${theme.radii.md};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textMuted};
  background: ${theme.colors.surfaceAlt};
  flex-shrink: 0;

  &:hover {
    background: ${theme.colors.border};
    color: ${theme.colors.text};
  }
`;

export const Divider = styled.span`
  width: 1px;
  height: 26px;
  background: ${theme.colors.border};
`;

export const Meta = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  min-width: 0;
`;

export const PageTitle = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 220px;
`;

export const SiteName = styled.span`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 220px;
`;

export const DeviceToggle = styled.div`
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceAlt};
  border: 1px solid ${theme.colors.border};

  @media (max-width: 900px) {
    display: none;
  }
`;

export const DeviceBtn = styled.button<{ $active?: boolean }>`
  width: 34px;
  height: 30px;
  border-radius: ${theme.radii.sm};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.textFaint};
  background: ${({ $active }) =>
    $active ? theme.colors.surface : "transparent"};
  box-shadow: ${({ $active }) => ($active ? theme.shadows.sm : "none")};
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const GhostIconBtn = styled.button`
  height: 36px;
  padding: 0 12px;
  border-radius: ${theme.radii.md};
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: ${theme.colors.textMuted};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};

  &:hover {
    background: ${theme.colors.surfaceAlt};
    color: ${theme.colors.text};
  }

  span {
    @media (max-width: 1100px) {
      display: none;
    }
  }
`;

export const PublishBtn = styled.button<{ $published?: boolean }>`
  height: 36px;
  padding: 0 16px;
  border-radius: ${theme.radii.md};
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  background: ${({ $published }) =>
    $published ? theme.colors.success : theme.gradients.brand};
  box-shadow: ${({ $published }) =>
    $published ? "0 8px 18px rgba(22,163,74,0.28)" : "0 8px 18px rgba(79,70,229,0.28)"};
  transition: transform 0.15s ease;

  &:hover {
    transform: translateY(-1px);
  }
`;

export const SavedTag = styled.span`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
  display: inline-flex;
  align-items: center;
  gap: 5px;

  @media (max-width: 1100px) {
    display: none;
  }
`;
