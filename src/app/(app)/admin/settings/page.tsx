"use client";

import { useEffect, useState } from "react";
import { Save, Sparkles, RefreshCw, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import PageHeader from "@/components/admin/pageHeader/pageHeader";
import Modal from "@/components/shared/modal/modal";
import {
  PrimaryBtn,
  GhostBtn,
  DangerBtn,
  Badge,
  Field,
  Label,
  Input,
  Hint,
  CardPad,
} from "@/components/admin/ui/styles";
import * as S from "./styles";

const PLAN_LABEL: Record<string, string> = {
  FREE: "Grátis",
  PRO: "Pro",
  ENTERPRISE: "Enterprise",
};

export default function SettingsPage() {
  const { tenants, activeTenantId, getTenant, updateTenant, notify } =
    useStore();

  const tenant = getTenant(activeTenantId) ?? tenants[0];

  const [name, setName] = useState(tenant?.name ?? "");
  const [color, setColor] = useState(tenant?.brandColor ?? "#4f46e5");
  const [resetOpen, setResetOpen] = useState(false);

  useEffect(() => {
    if (tenant) {
      setName(tenant.name);
      setColor(tenant.brandColor);
    }
  }, [tenant?.id]);

  if (!tenant) return null;

  const dirty = name !== tenant.name || color !== tenant.brandColor;

  const save = () => {
    if (!name.trim()) return;
    updateTenant(tenant.id, { name: name.trim(), brandColor: color });
    notify("Configurações do workspace salvas");
  };

  const resetDemo = () => {
    try {
      localStorage.removeItem("gensite:v1");
    } catch {
      /* ignore */
    }
    window.location.reload();
  };

  return (
    <>
      <PageHeader
        title="Configurações"
        subtitle="Gerencie seu workspace e preferências."
      />

      <S.Wrap>
        <S.Stack>
          <CardPad>
            <S.SectionHead>
              <S.SectionTitle>Perfil do workspace</S.SectionTitle>
              <S.SectionSub>
                Essas informações aparecem no painel e nos sites.
              </S.SectionSub>
            </S.SectionHead>

            <S.Row>
              <Field>
                <Label>Nome do workspace</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome do workspace"
                />
              </Field>
              <Field>
                <Label>Cor da marca</Label>
                <S.ColorField>
                  <S.Swatch
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                  />
                  <S.ColorText>{color}</S.ColorText>
                </S.ColorField>
              </Field>
            </S.Row>

            <div style={{ marginTop: 16 }}>
              <Field>
                <Label>Identificador</Label>
                <Input value={tenant.slug} readOnly disabled />
                <Hint>Gerado automaticamente a partir do nome.</Hint>
              </Field>
            </div>

            <S.SaveRow>
              <PrimaryBtn onClick={save} disabled={!dirty || !name.trim()}>
                <Save size={16} /> Salvar alterações
              </PrimaryBtn>
            </S.SaveRow>
          </CardPad>

          <CardPad>
            <S.SectionHead>
              <S.SectionTitle>Plano atual</S.SectionTitle>
              <S.SectionSub>Gerencie a assinatura do workspace.</S.SectionSub>
            </S.SectionHead>
            <S.PlanBox>
              <S.PlanInfo>
                <S.PlanName>
                  Plano {PLAN_LABEL[tenant.plan] ?? tenant.plan}{" "}
                  <Badge $tone="primary">
                    <Sparkles size={11} /> Ativo
                  </Badge>
                </S.PlanName>
                <S.PlanDesc>
                  {tenant.plan === "ENTERPRISE"
                    ? "Workspaces e sites ilimitados com suporte dedicado."
                    : tenant.plan === "PRO"
                    ? "Sites ilimitados, domínio próprio e todos os blocos."
                    : "Comece grátis com até 3 sites."}
                </S.PlanDesc>
              </S.PlanInfo>
              <GhostBtn
                onClick={() =>
                  notify("Gerenciamento de assinatura em breve", "info")
                }
              >
                Gerenciar plano
              </GhostBtn>
            </S.PlanBox>
          </CardPad>

          <S.DangerCard>
            <S.DangerHead>
              <S.DangerTitle>Zona de perigo</S.DangerTitle>
              <S.DangerText>
                Redefina os dados de demonstração. Todos os sites, páginas e
                arquivos criados voltarão ao estado inicial.
              </S.DangerText>
            </S.DangerHead>
            <DangerBtn onClick={() => setResetOpen(true)}>
              <RefreshCw size={15} /> Redefinir dados
            </DangerBtn>
          </S.DangerCard>
        </S.Stack>
      </S.Wrap>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Redefinir dados"
        description="Isso apaga todas as alterações e restaura o conteúdo de demonstração."
        footer={
          <>
            <GhostBtn onClick={() => setResetOpen(false)}>Cancelar</GhostBtn>
            <DangerBtn onClick={resetDemo}>
              <Trash2 size={15} /> Redefinir
            </DangerBtn>
          </>
        }
      >
        <p style={{ fontSize: 14, color: "#5b6478", lineHeight: 1.6 }}>
          Esta ação não pode ser desfeita. A página será recarregada.
        </p>
      </Modal>
    </>
  );
}
