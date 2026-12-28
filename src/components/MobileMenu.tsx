"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { Dictionary } from "@/i18n/types";
import { SECTIONS } from "@/lib/content";
import { fill, rich } from "@/lib/rich";
import { ArrowIcon, CloseIcon } from "./Icons";
import { LemonCorners } from "./LemonCorners";
import { useCountdown } from "./useCountdown";

export function MobileMenu({
  open,
  onClose,
  nav,
  t,
}: {
  open: boolean;
  onClose: () => void;
  nav: Dictionary["nav"];
  t: Dictionary["mobileMenu"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const countdown = useCountdown();

  // Close first, then scroll: the page can't scroll while the menu is open
  const goTo = (e: MouseEvent<HTMLAnchorElement>) => {
    const hash = e.currentTarget.hash;
    e.preventDefault();
    onClose();
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView();
      history.replaceState(null, "", hash);
    });
  };

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Close if the screen gets wide enough for the full nav
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 47.5rem)");
    const onChange = () => mq.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open, onClose]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label={nav.sections}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-cream p-0 text-ink backdrop:bg-transparent"
    >
      <div className="relative flex min-h-dvh flex-col overflow-hidden text-[16px] leading-normal">
        <LemonCorners topClass="w-[120px]" bottomClass="w-[120px] opacity-90" />

        <div className="relative flex items-center justify-between py-3.5 pr-5 pl-6">
          <span className="font-names text-[26px] tracking-[0.08em]">V &amp; M</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={nav.closeMenu}
            className="flex size-11 items-center justify-center rounded-full border border-gold bg-ivory text-ink"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="relative px-7 pt-[18px] pb-2.5">
          <p className="kicker text-[22px]">{t.tagline}</p>
          <p className="mt-0.5 text-[12px] font-normal tracking-[0.3em] uppercase">{t.date}</p>
        </div>

        <nav aria-label={nav.sections} className="relative px-7 pt-2.5">
          <ol className="m-0 list-none border-t border-line p-0">
            {SECTIONS.map((key, i) => (
              <li key={key}>
                <a
                  href={`#${key}`}
                  onClick={goTo}
                  className="flex items-center gap-4 border-b border-line py-4 text-ink no-underline"
                >
                  <span className="w-[26px] flex-none text-[12px] font-normal tracking-[0.1em] text-moss">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[32px] leading-[1.1]">{t.links[key].label}</span>
                    <span className="mt-0.5 block font-serif text-[16px] text-moss italic">{t.links[key].hint}</span>
                  </span>
                  <ArrowIcon className="text-olive" />
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="relative mt-auto flex flex-col items-center gap-2.5 px-7 pt-7 pb-10">
          <a href="#rsvp" onClick={goTo} className="btn-pill block w-full p-[17px] text-center text-[14px]">
            {t.cta}
          </a>
          <p className="m-0 text-[14px]">{rich(t.replyBy)}</p>
          <p className="mt-1.5 font-names text-[20px] tracking-[0.04em] text-olive">
            {countdown ? fill(t.daysToGo, { days: countdown.days }) : " "}
          </p>
        </div>
      </div>
    </dialog>
  );
}
