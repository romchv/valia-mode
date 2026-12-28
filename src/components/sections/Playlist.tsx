import Image from "next/image";
import type { Dictionary } from "@/i18n/types";
import playlist from "@/assets/playlist.jpg";
import { PLAYLIST_URL, VENUE } from "@/lib/content";
import { MusicIcon } from "../Icons";

const fillWhite = { fill: "#FFFFFF", "aria-hidden": true, viewBox: "0 0 24 24" } as const;

export function Playlist({ t }: { t: Dictionary["music"] }) {
  return (
    <section className="bg-sage px-6 py-24">
      <div className="mx-auto max-w-[720px] text-center">
        <MusicIcon className="inline-block text-olive" />
        <h2 className="heading-md mt-3.5 mb-[18px]">{t.title}</h2>
        <p className="mb-10">{t.text}</p>

        {/* Player-style card that opens the Spotify playlist */}
        <a
          href={PLAYLIST_URL}
          target="_blank"
          rel="noopener"
          aria-label={t.cardLabel}
          className="mx-auto mb-10 block w-[min(360px,100%)] rounded-md bg-[#1B1B19] px-5 pt-5 pb-[18px] text-left leading-[1.3] font-normal text-white no-underline shadow-[0_22px_44px_rgba(43,42,34,0.32)] transition-transform hover:-translate-y-0.5"
        >
          <p className="mb-3.5 text-center text-[15px] tracking-[0.04em]">{t.cardTitle}</p>
          <div className="relative">
            <Image
              src={playlist}
              alt={t.photoAlt}
              sizes="320px"
              placeholder="blur"
              className="block aspect-square w-full bg-[#333] object-cover object-[center_40%]"
            />
            <div className="absolute inset-x-0 top-0 bg-linear-to-b from-black/40 to-transparent px-2.5 pt-3.5 pb-10 text-center [text-shadow:0_1px_8px_rgba(0,0,0,0.3)]">
              <p className="m-0 text-[clamp(21px,6.6vw,31px)] leading-[1.05] font-medium tracking-[0.1em] whitespace-nowrap">
                {t.saveTheDate}
              </p>
              <p className="mt-1.5 text-[clamp(13px,4vw,17px)] font-medium tracking-[0.14em] whitespace-nowrap">
                {t.saveTheDateDate}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="m-0 text-[17px] font-medium">{t.playlistName}</p>
              <p className="mt-[3px] text-[14px] text-[#CFCFC8]">Valia &amp; Modestas</p>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" aria-hidden className="mt-[3px] flex-none">
              <path d="M5 6h14M5 12h14M5 18h14" />
            </svg>
          </div>

          <div className="relative mt-[22px] mb-2 h-[3px] rounded-sm bg-[#4A4A45]">
            <div className="absolute inset-y-0 left-0 w-[72%] rounded-sm bg-white" />
            <div className="absolute top-1/2 left-[72%] -mt-[5.5px] -ml-[5.5px] size-[11px] rounded-full bg-white" />
          </div>
          <div className="flex justify-between text-[12px] text-[#E6E6E0]">
            <span>19.09</span>
            <span>2027</span>
          </div>

          <div className="mx-3.5 mt-3 flex items-center justify-between">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M16 3h5v5" />
              <path d="M4 20 21 3" />
              <path d="M21 16v5h-5" />
              <path d="m15 15 6 6" />
              <path d="M4 4l5 5" />
            </svg>
            <svg width="18" height="18" {...fillWhite}>
              <path d="M6 4h2.4v16H6zM20 4v16L9.5 12z" />
            </svg>
            <span className="flex size-[50px] items-center justify-center rounded-full bg-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B19" aria-hidden className="ml-[3px]">
                <path d="M6 4l15 8-15 8z" />
              </svg>
            </span>
            <svg width="18" height="18" {...fillWhite}>
              <path d="M15.6 4H18v16h-2.4zM4 4l10.5 8L4 20z" />
            </svg>
            <svg width="20" height="20" {...fillWhite}>
              <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.5h2c.7-1.3 2.2-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
            </svg>
          </div>

          <div className="mt-[18px] flex items-center justify-between gap-2.5 text-[12px] text-[#E6E6E0]">
            <span className="flex min-w-0 items-center gap-1.5">
              <svg width="14" height="14" {...fillWhite} className="flex-none">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              {VENUE.shortName}
            </span>
            <span className="flex flex-none items-center gap-1.5">
              {t.addSong}
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="11" fill="#FFFFFF" />
                <circle cx="7" cy="12" r="1.5" fill="#1B1B19" />
                <circle cx="12" cy="12" r="1.5" fill="#1B1B19" />
                <circle cx="17" cy="12" r="1.5" fill="#1B1B19" />
              </svg>
            </span>
          </div>
        </a>

        <a href={PLAYLIST_URL} target="_blank" rel="noopener" className="btn-pill px-[34px] py-4 tracking-[0.22em]">
          {t.cta}
        </a>
      </div>
    </section>
  );
}
