import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  es: () => import("./dictionaries/es").then((m) => m.es),
  lt: () => import("./dictionaries/lt").then((m) => m.lt),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
