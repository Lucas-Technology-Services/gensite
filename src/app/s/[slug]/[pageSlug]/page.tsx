"use client";

import { useParams } from "next/navigation";
import SiteRenderer from "@/components/site/siteRenderer/siteRenderer";

export default function PublicSitePage() {
  const params = useParams<{ slug: string; pageSlug: string }>();
  return (
    <SiteRenderer slug={String(params.slug)} pagePath={`/${params.pageSlug}`} />
  );
}
