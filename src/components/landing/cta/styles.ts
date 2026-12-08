import styled from "styled-components";
import Link from "next/link";
import { theme } from "@/lib/theme";

export const Section = styled.section`
  padding: 0 28px 96px;
  background: ${theme.colors.surfaceAlt};

  @media (max-width: 720px) {
    padding: 0 18px 60px;
  }
`;

export const Panel = styled.div`
  position: relative;
  overflow: hidden;
  max-width: 1080px;
  margin: 0 auto;
  border-radius: ${theme.radii.xl};
  background: ${theme.gradients.dark};
  padding: 64px 40px;
  text-align: center;
  color: #fff;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: ${theme.gradients.mesh};
  }

  @media (max-width: 600px) {
    padding: 44px 22px;
  }
`;

export const Inner = styled.div`
  position: relative;
  z-index: 1;
  max-width: 560px;
  margin: 0 auto;
`;

export const Title = styled.h2`
  font-family: ${theme.fonts.display};
  font-size: clamp(26px, 3.6vw, 40px);
  font-weight: 800;
  letter-spacing: -0.025em;
  line-height: 1.14;
  margin-bottom: 14px;
`;

export const Text = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: rgba(203, 213, 225, 0.9);
  margin-bottom: 28px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 14px;
  justify-content: center;
  flex-wrap: wrap;
`;

export const Primary = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: ${theme.radii.pill};
  font-weight: 700;
  font-size: 15px;
  color: #fff;
  background: ${theme.gradients.brand};
  box-shadow: 0 14px 34px rgba(79, 70, 229, 0.5);
  transition: transform 0.16s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const Secondary = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  border-radius: ${theme.radii.pill};
  font-weight: 600;
  font-size: 15px;
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  transition: background 0.16s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.14);
  }
`;
