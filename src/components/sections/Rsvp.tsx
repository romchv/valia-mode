"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { rich } from "@/lib/rich";
import { submitRsvp, type RsvpState } from "@/app/[lang]/actions";
import garden from "@/assets/garden.jpg";

const initial: RsvpState = { status: "idle" };

export function Rsvp({ t, locale }: { t: Dictionary["rsvp"]; locale: Locale }) {
  const [state, action, pending] = useActionState(submitRsvp, initial);
  const [attend, setAttend] = useState<"yes" | "no">("yes");
  const err = state.status === "error" ? state : null;

  return (
    <section id="rsvp" className="relative isolate px-6 py-24">
      <Image src={garden} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/45" />

      <div className="relative mx-auto max-w-[640px] overflow-hidden bg-cream px-[clamp(22px,5vw,56px)] py-14 shadow-[0_30px_60px_rgba(0,0,0,0.25)]">
        <p className="kicker text-center text-[22px]">{t.kicker}</p>
        <h2 className="mt-1 mb-1.5 text-center font-display text-[clamp(40px,6vw,56px)] leading-[1.1] font-normal">
          {t.title}
        </h2>
        <p className="mb-6 text-center text-[13px] font-normal tracking-[0.3em] uppercase">{t.date}</p>
        <p className="mb-[30px] text-center">{rich(t.intro)}</p>

        {state.status === "success" ? (
          <div role="status" className="border border-gold px-5 py-9 text-center">
            <p className="m-0 font-display text-[40px] leading-[1.1]">{t.thanksTitle}</p>
            <p className="mt-2.5 font-serif text-[22px] italic">
              {state.attending ? t.thanksAccept : t.thanksDecline}
            </p>
          </div>
        ) : (
          <form action={action} className="flex flex-col gap-5" noValidate>
            <input type="hidden" name="locale" value={locale} />
            {/* Spam trap: hidden from people, filled in by bots */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <label className="field-label">
              {t.nameLabel}
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                defaultValue={err?.values.name}
                aria-invalid={err?.fields.name || undefined}
                aria-describedby={err?.fields.name ? "rsvp-name-error" : undefined}
                className="field-input"
              />
              {err?.fields.name && (
                <span id="rsvp-name-error" className="text-[14px] tracking-normal text-[#8a3b1e] normal-case">
                  {t.errors.name}
                </span>
              )}
            </label>

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-2 text-[13px] font-normal tracking-[0.16em] uppercase">{t.attendingLegend}</legend>
              <div className="flex flex-wrap gap-3">
                {(["yes", "no"] as const).map((v) => (
                  <label
                    key={v}
                    className={`flex flex-[1_1_200px] cursor-pointer items-center gap-2.5 rounded border px-4 py-3.5 transition-colors ${
                      attend === v ? "border-olive bg-selected" : "border-line-strong bg-paper"
                    }`}
                  >
                    <input
                      type="radio"
                      name="attend"
                      value={v}
                      checked={attend === v}
                      onChange={() => setAttend(v)}
                      className="size-[18px] accent-olive"
                    />
                    {v === "yes" ? t.accept : t.decline}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="field-label">
              {t.guestsLabel}
              <textarea name="guests" rows={3} defaultValue={err?.values.guests} className="field-input resize-y" />
            </label>

            {/* Not needed when declining. Hidden rather than removed, so the text comes back if they switch to yes */}
            <label className="field-label" hidden={attend === "no"}>
              {t.dietLabel}
              <textarea name="diet" rows={2} defaultValue={err?.values.diet} className="field-input resize-y" />
            </label>

            {err?.failed && (
              <p role="alert" className="m-0 rounded border border-[#d9b8a6] bg-[#fbeee6] px-4 py-3 text-[15px] text-[#8a3b1e]">
                {t.errors.generic}
              </p>
            )}

            <button type="submit" disabled={pending} className="btn-pill mt-1.5 p-4 text-[14px] disabled:opacity-70">
              {pending ? t.sending : t.submit}
            </button>
            <p className="m-0 text-center text-[14px] text-moss">{t.deadline}</p>
          </form>
        )}
      </div>
    </section>
  );
}
