"use client";

import { ArrowRight } from "lucide-react";
import * as S from "./styles";

export default function Cta() {
  return (
    <S.Section>
      <S.Panel>
        <S.Inner>
          <S.Title>Pronto para publicar seu próximo site?</S.Title>
          <S.Text>
            Comece grátis hoje. Monte uma página em minutos e veja o GenSite em
            ação.
          </S.Text>
          <S.Actions>
            <S.Primary href="/admin">
              Começar grátis <ArrowRight size={17} />
            </S.Primary>
            <S.Secondary href="/s/nimbus-saas">Ver um site de exemplo</S.Secondary>
          </S.Actions>
        </S.Inner>
      </S.Panel>
    </S.Section>
  );
}
