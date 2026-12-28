import Image from "next/image";
import type { Dictionary } from "@/i18n/types";
import dinner from "@/assets/dinner.jpg";

/** Index in the schedule of the dinner, which shows a photo. */
const DINNER = 5;

export function WeddingDay({ t }: { t: Dictionary["day"] }) {
  return (
    <section id="day" className="px-6 py-24">
      <div className="mx-auto max-w-[880px]">
        <p className="kicker text-center">{t.kicker}</p>
        <h2 className="heading-lg my-1.5 text-center">{t.title}</h2>
        <p className="mb-[52px] text-center text-[13px] font-normal tracking-[0.3em] uppercase">{t.date}</p>

        <ol className="ml-2 flex list-none flex-col border-l border-gold p-0">
          {t.schedule.map((s, i) => (
            <li key={s.time} className="relative flex flex-wrap gap-x-8 gap-y-1 pb-[34px] pl-9">
              <span
                aria-hidden
                className="absolute top-2 -left-[7px] size-[13px] rounded-full border border-gold bg-lemon"
              />
              <div className="flex-[0_0_140px] font-names text-[26px] leading-[1.3] text-olive">{s.time}</div>
              <div className="min-w-0 flex-[1_1_320px]">
                <h3 className="m-0 font-serif text-[26px] leading-[1.3] font-medium">{s.title}</h3>
                <p className="mt-1">{s.text}</p>
                {i === DINNER && (
                  <figure className="print-frame mt-[26px] mb-2 ml-1.5 w-[min(260px,70vw)] -rotate-3 px-3.5 pt-3.5 pb-[54px] shadow-[0_18px_36px_rgba(43,42,34,0.28)]">
                    <Image
                      src={dinner}
                      alt={t.dinnerPhotoAlt}
                      sizes="260px"
                      placeholder="blur"
                      className="block aspect-square w-full bg-sage object-cover object-[center_62%]"
                    />
                  </figure>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
