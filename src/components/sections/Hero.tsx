import Image from "next/image";
import type { Dictionary } from "@/i18n/types";
import garden from "@/assets/garden.jpg";
import proposal from "@/assets/proposal.jpg";
import { LemonCorners } from "../LemonCorners";

export function Hero({ t }: { t: Dictionary["hero"] }) {
  return (
    <header
      id="top"
      className="relative flex min-h-[820px] items-center justify-center px-5 pt-20 pb-24"
    >
      <Image
        src={garden}
        alt=""
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover object-[center_60%]"
      />

      <div className="flex flex-wrap items-center justify-center">
        {/* Invitation card */}
        <div className="relative w-[min(560px,92vw)] overflow-hidden bg-cream px-[clamp(16px,5vw,48px)] pt-[clamp(56px,12vw,72px)] pb-[clamp(44px,10vw,60px)] text-center shadow-[0_30px_60px_rgba(43,42,34,0.28)]">
          <LemonCorners />
          <div className="relative border border-gold px-[clamp(12px,3vw,24px)] pt-[clamp(32px,8vw,44px)] pb-[clamp(30px,7vw,40px)]">
            <p className="kicker">{t.kicker}</p>
            <h1 className="mt-3.5 mb-2.5 font-names text-[clamp(36px,9vw,84px)] leading-none font-normal tracking-[0.04em]">
              VALIA &amp; MODE
            </h1>
            <p className="m-0 text-[14px] font-normal tracking-[0.32em] uppercase">{t.date}</p>
            <p className="mt-1 text-[13px] font-normal tracking-[0.32em] text-moss uppercase">{t.place}</p>
            <p className="mx-auto mt-[26px] max-w-[380px] font-serif text-[21px] leading-[1.45]">{t.invitation}</p>
            <a href="#rsvp" className="btn-pill mt-[30px]">
              {t.cta}
            </a>
          </div>
        </div>

        {/* Proposal photo, tucked against the card on wide screens */}
        <figure
          className="print-frame relative z-[2] w-[min(270px,72vw)] rotate-[4deg] px-3.5 pt-3.5 pb-[18px] shadow-[0_18px_36px_rgba(43,42,34,0.3)]"
          style={{
            margin:
              "clamp(-36px, calc((100vw - 700px) * 0.2), 40px) 0 0 clamp(-48px, calc((600px - 100vw) * 0.2), 0px)",
          }}
        >
          <Image
            src={proposal}
            alt={t.photoAlt}
            sizes="270px"
            placeholder="blur"
            className="block aspect-square w-full bg-sage object-cover object-[center_45%]"
          />
          <figcaption className="mt-3 text-center font-serif text-[17px] leading-[1.35] italic">{t.caption}</figcaption>
        </figure>
      </div>
    </header>
  );
}
