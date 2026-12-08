import Hero from "@/components/landing/hero/hero";
import Features from "@/components/landing/features/features";
import Showcase from "@/components/landing/showcase/showcase";
import Steps from "@/components/landing/steps/steps";
import Pricing from "@/components/landing/pricing/pricing";
import Cta from "@/components/landing/cta/cta";
import * as S from "./styles";

export default function LandingPage() {
  return (
    <S.Page>
      <Hero />
      <Features />
      <Showcase />
      <Steps />
      <Pricing />
      <Cta />
    </S.Page>
  );
}
