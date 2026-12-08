import styled, { keyframes } from "styled-components";
import { theme } from "@/lib/theme";

const fade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const pop = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

export const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: ${({ $open }) => ($open ? "flex" : "none")};
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(11, 16, 32, 0.55);
  backdrop-filter: blur(3px);
  animation: ${fade} 0.16s ease;
`;

export const Dialog = styled.div`
  width: 100%;
  max-width: 480px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  background: ${theme.colors.surface};
  border-radius: ${theme.radii.xl};
  box-shadow: ${theme.shadows.lg};
  animation: ${pop} 0.2s ease;
`;

export const Head = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px 0;
`;

export const TitleBlock = styled.div``;

export const Title = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: ${theme.colors.text};
  letter-spacing: -0.01em;
`;

export const Description = styled.p`
  font-size: 13.5px;
  color: ${theme.colors.textMuted};
  margin-top: 4px;
  line-height: 1.5;
`;

export const CloseBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.surfaceAlt};
  color: ${theme.colors.textMuted};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &:hover {
    background: ${theme.colors.border};
  }
`;

export const Body = styled.div`
  padding: 20px 24px;
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 0 24px 22px;
`;
