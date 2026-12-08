export type Plan = "FREE" | "PRO" | "ENTERPRISE";

export type BlockType =
  | "hero"
  | "text"
  | "image"
  | "features"
  | "cta"
  | "gallery"
  | "quote"
  | "divider"
  | "spacer";

export interface Block {
  id: string;
  type: BlockType;
  props: Record<string, any>;
}

export interface Page {
  id: string;
  siteId: string;
  title: string;
  slug: string;
  path: string;
  blocks: Block[];
  isPublished: boolean;
  seo: { title: string; description: string };
  updatedAt: string;
}

export interface Site {
  id: string;
  tenantId: string;
  name: string;
  slug: string;
  description: string;
  isPublished: boolean;
  primaryColor: string;
  accentColor: string;
  updatedAt: string;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  plan: Plan;
  brandColor: string;
}

export interface TextAsset {
  id: string;
  tenantId: string;
  name: string;
  content: string;
  createdAt: string;
}

export interface MediaAsset {
  id: string;
  tenantId: string;
  name: string;
  kind: "image" | "file";
  size: number;
  url: string;
  createdAt: string;
}

export interface StoreData {
  tenants: Tenant[];
  sites: Site[];
  pages: Page[];
  textAssets: TextAsset[];
  media: MediaAsset[];
  activeTenantId: string;
}
