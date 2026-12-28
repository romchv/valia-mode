"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/types";

export function Faq({ t }: { t: Dictionary["faq"] }) {
  // One answer open at a time; the first starts open, as in the design
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="border-t border-line bg-ivory px-6 py-24">
      <div className="mx-auto max-w-[820px]">
        <p className="eyebrow text-center">{t.kicker}</p>
        <h2 className="heading-lg mt-2.5 mb-10 text-center">{t.title}</h2>

        <div className="border-t border-line">
          {t.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <h3 className="m-0">
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent px-1 py-5 text-left font-serif text-[23px] font-medium text-ink"
                  >
                    {f.q}
                    <span aria-hidden className="flex-none font-sans text-[24px] font-light text-olive">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen}>
                  <p className="m-0 px-1 pb-[22px]">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
