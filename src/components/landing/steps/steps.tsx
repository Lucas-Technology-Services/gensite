"use client";

import * as S from "./styles";

const steps = [
  {
    n: "1",
    title: "Crie seu workspace",
    text: "Cadastre sua conta e crie um workspace para sua equipe ou cliente. Isolado e pronto para uso.",
  },
  {
    n: "2",
    title: "Monte suas páginas",
    text: "Adicione páginas, arraste blocos e edite textos com o editor visual. Sem depender de devs.",
  },
  {
    n: "3",
    title: "Publique com um clique",
    text: "Revise no preview, ajuste o SEO e publique. Seu site fica no ar em segundos.",
  },
];

export default function Steps() {
  return (
    <S.Section id="como-funciona">
      <S.Inner>
        <S.Head>
          <S.Kicker>Como funciona</S.Kicker>
          <S.Title>Do zero ao publicado em 3 passos</S.Title>
          <S.Subtitle>
            Comece em minutos. Sem instalação, sem configuração complicada.
          </S.Subtitle>
        </S.Head>

        <S.Grid>
          {steps.map((s) => (
            <S.Step key={s.n}>
              <S.Number>{s.n}</S.Number>
              <S.StepTitle>{s.title}</S.StepTitle>
              <S.StepText>{s.text}</S.StepText>
            </S.Step>
          ))}
        </S.Grid>
      </S.Inner>
    </S.Section>
  );
}
