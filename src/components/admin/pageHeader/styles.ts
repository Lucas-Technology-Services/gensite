import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 26px;
  flex-wrap: wrap;
`;

export const TitleBlock = styled.div`
  min-width: 0;
`;

export const Title = styled.h1`
  font-family: ${theme.fonts.display};
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: ${theme.colors.text};
  line-height: 1.15;
`;

export const Subtitle = styled.p`
  font-size: 14px;
  color: ${theme.colors.textMuted};
  margin-top: 6px;
  line-height: 1.5;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;
