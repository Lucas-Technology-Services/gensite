import styled, { keyframes } from "styled-components";
import { theme } from "@/lib/theme";

const slideIn = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  position: fixed;
  bottom: 22px;
  right: 22px;
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Toast = styled.div<{ $kind: "success" | "error" | "info" }>`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 240px;
  max-width: 360px;
  padding: 12px 16px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.darkSurface};
  color: #fff;
  font-size: 13.5px;
  font-weight: 500;
  box-shadow: ${theme.shadows.lg};
  border-left: 3px solid
    ${({ $kind }) =>
      $kind === "error"
        ? theme.colors.danger
        : $kind === "info"
        ? theme.colors.accent
        : theme.colors.success};
  animation: ${slideIn} 0.24s ease-out;
`;
