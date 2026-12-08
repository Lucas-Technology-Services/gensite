import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows.md};
  }
`;

export const Preview = styled.div<{ $bg: string }>`
  position: relative;
  height: 132px;
  background: ${({ $bg }) => $bg};
  display: flex;
  align-items: flex-end;
  padding: 16px;
`;

export const PreviewGlow = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(
    300px 160px at 80% 0%,
    rgba(255, 255, 255, 0.28),
    transparent 70%
  );
`;

export const PreviewName = styled.span`
  position: relative;
  z-index: 1;
  font-family: ${theme.fonts.display};
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
`;

export const Body = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

export const Name = styled.h3`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Desc = styled.p`
  font-size: 13px;
  line-height: 1.5;
  color: ${theme.colors.textMuted};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 39px;
`;

export const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: ${theme.colors.textFaint};
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid ${theme.colors.border};
  margin-top: auto;
`;

export const ColorRow = styled.div`
  display: flex;
  gap: 10px;
`;

export const ColorField = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 6px 10px;
  background: ${theme.colors.surface};
`;

export const Swatch = styled.input`
  width: 30px;
  height: 30px;
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;

  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  &::-webkit-color-swatch {
    border: none;
    border-radius: 8px;
  }
`;

export const ColorText = styled.span`
  font-size: 12.5px;
  color: ${theme.colors.textMuted};
  font-family: ui-monospace, monospace;
`;

export const FormStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;
