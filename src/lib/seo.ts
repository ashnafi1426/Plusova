import type { Metadata } from "next";
import type { Industry } from "@prisma/client";

export const INDUSTRY_LABELS: Record<Industry, string> = {
  BEAUTY: "Beauty & Salons",
  PHONES_ELECTRONICS: "Phones & Electronics",
  TRAVEL: "Travel & Tours",
  FOOD: "Food & Cafes",
  RETAIL: "Retail & Fashion",
  OTHER: "Other Industries",
};

export function formatIndustry(industry: Industry): string {
  return INDUSTRY_LABELS[industry] ?? industry;
}

export const DEFAULT_SEO_KEYWORDS: string[] = [
  "keydigitalmarketting",
  "keydigitalmarketing",
  "Key Digital Marketing",
  "digital marketing agency Ethiopia",
  "social media marketing Ethiopia",
  "9:16 vertical video production",
  "TikTok marketing Ethiopia",
  "Instagram Reels agency Ethiopia",
  "Addis Ababa digital marketing",
  "Kombolcha digital marketing",
];

export interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noIndex?: boolean;
  keywords?: string[];
  /** The title already contains the brand name, so skip the "| Key Digital Marketing" suffix. */
  absoluteTitle?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage = "/brand/og-default.jpg",
  noIndex = false,
  keywords,
  absoluteTitle = false,
}: BuildMetadataOptions): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const canonicalUrl = path === "/" ? siteUrl : `${siteUrl}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...DEFAULT_SEO_KEYWORDS, ...keywords] : DEFAULT_SEO_KEYWORDS,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
