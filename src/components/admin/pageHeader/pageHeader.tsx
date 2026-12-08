import * as S from "./styles";

export default function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <S.Header>
      <S.TitleBlock>
        <S.Title>{title}</S.Title>
        {subtitle && <S.Subtitle>{subtitle}</S.Subtitle>}
      </S.TitleBlock>
      {actions && <S.Actions>{actions}</S.Actions>}
    </S.Header>
  );
}
