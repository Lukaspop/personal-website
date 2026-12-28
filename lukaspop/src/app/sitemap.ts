import type { MetadataRoute } from "next";
import { routePairs, SITE_URL } from "@/lib/routes";

const url = (path: string) => (path === "/" ? SITE_URL : SITE_URL + path);

export default function sitemap(): MetadataRoute.Sitemap {
  return routePairs.flatMap((pair) => {
    const en = url(pair.en);
    const cs = url(pair.cs);
    return [en, cs].map((loc) => ({
      url: loc,
      alternates: { languages: { en, cs, "x-default": en } },
    }));
  });
}
