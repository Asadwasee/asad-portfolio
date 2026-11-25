import type { Metadata } from "next";
import { PERSONAL_INFO } from "@/data/personal";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://asadwaseem.dev";

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
}

export function getSiteUrl(): string {
  return SITE_URL;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: `${PERSONAL_INFO.name} Portfolio`,
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}