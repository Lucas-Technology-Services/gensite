import type { StoreData } from "./types";

const IMG = {
  a: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1600&q=80",
  b: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
  c: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
  d: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
  e: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
  f: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
};

export const seedData: StoreData = {
  activeTenantId: "tenant_aurora",
  tenants: [
    {
      id: "tenant_aurora",
      name: "Aurora Studio",
      slug: "aurora-studio",
      plan: "PRO",
      brandColor: "#4f46e5",
    },
    {
      id: "tenant_nimbus",
      name: "Nimbus Labs",
      slug: "nimbus-labs",
      plan: "ENTERPRISE",
      brandColor: "#0ea5e9",
    },
  ],
  sites: [
    {
      id: "site_aurora_portfolio",
      tenantId: "tenant_aurora",
      name: "Aurora Portfolio",
      slug: "aurora-portfolio",
      description:
        "Portfólio digital de um estúdio de design de produto focado em marcas memoráveis.",
      isPublished: true,
      primaryColor: "#4f46e5",
      accentColor: "#7c3aed",
      updatedAt: "2026-11-28T14:20:00.000Z",
    },
    {
      id: "site_aurora_blog",
      tenantId: "tenant_aurora",
      name: "Aurora Journal",
      slug: "aurora-journal",
      description: "Um blog sobre design, tecnologia e processos criativos.",
      isPublished: false,
      primaryColor: "#0f766e",
      accentColor: "#14b8a6",
      updatedAt: "2026-11-30T09:10:00.000Z",
    },
    {
      id: "site_nimbus_saas",
      tenantId: "tenant_nimbus",
      name: "Nimbus SaaS",
      slug: "nimbus-saas",
      description:
        "Landing page de um produto SaaS para orquestração de dados em tempo real.",
      isPublished: true,
      primaryColor: "#0ea5e9",
      accentColor: "#6366f1",
      updatedAt: "2026-12-01T18:45:00.000Z",
    },
    {
      id: "site_nimbus_docs",
      tenantId: "tenant_nimbus",
      name: "Nimbus Docs",
      slug: "nimbus-docs",
      description: "Documentação e central de ajuda do produto Nimbus.",
      isPublished: true,
      primaryColor: "#0ea5e9",
      accentColor: "#22c55e",
      updatedAt: "2026-12-02T11:30:00.000Z",
    },
  ],
  pages: [
    {
      id: "page_aurora_home",
      siteId: "site_aurora_portfolio",
      title: "Início",
      slug: "home",
      path: "/",
      isPublished: true,
      seo: {
        title: "Aurora Studio — Design de produto",
        description: "Criamos marcas e produtos digitais memoráveis.",
      },
      updatedAt: "2026-11-28T14:20:00.000Z",
      blocks: [
        {
          id: "blk_aurora_hero",
          type: "hero",
          props: {
            eyebrow: "Estúdio de design",
            title: "Damos forma a marcas que as pessoas amam.",
            subtitle:
              "Somos um estúdio de design de produto que conecta estratégia, estética e tecnologia para criar experiências digitais inesquecíveis.",
            ctaLabel: "Ver projetos",
            ctaHref: "#projetos",
            image: IMG.a,
          },
        },
        {
          id: "blk_aurora_features",
          type: "features",
          props: {
            title: "O que fazemos",
            subtitle: "Do conceito ao lançamento, cuidamos de cada detalhe.",
            items: [
              { icon: "palette", title: "Branding", text: "Identidades visuais marcantes e sistemas escaláveis." },
              { icon: "layout", title: "Product Design", text: "Interfaces claras, acessíveis e focadas em resultado." },
              { icon: "code", title: "Web Development", text: "Sites rápidos, responsivos e fáceis de manter." },
            ],
          },
        },
        {
          id: "blk_aurora_gallery",
          type: "gallery",
          props: {
            title: "Projetos selecionados",
            images: [
              { src: IMG.b, alt: "Dashboard analítico" },
              { src: IMG.c, alt: "Sessão de trabalho" },
              { src: IMG.d, alt: "Equipe colaborando" },
            ],
          },
        },
        {
          id: "blk_aurora_cta",
          type: "cta",
          props: {
            title: "Vamos construir algo memorável?",
            subtitle: "Conte-nos sobre o seu próximo projeto.",
            ctaLabel: "Fale com a gente",
            ctaHref: "#contato",
          },
        },
      ],
    },
    {
      id: "page_aurora_about",
      siteId: "site_aurora_portfolio",
      title: "Sobre",
      slug: "sobre",
      path: "/sobre",
      isPublished: true,
      seo: {
        title: "Sobre — Aurora Studio",
        description: "Conheça o time por trás da Aurora Studio.",
      },
      updatedAt: "2026-11-27T10:00:00.000Z",
      blocks: [
        {
          id: "blk_aurora_about_text",
          type: "text",
          props: {
            title: "Sobre nós",
            body: "A Aurora Studio nasceu da vontade de unir design e engenharia em um só lugar. Trabalhamos com startups e grandes empresas para transformar ideias em produtos digitais que as pessoas realmente querem usar.",
            align: "left",
          },
        },
        {
          id: "blk_aurora_about_quote",
          type: "quote",
          props: {
            text: "Bom design é invisível: ele simplesmente funciona.",
            author: "Equipe Aurora",
          },
        },
      ],
    },
    {
      id: "page_nimbus_home",
      siteId: "site_nimbus_saas",
      title: "Início",
      slug: "home",
      path: "/",
      isPublished: true,
      seo: {
        title: "Nimbus — Orquestração de dados em tempo real",
        description: "A plataforma para mover dados com confiança.",
      },
      updatedAt: "2026-12-01T18:45:00.000Z",
      blocks: [
        {
          id: "blk_nimbus_hero",
          type: "hero",
          props: {
            eyebrow: "Plataforma de dados",
            title: "Mova dados em tempo real, sem complicação.",
            subtitle:
              "O Nimbus conecta suas fontes, transforma e entrega dados confiáveis para todos os seus produtos em segundos.",
            ctaLabel: "Começar grátis",
            ctaHref: "#comecar",
            image: IMG.e,
          },
        },
        {
          id: "blk_nimbus_features",
          type: "features",
          props: {
            title: "Feito para times de engenharia",
            subtitle: "Escalabilidade, observabilidade e controle total.",
            items: [
              { icon: "zap", title: "Baixa latência", text: "Streaming sub-segundo para apps em tempo real." },
              { icon: "shield", title: "Seguro por padrão", text: "Criptografia ponta a ponta e controle de acesso." },
              { icon: "activity", title: "Observável", text: "Métricas e traces integrados em cada pipeline." },
            ],
          },
        },
        {
          id: "blk_nimbus_cta",
          type: "cta",
          props: {
            title: "Pronto para escalar seus dados?",
            subtitle: "Crie sua conta e comece em minutos.",
            ctaLabel: "Criar conta",
            ctaHref: "#signup",
          },
        },
      ],
    },
    {
      id: "page_nimbus_docs_home",
      siteId: "site_nimbus_docs",
      title: "Documentação",
      slug: "home",
      path: "/",
      isPublished: true,
      seo: {
        title: "Nimbus Docs",
        description: "Guias e referência do Nimbus.",
      },
      updatedAt: "2026-12-02T11:30:00.000Z",
      blocks: [
        {
          id: "blk_nimbus_docs_text",
          type: "text",
          props: {
            title: "Central de ajuda",
            body: "Encontre guias rápidos, referências de API e boas práticas para tirar o máximo do Nimbus. Use o menu lateral para navegar entre os tópicos.",
            align: "left",
          },
        },
      ],
    },
  ],
  textAssets: [
    {
      id: "txt_aurora_manifesto",
      tenantId: "tenant_aurora",
      name: "Manifesto da marca.txt",
      content:
        "Acreditamos que design é uma forma de resolver problemas. Cada pixel tem um propósito, cada interação conta uma história. Nosso compromisso é com a clareza, a beleza e a função.",
      createdAt: "2026-11-20T08:00:00.000Z",
    },
    {
      id: "txt_nimbus_launch",
      tenantId: "tenant_nimbus",
      name: "Copy de lançamento.md",
      content:
        "## Nimbus 2.0\n\nA nova geração da plataforma de dados chegou. Mais rápida, mais segura e com pipelines visualmente editáveis. Experimente hoje mesmo.",
      createdAt: "2026-11-29T16:30:00.000Z",
    },
  ],
  media: [
    {
      id: "med_aurora_logo",
      tenantId: "tenant_aurora",
      name: "aurora-logo.svg",
      kind: "image",
      size: 8421,
      url: IMG.a,
      createdAt: "2026-11-18T12:00:00.000Z",
    },
    {
      id: "med_nimbus_cover",
      tenantId: "tenant_nimbus",
      name: "nimbus-cover.jpg",
      kind: "image",
      size: 284331,
      url: IMG.e,
      createdAt: "2026-11-25T09:15:00.000Z",
    },
  ],
};
