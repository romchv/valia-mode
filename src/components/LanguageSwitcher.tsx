"use client";

import { useEffect, useId, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { ChevronIcon, GlobeIcon } from "./Icons";
import { useSwitchLocale } from "./useSwitchLocale";

/** Small "EN ▾" menu in the header. Not in the design: styled to match the nav links. */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();
  const switchLocale = useSwitchLocale(current);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${localeNames[current]}`}
        className="flex h-11 items-center gap-1.5 rounded-full px-2 text-[13px] font-normal tracking-[0.16em] text-olive uppercase hover:bg-sand/70"
      >
        <GlobeIcon />
        {current}
        <ChevronIcon className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          id={listId}
          className="absolute right-0 top-full z-30 mt-1 min-w-44 list-none tracking-normal normal-case border border-line bg-paper p-1.5 shadow-[0_18px_36px_rgba(43,42,34,0.18)]"
        >
          {locales.map((l) => (
            <li key={l}>
              <a
                href={`/${l}`}
                lang={l}
                aria-current={l === current ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  switchLocale(l);
                }}
                className={`flex items-center justify-between gap-4 px-3 py-2.5 text-[16px] text-ink no-underline hover:bg-sand ${
                  l === current ? "bg-selected" : ""
                }`}
              >
                <span className="font-serif text-[19px] font-medium">{localeNames[l]}</span>
                <span className="text-[12px] tracking-[0.2em] text-moss uppercase">{l}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
