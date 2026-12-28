import type { Dictionary } from "@/i18n/types";
import { SWATCHES } from "@/lib/content";
import { rich } from "@/lib/rich";

export function DressCode({ t }: { t: Dictionary["dress"] }) {
  return (
    <section id="dress" className="px-6 py-24">
      <div className="mx-auto max-w-[880px] text-center">
        <p className="eyebrow">{t.kicker}</p>
        <h2 className="heading-lg mt-2.5 mb-[18px]">{t.title}</h2>
        <p className="lead mx-auto mb-3.5 max-w-[640px]">{t.intro}</p>
        <p className="mx-auto mb-11 max-w-[640px] text-[15px]">{rich(t.note)}</p>

        <p className="mb-[18px] text-[12px] font-normal tracking-[0.3em] text-moss uppercase">{t.paletteLabel}</p>
        <ul className="m-0 flex list-none flex-wrap justify-center gap-[22px] p-0">
          {SWATCHES.map((s) => (
            <li key={s.key} className="w-[110px] text-center">
              <div
                aria-hidden
                className="mx-auto size-[92px] rounded-full border border-ink/20 shadow-[inset_0_0_0_6px_#F5F5DB]"
                style={{ background: s.hex }}
              />
              <div className="mt-2.5 font-serif text-[20px] font-medium">{t.swatches[s.key]}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
