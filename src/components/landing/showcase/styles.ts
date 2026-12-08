import styled from "styled-components";
import { theme } from "@/lib/theme";

export const Section = styled.section`
  padding: 96px 28px;
  background: ${theme.colors.surfaceAlt};

  @media (max-width: 720px) {
    padding: 60px 18px;
  }
`;

export const Inner = styled.div`
  max-width: 1160px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 88px;
`;

export const Row = styled.div<{ $reverse?: boolean }>`
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 60px;
  align-items: center;

  ${({ $reverse }) =>
    $reverse &&
    `
      grid-template-columns: 1.1fr 1fr;
      & > *:first-child { order: 2; }
    `}

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 36px;

    & > *:first-child { order: 0 !important; }
  }
`;

export const Copy = styled.div``;

export const Kicker = styled.span`
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${theme.colors.primary};
  margin-bottom: 14px;
`;

export const Title = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(26px, 3.2vw, 38px);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.14;
  color: ${theme.colors.text};
  margin-bottom: 16px;
`;

export const Text = styled.p`
  font-size: 15.5px;
  line-height: 1.65;
  color: ${theme.colors.textMuted};
  margin-bottom: 24px;
`;

export const BulletList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 13px;
`;

export const Bullet = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 14.5px;
  color: ${theme.colors.text};
  line-height: 1.45;
`;

export const BulletDot = styled.span`
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: ${theme.colors.primarySoft};
  color: ${theme.colors.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
`;

/* ---- Light editor mock ---- */

export const Mock = styled.div`
  border-radius: 18px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  box-shadow: ${theme.shadows.lg};
  overflow: hidden;
`;

export const MockTop = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 14px;
  border-bottom: 1px solid ${theme.colors.border};
  background: ${theme.colors.surfaceAlt};
`;

export const Dot = styled.span<{ $c: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $c }) => $c};
`;

export const MockGrid = styled.div`
  display: grid;
  grid-template-columns: 128px 1fr;
  min-height: 260px;
`;

export const MockAside = styled.div`
  border-right: 1px solid ${theme.colors.border};
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const AsideLabel = styled.span`
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${theme.colors.textFaint};
  margin: 4px 2px;
`;

export const AsideItem = styled.div<{ $active?: boolean }>`
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 11px;
  color: ${({ $active }) =>
    $active ? theme.colors.primary : theme.colors.textMuted};
  background: ${({ $active }) =>
    $active ? theme.colors.primarySoft : "transparent"};
  border: 1px solid
    ${({ $active }) => ($active ? "#c7c9fb" : theme.colors.border)};
`;

export const MockCanvas = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const CanvasHero = styled.div`
  border-radius: 12px;
  padding: 18px;
  background: linear-gradient(135deg, #eef0ff, #f5f0ff);
  border: 1px solid #dcdcfb;
`;

export const Bar = styled.div<{ $w: string; $h?: number; $tone?: "strong" | "soft" }>`
  height: ${({ $h = 9 }) => $h}px;
  width: ${({ $w }) => $w};
  border-radius: 999px;
  margin-bottom: 8px;
  background: ${({ $tone }) =>
    $tone === "strong" ? "#a5a8f0" : "#d4d7f5"};
`;

export const CanvasRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
`;

export const CanvasCard = styled.div`
  height: 54px;
  border-radius: 9px;
  background: ${theme.colors.surfaceAlt};
  border: 1px solid ${theme.colors.border};
`;

/* ---- Workspace visual ---- */

export const Workspace = styled.div`
  border-radius: 18px;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  box-shadow: ${theme.shadows.lg};
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const WsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
`;

export const WsTitle = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: ${theme.colors.text};
`;

export const WsBadge = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${theme.colors.primary};
  background: ${theme.colors.primarySoft};
  padding: 4px 10px;
  border-radius: 999px;
`;

export const WsItem = styled.div<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid
    ${({ $active }) => ($active ? "#c7c9fb" : theme.colors.border)};
  background: ${({ $active }) => ($active ? theme.colors.primarySoft : theme.colors.surface)};
`;

export const WsAvatar = styled.span<{ $c: string }>`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: ${({ $c }) => $c};
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const WsMeta = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.3;
`;

export const WsName = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${theme.colors.text};
`;

export const WsSub = styled.span`
  font-size: 11px;
  color: ${theme.colors.textFaint};
`;
