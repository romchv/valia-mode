import type { Dictionary } from "@/i18n/types";
import { CityIcon, PlaneIcon, SeaIcon } from "../Icons";

export function Travel({ t }: { t: Dictionary["travel"] }) {
  const cards = [
    { Icon: PlaneIcon, ...t.fly },
    { Icon: SeaIcon, ...t.seaside },
    { Icon: CityIcon, ...t.city },
  ];

  return (
    <section id="travel" className="border-y border-line bg-ivory px-6 py-24">
      <div className="mx-auto max-w-[1120px]">
        <p className="eyebrow text-center">{t.kicker}</p>
        <h2 className="heading-lg mt-2.5 mb-[18px] text-center">{t.title}</h2>
        <p className="mx-auto mb-12 max-w-[680px] text-center">{t.intro}</p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {cards.map(({ Icon, title, text }) => (
            // Centred on phones, left-aligned on wider screens (as in the design)
            <div key={title} className="rounded-md border border-line bg-cream px-7 py-8 text-center nav:text-left">
              <Icon className="inline-block text-olive" />
              <h3 className="mt-3.5 mb-1.5 font-serif text-[26px] font-medium">{title}</h3>
              <p className="m-0">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
