import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Panel = styled.aside`
  width: 312px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: ${theme.colors.surface};
  border-left: 1px solid ${theme.colors.border};
  overflow: hidden;

  @media (max-width: 1100px) {
    display: none;
  }
`;

export const Head = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid ${theme.colors.border};
`;

export const HeadTitle = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const TypeBadge = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${theme.colors.primary};
  background: ${theme.colors.primarySoft};
  padding: 3px 9px;
  border-radius: 999px;
`;

export const Body = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const EmptyState = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  padding: 24px;
  color: ${theme.colors.textFaint};
`;

export const EmptyTitle = styled.span`
  font-size: 13.5px;
  font-weight: 600;
  color: ${theme.colors.textMuted};
`;

export const EmptyText = styled.span`
  font-size: 12.5px;
  line-height: 1.5;
  max-width: 220px;
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border: 1px solid ${theme.colors.border};
  border-bottom: none;
  border-radius: ${theme.radii.md} ${theme.radii.md} 0 0;
  background: ${theme.colors.surfaceAlt};
  flex-wrap: wrap;
`;

export const ToolBtn = styled.button`
  min-width: 28px;
  height: 28px;
  padding: 0 6px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textMuted};
  background: transparent;
  font-size: 12.5px;
  font-weight: 700;

  &:hover {
    background: ${theme.colors.surface};
    color: ${theme.colors.text};
  }
`;

export const RichArea = styled.div`
  min-height: 130px;
  padding: 11px 13px;
  border: 1px solid ${theme.colors.border};
  border-radius: 0 0 ${theme.radii.md} ${theme.radii.md};
  font-size: 13.5px;
  line-height: 1.6;
  color: ${theme.colors.text};
  outline: none;
  overflow-y: auto;

  &:focus {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.14);
  }

  h2 {
    font-size: 17px;
    margin: 6px 0;
  }

  ul,
  ol {
    padding-left: 20px;
    list-style: disc;
    margin: 6px 0;
  }

  a {
    color: ${theme.colors.primary};
    text-decoration: underline;
  }

  p {
    margin: 0 0 8px;
  }
`;

export const ListSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ListLabel = styled.span`
  font-size: 12.5px;
  font-weight: 600;
  color: ${theme.colors.textMuted};
`;

export const ListItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceAlt};
`;

export const ListItemHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const ListItemIndex = styled.span`
  font-size: 11px;
  font-weight: 700;
  color: ${theme.colors.textFaint};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const RemoveBtn = styled.button`
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.danger};
  background: ${theme.colors.dangerSoft};

  &:hover {
    background: #fbdcdc;
  }
`;

export const AddBtn = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px;
  border-radius: ${theme.radii.md};
  border: 1.5px dashed ${theme.colors.borderStrong};
  background: transparent;
  color: ${theme.colors.textMuted};
  font-size: 12.5px;
  font-weight: 600;

  &:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
    background: ${theme.colors.primarySoft};
  }
`;

export const IconGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 5px;
`;

export const IconChoice = styled.button<{ $active?: boolean }>`
  aspect-ratio: 1;
  border-radius: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.textFaint};
  background: ${({ $active }) =>
    $active ? theme.colors.primarySoft : theme.colors.surface};
  border: 1px solid
    ${({ $active }) => ($active ? theme.colors.primary : theme.colors.border)};

  &:hover {
    color: ${theme.colors.primary};
  }
`;

export const Note = styled.p`
  font-size: 12.5px;
  line-height: 1.5;
  color: ${theme.colors.textFaint};
`;

export const LoaderBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
  text-align: left;

  &:hover {
    border-color: ${theme.colors.primary};
    background: ${theme.colors.primarySoft};
  }
`;

export const LoaderMeta = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.3;
  min-width: 0;
`;

export const LoaderName = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const LoaderPreview = styled.span`
  font-size: 11.5px;
  color: ${theme.colors.textFaint};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ModalList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 320px;
  overflow-y: auto;
`;
