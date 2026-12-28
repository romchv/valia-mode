"use client";

import { useEffect, useRef, useState } from "react";
import { LOCALE_CHOSEN_COOKIE, localeNames, locales, rememberLocale, type Locale } from "@/i18n/config";
import { LemonCorners } from "./LemonCorners";
import { useSwitchLocale } from "./useSwitchLocale";

// Shown before a language is picked, so it speaks all three
const WELCOME: Record<Locale, string> = { en: "Welcome", es: "Bienvenidos", lt: "Sveiki atvykę" };
const CHOOSE: Record<Locale, string> = {
  en: "Choose your language",
  es: "Elige tu idioma",
  lt: "Pasirinkite kalbą",
};

/** Asks for a language on the first visit. Not in the design: built from the hero card's style. */
export function LanguagePopup({ current }: { current: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(false);
  const switchLocale = useSwitchLocale(current);

  useEffect(() => {
    const chosen = document.cookie.split("; ").some((c) => c.startsWith(`${LOCALE_CHOSEN_COOKIE}=`));
    // Reading a cookie is only possible after hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!chosen) setShow(true);
  }, []);

  useEffect(() => {
    if (show && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [show]);

  if (!show) return null;

  const choose = (l: Locale) => {
    dialog.current?.close();
    setShow(false);
    switchLocale(l);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="lang-popup-title"
      // Escape keeps the language the site opened in
      onCancel={() => rememberLocale(current)}
      onClose={() => setShow(false)}
      className="m-auto w-[min(520px,92vw)] max-w-none overflow-hidden bg-cream p-0 text-ink shadow-[0_30px_60px_rgba(43,42,34,0.35)] backdrop:bg-ink/55 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative px-[clamp(16px,5vw,40px)] pt-[clamp(48px,10vw,60px)] pb-[clamp(40px,8vw,52px)] text-center">
        <LemonCorners topClass="w-[clamp(72px,20vw,120px)]" bottomClass="w-[clamp(68px,18vw,110px)]" />
        <div className="relative border border-gold px-[clamp(14px,4vw,28px)] pt-9 pb-8">
          <p id="lang-popup-title" className="m-0 font-names text-[clamp(34px,8vw,48px)] leading-none tracking-[0.04em]">
            V &amp; M
          </p>
          <p className="mt-4 mb-1 font-serif text-[21px] text-moss italic">
            {locales.map((l) => WELCOME[l]).join(" · ")}
          </p>
          <p className="m-0 text-[12px] font-normal tracking-[0.22em] text-moss uppercase">
            {locales.map((l) => CHOOSE[l]).join(" · ")}
          </p>

          <ul className="mx-auto mt-7 flex max-w-[300px] list-none flex-col gap-3 p-0">
            {locales.map((l) => (
              <li key={l}>
                <button
                  type="button"
                  lang={l}
                  onClick={() => choose(l)}
                  autoFocus={l === current}
                  className={`flex w-full items-center justify-between rounded-full border px-6 py-3 text-ink transition-colors hover:border-olive hover:bg-selected ${
                    l === current ? "border-olive bg-selected" : "border-line-strong bg-paper"
                  }`}
                >
                  <span className="font-serif text-[22px] font-medium">{localeNames[l]}</span>
                  <span className="text-[12px] font-normal tracking-[0.24em] text-moss uppercase">{l}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
