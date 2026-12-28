export const locales = ["en", "es", "lt"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie holding the visitor's language. */
export const LOCALE_COOKIE = "NEXT_LOCALE";
/** Cookie set once the visitor has answered the language pop-up. */
export const LOCALE_CHOSEN_COOKIE = "lang_chosen";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  lt: "Lietuvių",
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Saves the chosen language for a year (client side). */
export function rememberLocale(locale: Locale) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${maxAge}; samesite=lax`;
  document.cookie = `${LOCALE_CHOSEN_COOKIE}=1; path=/; max-age=${maxAge}; samesite=lax`;
}
