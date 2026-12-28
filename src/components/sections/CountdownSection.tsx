"use client";

import type { Dictionary } from "@/i18n/types";
import { useCountdown } from "../useCountdown";

export function CountdownSection({ t }: { t: Dictionary["countdown"] }) {
  const c = useCountdown();
  const units = [
    { value: c?.days, label: t.days },
    { value: c?.hours, label: t.hours },
    { value: c?.mins, label: t.minutes },
    { value: c?.secs, label: t.seconds },
  ];

  return (
    <section className="border-y border-line-soft bg-sand px-6 py-20 text-center">
      <p className="eyebrow tracking-[0.32em] text-moss">{t.kicker}</p>
      <p className="mt-2.5 mb-[34px] font-names text-[clamp(44px,7vw,64px)] leading-none">19.09.2027</p>
      <div className="flex flex-wrap justify-center gap-[clamp(8px,2.5vw,16px)]" role="timer" aria-live="off">
        {units.map((u) => (
          <div key={u.label} className="w-[clamp(72px,19vw,128px)] rounded-md border border-tile py-5">
            <div className="font-names text-[clamp(32px,8vw,52px)] leading-none tabular-nums">{u.value ?? "–"}</div>
            <div className="mt-2 text-[12px] tracking-[0.24em] text-moss uppercase">{u.label}</div>
          </div>
        ))}
      </div>
      <p className="mt-[30px] font-serif text-[22px] italic">{t.outro}</p>
    </section>
  );
}
