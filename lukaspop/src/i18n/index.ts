import type { Locale } from "@/lib/routes";
import cs from "./cs.json";
import en from "./en.json";

export type Dictionary = typeof en;
export type Project = Dictionary["projects"]["items"][number];

const dictionaries: Record<Locale, Dictionary> = { en, cs };

/** Server only. Client components get the texts they need as props. */
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
