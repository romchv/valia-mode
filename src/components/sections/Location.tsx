import Image from "next/image";
import type { Dictionary } from "@/i18n/types";
import garden from "@/assets/garden.jpg";
import { VENUE } from "@/lib/content";
import { PinIcon } from "../Icons";

const dt = "text-[12px] font-normal tracking-[0.24em] text-moss uppercase";

export function Location({ t }: { t: Dictionary["location"] }) {
  const rows = [
    { label: t.venueLabel, value: VENUE.name, strong: true },
    { label: t.addressLabel, value: t.address },
    { label: t.parkingLabel, value: t.parking },
    { label: t.transportLabel, value: t.transport },
  ];

  return (
    <section id="location" className="px-6 py-24">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-12">
        <div className="min-w-0 flex-[1_1_440px]">
          <Image
            src={garden}
            alt={t.photoAlt}
            sizes="(min-width: 1000px) 540px, 100vw"
            placeholder="blur"
            className="block aspect-[4/5] w-full rounded-[240px_240px_6px_6px] object-cover object-[60%_center]"
          />
        </div>

        <div className="min-w-0 flex-[1_1_420px]">
          <p className="eyebrow">{t.kicker}</p>
          <h2 className="heading-lg mt-2.5 mb-5">{t.title}</h2>
          <p className="lead mb-[30px]">{t.intro}</p>

          <dl className="m-0 grid grid-cols-1 gap-4">
            {rows.map((r, i) => (
              <div key={r.label} className={i < rows.length - 1 ? "border-b border-line pb-3.5" : ""}>
                <dt className={dt}>{r.label}</dt>
                <dd className={`mx-0 mt-0.5 mb-0 ${r.strong ? "text-[19px] font-normal" : ""}`}>{r.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener"
            className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-olive px-7 py-3.5 text-[13px] font-normal tracking-[0.2em] text-olive uppercase no-underline transition-colors hover:bg-olive hover:text-ivory"
          >
            <PinIcon />
            {t.mapsCta}
          </a>
          <p className="mt-2.5 text-[14px] text-moss">
            {t.coordinates} {VENUE.coordinates}
          </p>
        </div>
      </div>
    </section>
  );
}
