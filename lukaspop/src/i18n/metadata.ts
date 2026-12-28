import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { cases } from "@/i18n/cases";
import { projectImage } from "@/i18n/projects";
import {
  casePath,
  pagePath,
  SITE_URL,
  type CaseSlug,
  type Locale,
  type PageKey,
} from "@/lib/routes";

export function layoutMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.siteTitle, template: meta.titleTemplate },
    description: meta.description,
    twitter: { card: "summary_large_image" },
  };
}

interface Page {
  locale: Locale;
  title: string;
  description: string;
  path: (locale: Locale) => string;
  /** The home page has its full title written out, without the template. */
  absoluteTitle?: boolean;
  image?: { url: string; alt: string };
}

function build({ locale, title, description, path, absoluteTitle, image }: Page): Metadata {
  const { meta } = getDictionary(locale);
  const url = (l: Locale) => SITE_URL + path(l);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url(locale),
      languages: { cs: url("cs"), en: url("en"), "x-default": url("en") },
    },
    openGraph: {
      title: absoluteTitle ? title : meta.titleTemplate.replace("%s", title),
      description,
      url: url(locale),
      siteName: "Lukaspop",
      locale: meta.ogLocale,
      alternateLocale: getDictionary(locale === "cs" ? "en" : "cs").meta.ogLocale,
      type: "website",
      images: [
        image ?? { url: `/og-${locale}.jpg`, width: 1200, height: 630, alt: meta.ogImageAlt },
      ],
    },
  };
}

export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { title, description } = getDictionary(locale)[page].meta;
  return build({
    locale,
    title,
    description,
    path: (l) => pagePath(page, l),
    absoluteTitle: page === "home",
  });
}

export function caseMetadata(locale: Locale, slug: CaseSlug): Metadata {
  const project = getDictionary(locale).projects.items.find((item) => item.slug === slug)!;
  return build({
    locale,
    title: project.title,
    description: cases[locale][slug].lead,
    path: (l) => casePath(slug, l),
    // This website is its own project, the shared picture shows it best
    image:
      slug === "osobni-stranka" ? undefined : { url: projectImage(project), alt: project.imageAlt },
  });
}
