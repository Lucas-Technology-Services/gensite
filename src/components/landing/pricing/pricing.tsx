"use client";

import { Check } from "lucide-react";
import * as S from "./styles";

const plans = [
  {
    name: "Starter",
    amount: "R$0",
    period: "/mês",
    desc: "Perfeito para começar e testar ideias.",
    features: ["1 workspace", "3 sites", "Blocos essenciais", "Domínio gensite.app"],
    cta: "Começar grátis",
    featured: false,
  },
  {
    name: "Pro",
    amount: "R$49",
    period: "/mês",
    desc: "Para freelancers e pequenas equipes.",
    features: [
      "5 workspaces",
      "Sites ilimitados",
      "Todos os blocos",
      "Domínio personalizado",
      "Editor de texto rico",
    ],
    cta: "Assinar Pro",
    featured: true,
  },
  {
    name: "Enterprise",
    amount: "Fale conosco",
    period: "",
    desc: "Para agências e grandes operações.",
    features: [
      "Workspaces ilimitados",
      "Multi-tenant avançado",
      "SSO e permissões",
      "Suporte dedicado",
      "SLA garantido",
    ],
    cta: "Falar com vendas",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <S.Section id="precos">
      <S.Inner>
        <S.Head>
          <S.Kicker>Preços</S.Kicker>
          <S.Title>Planos que crescem com você</S.Title>
          <S.Subtitle>
            Comece grátis e evolua quando precisar. Sem taxas escondidas.
          </S.Subtitle>
        </S.Head>

        <S.Grid>
          {plans.map((plan) => (
            <S.Plan key={plan.name} $featured={plan.featured}>
              {plan.featured && <S.Tag>Mais popular</S.Tag>}
              <S.PlanName $featured={plan.featured}>{plan.name}</S.PlanName>
              <S.Price>
                <S.Amount>{plan.amount}</S.Amount>
                <S.Period $featured={plan.featured}>{plan.period}</S.Period>
              </S.Price>
              <S.PlanDesc $featured={plan.featured}>{plan.desc}</S.PlanDesc>
              <S.FeatureList>
                {plan.features.map((f) => (
                  <S.Feature key={f} $featured={plan.featured}>
                    <Check size={16} /> {f}
                  </S.Feature>
                ))}
              </S.FeatureList>
              <S.Cta href="/admin" $featured={plan.featured}>
                {plan.cta}
              </S.Cta>
            </S.Plan>
          ))}
        </S.Grid>
      </S.Inner>
    </S.Section>
  );
}
