"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { seedData } from "./seed";
import { uid } from "./utils";
import type {
  Block,
  BlockType,
  MediaAsset,
  Page,
  Site,
  StoreData,
  Tenant,
  TextAsset,
} from "./types";

const STORAGE_KEY = "gensite:v1";

export type ToastKind = "success" | "error" | "info";
export interface ToastItem {
  id: string;
  message: string;
  kind: ToastKind;
}

interface StoreContextValue extends StoreData {
  hydrated: boolean;
  toasts: ToastItem[];
  notify: (message: string, kind?: ToastKind) => void;
  dismissToast: (id: string) => void;
  setActiveTenant: (tenantId: string) => void;
  updateTenant: (tenantId: string, patch: Partial<Tenant>) => void;
  createTenant: (name: string, plan?: Tenant["plan"]) => Tenant;
  createSite: (input: {
    name: string;
    description?: string;
    primaryColor?: string;
    accentColor?: string;
  }) => Site;
  updateSite: (siteId: string, patch: Partial<Site>) => void;
  deleteSite: (siteId: string) => void;
  createPage: (siteId: string, title: string) => Page;
  updatePage: (pageId: string, patch: Partial<Page>) => void;
  deletePage: (pageId: string) => void;
  addBlock: (pageId: string, type: BlockType, props?: Record<string, any>) => void;
  updateBlock: (pageId: string, blockId: string, props: Record<string, any>) => void;
  removeBlock: (pageId: string, blockId: string) => void;
  moveBlock: (pageId: string, blockId: string, direction: "up" | "down") => void;
  addTextAsset: (name: string, content: string) => TextAsset;
  deleteTextAsset: (id: string) => void;
  addMedia: (input: Omit<MediaAsset, "id" | "createdAt" | "tenantId">) => MediaAsset;
  deleteMedia: (id: string) => void;
  getTenant: (id: string) => Tenant | undefined;
  getSitesByTenant: (tenantId: string) => Site[];
  getPagesBySite: (siteId: string) => Page[];
  getSiteBySlug: (slug: string) => Site | undefined;
  getPageByPath: (siteId: string, path: string) => Page | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const DEFAULT_BLOCK_PROPS: Record<BlockType, Record<string, any>> = {
  hero: {
    eyebrow: "Novo site",
    title: "Um título que chama atenção",
    subtitle: "Descreva sua proposta de valor em uma frase clara e objetiva.",
    ctaLabel: "Começar",
    ctaHref: "#",
    image: "",
  },
  text: {
    title: "Título da seção",
    body: "Escreva aqui o conteúdo da sua seção. Você pode usar o editor de texto para formatar.",
    align: "left",
  },
  image: { src: "", alt: "Imagem", caption: "" },
  features: {
    title: "Recursos",
    subtitle: "Explique os principais benefícios.",
    items: [
      { icon: "zap", title: "Rápido", text: "Descreva um benefício." },
      { icon: "shield", title: "Seguro", text: "Descreva um benefício." },
      { icon: "activity", title: "Escalável", text: "Descreva um benefício." },
    ],
  },
  cta: {
    title: "Pronto para começar?",
    subtitle: "Adicione uma chamada para ação.",
    ctaLabel: "Começar agora",
    ctaHref: "#",
  },
  gallery: {
    title: "Galeria",
    images: [
      { src: "", alt: "Imagem 1" },
      { src: "", alt: "Imagem 2" },
      { src: "", alt: "Imagem 3" },
    ],
  },
  quote: { text: "Uma citação inspiradora.", author: "Autor" },
  divider: {},
  spacer: { height: 40 },
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<StoreData>(seedData);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const loadedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoreData;
        if (parsed && Array.isArray(parsed.tenants)) {
          setData(parsed);
        }
      }
    } catch {
      /* ignore */
    }
    loadedRef.current = true;
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!loadedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [data]);

  const notify = useCallback((message: string, kind: ToastKind = "success") => {
    const item: ToastItem = { id: uid("toast"), message, kind };
    setToasts((prev) => [...prev, item]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== item.id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setActiveTenant = useCallback((tenantId: string) => {
    setData((prev) => ({ ...prev, activeTenantId: tenantId }));
  }, []);

  const updateTenant = useCallback(
    (tenantId: string, patch: Partial<Tenant>) => {
      setData((prev) => ({
        ...prev,
        tenants: prev.tenants.map((t) =>
          t.id === tenantId ? { ...t, ...patch } : t
        ),
      }));
    },
    []
  );

  const createTenant = useCallback(
    (name: string, plan: Tenant["plan"] = "FREE") => {
      const tenant: Tenant = {
        id: uid("tenant"),
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        plan,
        brandColor: "#4f46e5",
      };
      setData((prev) => ({
        ...prev,
        tenants: [...prev.tenants, tenant],
        activeTenantId: tenant.id,
      }));
      return tenant;
    },
    []
  );

  const createSite = useCallback(
    (input: {
      name: string;
      description?: string;
      primaryColor?: string;
      accentColor?: string;
    }) => {
      const now = new Date().toISOString();
      const site: Site = {
        id: uid("site"),
        tenantId: "",
        name: input.name,
        slug: input.name
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
        description: input.description ?? "",
        isPublished: false,
        primaryColor: input.primaryColor ?? "#4f46e5",
        accentColor: input.accentColor ?? "#7c3aed",
        updatedAt: now,
      };
      const home: Page = {
        id: uid("page"),
        siteId: site.id,
        title: "Início",
        slug: "home",
        path: "/",
        blocks: [
          {
            id: uid("blk"),
            type: "hero",
            props: { ...DEFAULT_BLOCK_PROPS.hero },
          },
          {
            id: uid("blk"),
            type: "features",
            props: { ...DEFAULT_BLOCK_PROPS.features },
          },
        ],
        isPublished: false,
        seo: { title: input.name, description: input.description ?? "" },
        updatedAt: now,
      };
      setData((prev) => {
        const scoped = { ...site, tenantId: prev.activeTenantId };
        return {
          ...prev,
          sites: [...prev.sites, scoped],
          pages: [...prev.pages, home],
        };
      });
      return site;
    },
    []
  );

  const updateSite = useCallback((siteId: string, patch: Partial<Site>) => {
    setData((prev) => ({
      ...prev,
      sites: prev.sites.map((s) =>
        s.id === siteId
          ? { ...s, ...patch, updatedAt: new Date().toISOString() }
          : s
      ),
    }));
  }, []);

  const deleteSite = useCallback((siteId: string) => {
    setData((prev) => ({
      ...prev,
      sites: prev.sites.filter((s) => s.id !== siteId),
      pages: prev.pages.filter((p) => p.siteId !== siteId),
    }));
  }, []);

  const createPage = useCallback((siteId: string, title: string) => {
    const now = new Date().toISOString();
    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const page: Page = {
      id: uid("page"),
      siteId,
      title,
      slug,
      path: `/${slug}`,
      blocks: [
        { id: uid("blk"), type: "text", props: { ...DEFAULT_BLOCK_PROPS.text } },
      ],
      isPublished: false,
      seo: { title, description: "" },
      updatedAt: now,
    };
    setData((prev) => ({ ...prev, pages: [...prev.pages, page] }));
    return page;
  }, []);

  const updatePage = useCallback((pageId: string, patch: Partial<Page>) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((p) =>
        p.id === pageId
          ? { ...p, ...patch, updatedAt: new Date().toISOString() }
          : p
      ),
    }));
  }, []);

  const deletePage = useCallback((pageId: string) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.filter((p) => p.id !== pageId),
    }));
  }, []);

  const addBlock = useCallback(
    (pageId: string, type: BlockType, props?: Record<string, any>) => {
      const block: Block = {
        id: uid("blk"),
        type,
        props: props ?? { ...DEFAULT_BLOCK_PROPS[type] },
      };
      setData((prev) => ({
        ...prev,
        pages: prev.pages.map((p) =>
          p.id === pageId
            ? { ...p, blocks: [...p.blocks, block], updatedAt: new Date().toISOString() }
            : p
        ),
      }));
    },
    []
  );

  const updateBlock = useCallback(
    (pageId: string, blockId: string, props: Record<string, any>) => {
      setData((prev) => ({
        ...prev,
        pages: prev.pages.map((p) =>
          p.id === pageId
            ? {
                ...p,
                blocks: p.blocks.map((b) =>
                  b.id === blockId ? { ...b, props: { ...b.props, ...props } } : b
                ),
                updatedAt: new Date().toISOString(),
              }
            : p
        ),
      }));
    },
    []
  );

  const removeBlock = useCallback((pageId: string, blockId: string) => {
    setData((prev) => ({
      ...prev,
      pages: prev.pages.map((p) =>
        p.id === pageId
          ? { ...p, blocks: p.blocks.filter((b) => b.id !== blockId) }
          : p
      ),
    }));
  }, []);

  const moveBlock = useCallback(
    (pageId: string, blockId: string, direction: "up" | "down") => {
      setData((prev) => ({
        ...prev,
        pages: prev.pages.map((p) => {
          if (p.id !== pageId) return p;
          const idx = p.blocks.findIndex((b) => b.id === blockId);
          if (idx < 0) return p;
          const target = direction === "up" ? idx - 1 : idx + 1;
          if (target < 0 || target >= p.blocks.length) return p;
          const blocks = [...p.blocks];
          [blocks[idx], blocks[target]] = [blocks[target], blocks[idx]];
          return { ...p, blocks };
        }),
      }));
    },
    []
  );

  const addTextAsset = useCallback((name: string, content: string) => {
    const asset: TextAsset = {
      id: uid("txt"),
      tenantId: "",
      name,
      content,
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      textAssets: [{ ...asset, tenantId: prev.activeTenantId }, ...prev.textAssets],
    }));
    return asset;
  }, []);

  const deleteTextAsset = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      textAssets: prev.textAssets.filter((t) => t.id !== id),
    }));
  }, []);

  const addMedia = useCallback(
    (input: Omit<MediaAsset, "id" | "createdAt" | "tenantId">) => {
      const asset: MediaAsset = {
        ...input,
        id: uid("med"),
        tenantId: "",
        createdAt: new Date().toISOString(),
      };
      setData((prev) => ({
        ...prev,
        media: [{ ...asset, tenantId: prev.activeTenantId }, ...prev.media],
      }));
      return asset;
    },
    []
  );

  const deleteMedia = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      media: prev.media.filter((m) => m.id !== id),
    }));
  }, []);

  const getTenant = useCallback(
    (id: string) => data.tenants.find((t) => t.id === id),
    [data.tenants]
  );
  const getSitesByTenant = useCallback(
    (tenantId: string) => data.sites.filter((s) => s.tenantId === tenantId),
    [data.sites]
  );
  const getPagesBySite = useCallback(
    (siteId: string) => data.pages.filter((p) => p.siteId === siteId),
    [data.pages]
  );
  const getSiteBySlug = useCallback(
    (slug: string) => data.sites.find((s) => s.slug === slug),
    [data.sites]
  );
  const getPageByPath = useCallback(
    (siteId: string, path: string) =>
      data.pages.find((p) => p.siteId === siteId && p.path === path),
    [data.pages]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      ...data,
      hydrated,
      toasts,
      notify,
      dismissToast,
      setActiveTenant,
      updateTenant,
      createTenant,
      createSite,
      updateSite,
      deleteSite,
      createPage,
      updatePage,
      deletePage,
      addBlock,
      updateBlock,
      removeBlock,
      moveBlock,
      addTextAsset,
      deleteTextAsset,
      addMedia,
      deleteMedia,
      getTenant,
      getSitesByTenant,
      getPagesBySite,
      getSiteBySlug,
      getPageByPath,
    }),
    [
      data,
      hydrated,
      toasts,
      notify,
      dismissToast,
      setActiveTenant,
      updateTenant,
      createTenant,
      createSite,
      updateSite,
      deleteSite,
      createPage,
      updatePage,
      deletePage,
      addBlock,
      updateBlock,
      removeBlock,
      moveBlock,
      addTextAsset,
      deleteTextAsset,
      addMedia,
      deleteMedia,
      getTenant,
      getSitesByTenant,
      getPagesBySite,
      getSiteBySlug,
      getPageByPath,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
