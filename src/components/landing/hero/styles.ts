import styled, { keyframes } from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
`;

export const Section = styled.section`
  position: relative;
  overflow: hidden;
  background: ${theme.gradients.dark};
  color: #fff;
  padding: 92px 28px 110px;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: ${theme.gradients.mesh};
    pointer-events: none;
  }

  @media (max-width: 720px) {
    padding: 56px 18px 72px;
  }
`;

export const Grid = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 56px;
  align-items: center;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 44px;
  }
`;

export const Copy = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #c7d2fe;
  background: rgba(99, 102, 241, 0.16);
  border: 1px solid rgba(99, 102, 241, 0.4);
  padding: 7px 14px;
  border-radius: ${theme.radii.pill};
  margin-bottom: 22px;
`;

export const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #818cf8;
  box-shadow: 0 0 10px #818cf8;
`;

export const Title = styled.h1`
  font-family: ${theme.fonts.display};
  font-size: clamp(34px, 5vw, 58px);
  line-height: 1.06;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 20px;

  span {
    background: linear-gradient(120deg, #a5b4fc 0%, #c4b5fd 50%, #67e8f9 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

export const Subtitle = styled.p`
  font-size: clamp(15px, 1.6vw, 18px);
  line-height: 1.65;
  color: rgba(203, 213, 225, 0.9);
  max-width: 520px;
  margin-bottom: 30px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 26px;
`;

export const PrimaryCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 26px;
  border-radius: ${theme.radii.pill};
  font-weight: 700;
  font-size: 15px;
  color: #fff;
  background: ${theme.gradients.brand};
  box-shadow: 0 14px 34px rgba(79, 70, 229, 0.5);
  transition: transform 0.16s ease, box-shadow 0.16s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 20px 44px rgba(79, 70, 229, 0.6);
  }
`;

export const SecondaryCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: ${theme.radii.pill};
  font-weight: 600;
  font-size: 15px;
  color: #fff;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.18);
  transition: background 0.16s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.13);
  }
`;

export const TrustRow = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  font-size: 13px;
  color: rgba(148, 163, 184, 0.9);
`;

export const TrustItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
`;

/* ---- Product mockup ---- */

export const MockWrap = styled.div`
  position: relative;
  perspective: 1400px;
`;

export const Mockup = styled.div`
  border-radius: 18px;
  overflow: hidden;
  background: #0f172a;
  border: 1px solid rgba(148, 163, 184, 0.25);
  box-shadow: 0 40px 90px rgba(2, 6, 23, 0.65);
  transform: rotateY(-7deg) rotateX(4deg);
  transition: transform 0.4s ease;

  &:hover {
    transform: rotateY(0deg) rotateX(0deg);
  }

  @media (max-width: 960px) {
    transform: none;
  }
`;

export const MockBar = styled.div`
  height: 38px;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 0 14px;
  background: #0b1222;
  border-bottom: 1px solid rgba(148, 163, 184, 0.15);
`;

export const TrafficDot = styled.span<{ $c: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $c }) => $c};
`;

export const MockUrl = styled.span`
  margin-left: 12px;
  font-size: 11px;
  color: #94a3b8;
  background: rgba(148, 163, 184, 0.1);
  padding: 4px 12px;
  border-radius: 999px;
`;

export const MockBody = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr;
  height: 320px;
`;

export const MockSidebar = styled.div`
  background: #0b1222;
  border-right: 1px solid rgba(148, 163, 184, 0.12);
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const MockLabel = styled.span`
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #64748b;
  margin: 4px 4px 2px;
`;

export const MockBlock = styled.div<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 9px;
  border-radius: 8px;
  font-size: 11px;
  color: ${({ $active }) => ($active ? "#e0e7ff" : "#94a3b8")};
  background: ${({ $active }) =>
    $active ? "rgba(99, 102, 241, 0.25)" : "rgba(148, 163, 184, 0.06)"};
  border: 1px solid
    ${({ $active }) => ($active ? "rgba(99, 102, 241, 0.5)" : "transparent")};

  &::before {
    content: "";
    width: 12px;
    height: 12px;
    border-radius: 4px;
    background: ${({ $active }) =>
      $active ? "#818cf8" : "rgba(148, 163, 184, 0.4)"};
  }
`;

export const MockCanvas = styled.div`
  padding: 18px;
  background: linear-gradient(160deg, #101a33, #0b1222);
  overflow: hidden;
`;

export const MockHero = styled.div`
  border-radius: 12px;
  padding: 22px 18px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.35), rgba(124, 58, 237, 0.2));
  border: 1px solid rgba(129, 140, 248, 0.35);
  margin-bottom: 12px;
`;

export const MockHeroLine = styled.div<{ $w: string; $h?: number; $light?: boolean }>`
  height: ${({ $h = 10 }) => $h}px;
  width: ${({ $w }) => $w};
  border-radius: 999px;
  background: ${({ $light }) =>
    $light ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.4)"};
  margin-bottom: 9px;
`;

export const MockRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
`;

export const MockCard = styled.div`
  height: 62px;
  border-radius: 10px;
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid rgba(148, 163, 184, 0.14);
`;

export const FloatCard = styled.div`
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 14px;
  padding: 11px 14px;
  box-shadow: 0 20px 40px rgba(2, 6, 23, 0.5);
  animation: ${float} 6s ease-in-out infinite;
  backdrop-filter: blur(8px);

  @media (max-width: 520px) {
    display: none;
  }
`;

export const FloatTop = styled(FloatCard)`
  top: -18px;
  right: -14px;
`;

export const FloatBottom = styled(FloatCard)`
  bottom: -20px;
  left: -18px;
  animation-delay: 1.5s;
`;

export const FloatIcon = styled.span<{ $bg: string }>`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: ${({ $bg }) => $bg};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const FloatText = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.25;
`;

export const FloatTitle = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #fff;
`;

export const FloatSub = styled.span`
  font-size: 10.5px;
  color: #94a3b8;
`;
