/** All addresses of the site. Has no dependency on the texts, so client components can use it. */
export const SITE_URL = "https://lukaspop.com";
export const MAIL = "hello@lukaspop.com";

export type Locale = "en" | "cs";

const pages = {
  home: { en: "/", cs: "/cs" },
  about: { en: "/about-me", cs: "/cs/o-mne" },
  projects: { en: "/projects", cs: "/cs/projekty" },
  cookies: { en: "/cookies", cs: "/cs/cookies" },
  privacy: { en: "/privacy-policy", cs: "/cs/privacy-policy" },
} as const;
export type PageKey = keyof typeof pages;

/** Projects with their own page. The content is in src/i18n/cases.ts. */
export const caseSlugs = [
  "vsemi-deseti",
  "hospodsky-brawl",
  "osobni-stranka",
  "pixel-dread",
] as const;
export type CaseSlug = (typeof caseSlugs)[number];

export const pagePath = (page: PageKey, locale: Locale): string => pages[page][locale];
export const casePath = (slug: CaseSlug, locale: Locale) => `${pages.projects[locale]}/${slug}`;

/** Every page in both languages. */
export const routePairs: Record<Locale, string>[] = [
  ...Object.values(pages),
  ...caseSlugs.map((slug) => ({ en: casePath(slug, "en"), cs: casePath(slug, "cs") })),
];

/** The same page in the given language, the home page if there is none. */
export const translatePath = (path: string, locale: Locale) =>
  (routePairs.find((pair) => pair.en === path || pair.cs === path) ?? pages.home)[locale];
