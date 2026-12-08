import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Wrapper = styled.span<{ $size: number }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ $size }) => Math.round($size * 0.32)}px;
  user-select: none;
`;

export const Mark = styled.span<{ $size: number }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ $size }) => Math.round($size * 0.3)}px;
  background: ${theme.gradients.brand};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 18px rgba(79, 70, 229, 0.32);
  flex-shrink: 0;

  svg {
    width: 64%;
    height: 64%;
  }
`;

export const Wordmark = styled.span<{ $size: number; $light?: boolean }>`
  font-family: ${theme.fonts.display};
  font-weight: 800;
  font-size: ${({ $size }) => Math.round($size * 0.6)}px;
  letter-spacing: -0.03em;
  line-height: 1;
  color: ${({ $light }) => ($light ? "#ffffff" : theme.colors.text)};

  em {
    font-style: normal;
    color: ${({ $light }) => ($light ? "#c7d2fe" : theme.colors.primary)};
  }
`;
