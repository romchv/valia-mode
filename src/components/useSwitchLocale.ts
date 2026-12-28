"use client";

import { useRouter } from "next/navigation";
import { rememberLocale, type Locale } from "@/i18n/config";

/** Saves the language and moves to its page, keeping the scroll position. */
export function useSwitchLocale(current: Locale) {
  const router = useRouter();
  return (locale: Locale) => {
    rememberLocale(locale);
    if (locale !== current) router.replace(`/${locale}${window.location.hash}`, { scroll: false });
  };
}
