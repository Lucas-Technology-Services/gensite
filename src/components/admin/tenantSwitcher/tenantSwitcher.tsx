"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check, Plus } from "lucide-react";
import { useStore } from "@/lib/store";
import { initials } from "@/lib/utils";
import * as S from "./styles";

export default function TenantSwitcher() {
  const { tenants, activeTenantId, setActiveTenant, createTenant, notify } =
    useStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  const active = tenants.find((t) => t.id === activeTenantId) ?? tenants[0];

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const tenant = createTenant(name.trim());
    notify(`Workspace "${tenant.name}" criado`);
    setName("");
    setOpen(false);
  };

  if (!active) return null;

  return (
    <S.Wrapper ref={ref}>
      <S.Trigger onClick={() => setOpen((v) => !v)}>
        <S.Avatar $color={active.brandColor}>{initials(active.name)}</S.Avatar>
        <S.Name>{active.name}</S.Name>
        <ChevronDown size={15} color="#8a93a6" />
      </S.Trigger>

      <S.Dropdown $open={open}>
        <S.DropLabel>Seus workspaces</S.DropLabel>
        {tenants.map((t) => (
          <S.Item
            key={t.id}
            $active={t.id === activeTenantId}
            onClick={() => {
              setActiveTenant(t.id);
              setOpen(false);
            }}
          >
            <S.Avatar $color={t.brandColor}>{initials(t.name)}</S.Avatar>
            <S.ItemMeta>
              <S.ItemName>{t.name}</S.ItemName>
              <S.ItemPlan>Plano {t.plan.toLowerCase()}</S.ItemPlan>
            </S.ItemMeta>
            {t.id === activeTenantId && <Check size={16} color="#4f46e5" />}
          </S.Item>
        ))}

        <S.Divider />

        <S.NewForm onSubmit={handleCreate}>
          <S.NewInput
            placeholder="Novo workspace..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <S.NewBtn type="submit" aria-label="Criar workspace">
            <Plus size={16} />
          </S.NewBtn>
        </S.NewForm>
      </S.Dropdown>
    </S.Wrapper>
  );
}
