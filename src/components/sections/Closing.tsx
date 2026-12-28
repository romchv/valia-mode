"use client";

import type { Dictionary } from "@/i18n/types";
import { fill } from "@/lib/rich";
import { LemonCorners } from "../LemonCorners";
import { useCountdown } from "../useCountdown";

export function Closing({ t }: { t: Dictionary["footer"] }) {
  const c = useCountdown();

  return (
    <footer className="relative overflow-hidden px-6 pt-[110px] pb-[90px] text-center">
      <LemonCorners topClass="w-[clamp(90px,26vw,170px)]" bottomClass="w-[clamp(84px,24vw,160px)]" />
      <div className="relative mx-auto max-w-[640px]">
        <h2 className="mb-5 font-display text-[clamp(36px,5vw,52px)] leading-[1.15] font-normal">{t.title}</h2>
        <p className="mb-8">{t.text}</p>
        <p className="kicker">{t.withLove}</p>
        <p className="mt-1 mb-1.5 font-names text-[clamp(44px,7vw,64px)] leading-[1.1]">Valia &amp; Modestas</p>
        <p className="mb-[30px] text-[13px] font-normal tracking-[0.32em] uppercase">{t.date}</p>
        <p className="m-0 min-h-[1.65em] font-names text-[30px] tracking-[0.06em] tabular-nums">
          {c ? fill(t.countdown, { d: c.days, h: c.hours, m: c.mins, s: c.secs }) : ""}
        </p>
      </div>
    </footer>
  );
}
