"use client";

import { X } from "lucide-react";
import * as S from "./styles";

export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <S.Overlay $open={open} onClick={onClose}>
      <S.Dialog onClick={(e) => e.stopPropagation()}>
        <S.Head>
          <S.TitleBlock>
            <S.Title>{title}</S.Title>
            {description && <S.Description>{description}</S.Description>}
          </S.TitleBlock>
          <S.CloseBtn onClick={onClose} aria-label="Fechar">
            <X size={18} />
          </S.CloseBtn>
        </S.Head>
        <S.Body>{children}</S.Body>
        {footer && <S.Footer>{footer}</S.Footer>}
      </S.Dialog>
    </S.Overlay>
  );
}
