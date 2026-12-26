import en from "./en.json";
import cs from "./cs.json";
import { toCs } from "@/lib/routeMap";

export type Locale = "en" | "cs";
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, cs };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export const SITE_URL = "https://lukaspop.com";

const enPaths = {
  home: "/",
  about: "/about-me",
  projects: "/projects",
  cookies: "/cookies",
  privacy: "/privacy-policy",
} as const;

export type PageKey = keyof typeof enPaths;

export function pagePath(page: PageKey, locale: Locale): string {
  return locale === "cs" ? toCs(enPaths[page]) : enPaths[page];
}
