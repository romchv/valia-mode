import type { Dictionary } from "@/i18n/types";

export function AboutDay({ t }: { t: Dictionary["about"] }) {
  return (
    <section className="bg-sage px-6 py-24">
      <div className="mx-auto max-w-[760px] text-center">
        <p className="eyebrow">{t.kicker}</p>
        <h2 className="heading-md mt-2.5 mb-7">{t.title}</h2>
        {t.paragraphs.map((p) => (
          <p key={p} className="mt-0 mb-[18px]">
            {p}
          </p>
        ))}
        <p className="m-0 font-serif text-[24px] leading-[1.4] italic">{t.closing}</p>
      </div>
    </section>
  );
}
