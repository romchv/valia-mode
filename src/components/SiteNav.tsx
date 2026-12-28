"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { SECTIONS } from "@/lib/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { MenuIcon } from "./Icons";

const pill =
  "rounded-full bg-olive text-[13px] font-normal tracking-[0.16em] text-ivory uppercase no-underline hover:bg-[#3f4824]";

export function SiteNav({
  locale,
  nav,
  menu,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  menu: Dictionary["mobileMenu"];
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav aria-label={nav.sections} className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-3.5">
          <a href="#top" className="font-names text-[26px] tracking-[0.08em] text-ink no-underline">
            V &amp; M
          </a>

          {/* Wide screens */}
          <div className="hidden flex-wrap items-center gap-x-[22px] gap-y-1.5 text-[13px] font-normal tracking-[0.16em] uppercase nav:flex">
            {SECTIONS.map((key) => (
              <a key={key} href={`#${key}`} className="text-olive no-underline hover:underline underline-offset-4">
                {nav[key]}
              </a>
            ))}
            <LanguageSwitcher current={locale} label={nav.language} />
            <a href="#rsvp" className={`${pill} px-[18px] py-2`}>
              {nav.rsvp}
            </a>
          </div>

          {/* Narrow screens */}
          <div className="flex items-center gap-1 nav:hidden">
            <LanguageSwitcher current={locale} label={nav.language} />
            <a href="#rsvp" className={`${pill} ml-1 px-5 py-2.5`}>
              {nav.rsvp}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={nav.openMenu}
              aria-expanded={menuOpen}
              className="flex size-11 items-center justify-center text-ink"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} nav={nav} t={menu} />
    </>
  );
}
