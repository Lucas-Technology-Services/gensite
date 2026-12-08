"use client";

import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Settings,
  ExternalLink,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";
import * as S from "./styles";

export type Device = "desktop" | "tablet" | "mobile";

export default function EditorTopbar({
  pageTitle,
  siteName,
  device,
  onDeviceChange,
  onBack,
  onPreview,
  onSettings,
  published,
  onTogglePublish,
}: {
  pageTitle: string;
  siteName: string;
  device: Device;
  onDeviceChange: (d: Device) => void;
  onBack: () => void;
  onPreview: () => void;
  onSettings: () => void;
  published: boolean;
  onTogglePublish: () => void;
}) {
  return (
    <S.Bar>
      <S.Group>
        <S.BackBtn onClick={onBack} aria-label="Voltar">
          <ArrowLeft size={18} />
        </S.BackBtn>
        <S.Divider />
        <S.Meta>
          <S.PageTitle>{pageTitle}</S.PageTitle>
          <S.SiteName>{siteName}</S.SiteName>
        </S.Meta>
      </S.Group>

      <S.DeviceToggle>
        <S.DeviceBtn
          $active={device === "desktop"}
          onClick={() => onDeviceChange("desktop")}
          aria-label="Desktop"
        >
          <Monitor size={16} />
        </S.DeviceBtn>
        <S.DeviceBtn
          $active={device === "tablet"}
          onClick={() => onDeviceChange("tablet")}
          aria-label="Tablet"
        >
          <Tablet size={16} />
        </S.DeviceBtn>
        <S.DeviceBtn
          $active={device === "mobile"}
          onClick={() => onDeviceChange("mobile")}
          aria-label="Mobile"
        >
          <Smartphone size={16} />
        </S.DeviceBtn>
      </S.DeviceToggle>

      <S.Actions>
        <S.SavedTag>
          <CheckCircle2 size={13} color="#16a34a" /> Salvo
        </S.SavedTag>
        <S.GhostIconBtn onClick={onSettings} title="Configurações da página">
          <Settings size={16} /> <span>Configurações</span>
        </S.GhostIconBtn>
        <S.GhostIconBtn onClick={onPreview} title="Pré-visualizar site">
          <ExternalLink size={16} /> <span>Ver site</span>
        </S.GhostIconBtn>
        <S.PublishBtn $published={published} onClick={onTogglePublish}>
          {published ? <Eye size={16} /> : <EyeOff size={16} />}
          {published ? "Publicado" : "Publicar"}
        </S.PublishBtn>
      </S.Actions>
    </S.Bar>
  );
}
