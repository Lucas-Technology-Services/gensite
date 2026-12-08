import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

/* ---------- Buttons ---------- */

const btnBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border-radius: ${theme.radii.md};
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const PrimaryBtn = styled.button`
  ${btnBase}
  color: #fff;
  background: ${theme.gradients.brand};
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.28);

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 12px 24px rgba(79, 70, 229, 0.36);
  }
`;

export const PrimaryLink = styled(Link)`
  ${btnBase}
  color: #fff;
  background: ${theme.gradients.brand};
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.28);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 24px rgba(79, 70, 229, 0.36);
  }
`;

export const GhostBtn = styled.button`
  ${btnBase}
  color: ${theme.colors.text};
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};

  &:hover:not(:disabled) {
    background: ${theme.colors.surfaceAlt};
    border-color: ${theme.colors.borderStrong};
  }
`;

export const SoftBtn = styled.button`
  ${btnBase}
  color: ${theme.colors.primary};
  background: ${theme.colors.primarySoft};

  &:hover:not(:disabled) {
    background: #e3e5ff;
  }
`;

export const DangerBtn = styled.button`
  ${btnBase}
  color: ${theme.colors.danger};
  background: ${theme.colors.dangerSoft};

  &:hover:not(:disabled) {
    background: #fbdcdc;
  }
`;

export const IconBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: ${theme.radii.sm};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textMuted};
  background: transparent;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${theme.colors.surfaceAlt};
    color: ${theme.colors.text};
  }
`;

/* ---------- Form ---------- */

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 100%;
`;

export const Label = styled.span`
  font-size: 12.5px;
  font-weight: 600;
  color: ${theme.colors.textMuted};
`;

const controlBase = `
  width: 100%;
  height: 42px;
  padding: 0 13px;
  border-radius: ${theme.radii.md};
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.surface};
  color: ${theme.colors.text};
  font-size: 14px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &::placeholder {
    color: ${theme.colors.textFaint};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.14);
  }
`;

export const Input = styled.input`
  ${controlBase}
`;

export const Textarea = styled.textarea`
  ${controlBase}
  height: auto;
  min-height: 120px;
  padding: 11px 13px;
  line-height: 1.55;
  resize: vertical;
  font-family: inherit;
`;

export const Select = styled.select`
  ${controlBase}
  appearance: none;
  cursor: pointer;
`;

export const Hint = styled.span`
  font-size: 12px;
  color: ${theme.colors.textFaint};
`;

/* ---------- Cards ---------- */

export const Card = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.sm};
`;

export const CardPad = styled(Card)`
  padding: 22px;
`;

export const CardHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
`;

export const CardTitle = styled.h3`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.text};
  letter-spacing: -0.01em;
`;

export const CardSub = styled.p`
  font-size: 12.5px;
  color: ${theme.colors.textMuted};
  margin-top: 3px;
`;

/* ---------- Badge ---------- */

export const Badge = styled.span<{
  $tone?: "neutral" | "success" | "warning" | "danger" | "primary";
}>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1;

  ${({ $tone = "neutral" }) => {
    const map: Record<string, [string, string]> = {
      neutral: [theme.colors.surfaceAlt, theme.colors.textMuted],
      success: [theme.colors.successSoft, theme.colors.success],
      warning: [theme.colors.warningSoft, theme.colors.warning],
      danger: [theme.colors.dangerSoft, theme.colors.danger],
      primary: [theme.colors.primarySoft, theme.colors.primary],
    };
    const [bg, fg] = map[$tone];
    return `background: ${bg}; color: ${fg};`;
  }}
`;

/* ---------- Empty ---------- */

export const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 56px 24px;
  gap: 6px;
`;

export const EmptyIcon = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: ${theme.colors.primarySoft};
  color: ${theme.colors.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
`;

export const EmptyTitle = styled.h3`
  font-size: 15px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const EmptyText = styled.p`
  font-size: 13.5px;
  color: ${theme.colors.textMuted};
  max-width: 340px;
  line-height: 1.5;
  margin-bottom: 10px;
`;
