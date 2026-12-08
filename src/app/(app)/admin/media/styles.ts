import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Tabs = styled.div`
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceAlt};
  border: 1px solid ${theme.colors.border};
`;

export const Tab = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 15px;
  border-radius: ${theme.radii.sm};
  font-size: 13px;
  font-weight: 600;
  color: ${({ $active }) =>
    $active ? theme.colors.text : theme.colors.textMuted};
  background: ${({ $active }) =>
    $active ? theme.colors.surface : "transparent"};
  box-shadow: ${({ $active }) =>
    $active ? theme.shadows.sm : "none"};
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
`;

export const TextGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

export const TextCard = styled.div`
  display: flex;
  flex-direction: column;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.sm};
  padding: 18px;
`;

export const TextTop = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 12px;
`;

export const TextIcon = styled.span`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${theme.colors.successSoft};
  color: ${theme.colors.success};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const TextName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${theme.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const TextDate = styled.div`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
`;

export const TextPreview = styled.p`
  font-size: 13px;
  line-height: 1.6;
  color: ${theme.colors.textMuted};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 62px;
  margin-bottom: 14px;
`;

export const TextFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid ${theme.colors.border};
  margin-top: auto;
`;

export const MediaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const MediaCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.sm};
`;

export const Thumb = styled.div`
  height: 130px;
  background: ${theme.colors.surfaceAlt};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const MediaBody = styled.div`
  padding: 12px;
`;

export const MediaName = styled.div`
  font-size: 12.5px;
  font-weight: 600;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const MediaMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 11px;
  color: ${theme.colors.textFaint};
`;

export const DropZone = styled.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 28px;
  border-radius: ${theme.radii.md};
  border: 1.5px dashed ${theme.colors.borderStrong};
  background: ${theme.colors.surfaceAlt};
  color: ${theme.colors.textMuted};
  cursor: pointer;
  text-align: center;
  transition: border-color 0.15s ease, background 0.15s ease;

  &:hover {
    border-color: ${theme.colors.primary};
    background: ${theme.colors.primarySoft};
  }

  input {
    display: none;
  }
`;

export const DropText = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const DropHint = styled.span`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
`;

export const FormStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const PreviewBox = styled.div`
  max-height: 160px;
  overflow: auto;
  padding: 12px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surfaceAlt};
  font-size: 12.5px;
  line-height: 1.55;
  color: ${theme.colors.textMuted};
  white-space: pre-wrap;
`;
