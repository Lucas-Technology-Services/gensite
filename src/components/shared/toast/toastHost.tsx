"use client";

import { CheckCircle2, XCircle, Info } from "lucide-react";
import { useStore } from "@/lib/store";
import * as S from "./styles";

export default function ToastHost() {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;

  return (
    <S.Container>
      {toasts.map((t) => (
        <S.Toast key={t.id} $kind={t.kind} onClick={() => dismissToast(t.id)}>
          {t.kind === "error" ? (
            <XCircle size={17} color="#f87171" />
          ) : t.kind === "info" ? (
            <Info size={17} color="#38bdf8" />
          ) : (
            <CheckCircle2 size={17} color="#4ade80" />
          )}
          {t.message}
        </S.Toast>
      ))}
    </S.Container>
  );
}
