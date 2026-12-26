import type { Metadata } from "next";
import { getDictionary, pagePath, SITE_URL, type Locale, type PageKey } from "@/i18n";

const OG_IMAGE = { url: "/LukaspopWebsite.jpg", width: 1200, height: 630 };

function openGraph(locale: Locale, title: string, description: string, url: string) {
  const t = getDictionary(locale);
  return {
    title,
    description,
    url,
    siteName: "Lukaspop",
    locale: t.meta.ogLocale,
    type: "website" as const,
    images: [{ ...OG_IMAGE, alt: t.meta.ogImageAlt }],
  };
}

export function layoutMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  const url = SITE_URL + pagePath("home", locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.siteTitle, template: meta.titleTemplate },
    description: meta.description,
    openGraph: openGraph(locale, meta.siteTitle, meta.description, url),
    twitter: { card: "summary_large_image" },
  };
}

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const t = getDictionary(locale);
  const { title, description } = t[page].meta;
  const isHome = page === "home";
  const fullTitle = isHome ? title : t.meta.titleTemplate.replace("%s", title);
  const url = (l: Locale) => SITE_URL + pagePath(page, l);

  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url(locale),
      languages: { cs: url("cs"), en: url("en"), "x-default": url("en") },
    },
    openGraph: openGraph(locale, fullTitle, description, url(locale)),
  };
}
