"use client";

import { useParams } from "next/navigation";
import SiteRenderer from "@/components/site/siteRenderer/siteRenderer";

export default function PublicSiteHome() {
  const params = useParams<{ slug: string }>();
  return <SiteRenderer slug={String(params.slug)} pagePath="/" />;
}
