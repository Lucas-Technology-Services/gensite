import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Wrap = styled.div`
  max-width: 760px;
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionHead = styled.div`
  margin-bottom: 18px;
`;

export const SectionTitle = styled.h2`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const SectionSub = styled.p`
  font-size: 12.5px;
  color: ${theme.colors.textMuted};
  margin-top: 3px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const ColorField = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  height: 42px;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.md};
  padding: 0 12px;
  background: ${theme.colors.surface};
`;

export const Swatch = styled.input`
  width: 28px;
  height: 28px;
  border: none;
  background: none;
  padding: 0;
  cursor: pointer;

  &::-webkit-color-swatch-wrapper {
    padding: 0;
  }

  &::-webkit-color-swatch {
    border: none;
    border-radius: 7px;
  }
`;

export const ColorText = styled.span`
  font-size: 13px;
  color: ${theme.colors.textMuted};
  font-family: ui-monospace, monospace;
`;

export const SaveRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid ${theme.colors.border};
`;

export const PlanBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px;
  border-radius: ${theme.radii.md};
  background: ${theme.gradients.brandSoft};
  border: 1px solid #dcdcfb;
  flex-wrap: wrap;
`;

export const PlanInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const PlanName = styled.span`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const PlanDesc = styled.span`
  font-size: 12.5px;
  color: ${theme.colors.textMuted};
`;

export const DangerCard = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid #f3cccc;
  border-radius: ${theme.radii.lg};
  padding: 22px;
  box-shadow: ${theme.shadows.sm};
`;

export const DangerHead = styled.div`
  margin-bottom: 14px;
`;

export const DangerTitle = styled.h2`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.danger};
`;

export const DangerText = styled.p`
  font-size: 13px;
  color: ${theme.colors.textMuted};
  margin-top: 3px;
  line-height: 1.5;
`;
