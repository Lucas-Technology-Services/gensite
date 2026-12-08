import styled from "styled-components";
import { theme } from "@/lib/theme";

export const EditorWrap = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${theme.colors.bg};
`;

export const Body = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: hidden;
`;

export const NotFound = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-align: center;
  padding: 24px;
`;

export const NotFoundTitle = styled.h1`
  font-family: ${theme.fonts.display};
  font-size: 24px;
  font-weight: 800;
  color: ${theme.colors.text};
`;

export const NotFoundText = styled.p`
  font-size: 14px;
  color: ${theme.colors.textMuted};
  max-width: 360px;
  line-height: 1.5;
`;

export const ModalForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;
