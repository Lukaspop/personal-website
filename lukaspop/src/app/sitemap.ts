import type { MetadataRoute } from "next";
import { SITE_URL, pagePath, type PageKey } from "@/i18n";

const pages: { key: PageKey; priority: number }[] = [
  { key: "home", priority: 1 },
  { key: "about", priority: 0.8 },
  { key: "projects", priority: 0.8 },
  { key: "cookies", priority: 0.2 },
  { key: "privacy", priority: 0.2 },
];

const url = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return pages.flatMap(({ key, priority }) => {
    const en = url(pagePath(key, "en"));
    const cs = url(pagePath(key, "cs"));
    const languages = { en, cs, "x-default": en };

    return [en, cs].map((loc) => ({
      url: loc,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
