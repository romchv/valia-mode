import type { Dictionary } from "@/i18n/types";
import { BANK_ACCOUNTS } from "@/lib/content";
import { GiftIcon } from "../Icons";

export function Gifts({ t }: { t: Dictionary["gifts"] }) {
  const accounts = [
    { label: t.greece, ...BANK_ACCOUNTS.greece },
    { label: t.international, ...BANK_ACCOUNTS.international },
  ];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-[860px] text-center">
        <GiftIcon className="inline-block text-olive" />
        <p className="eyebrow mt-3.5">{t.kicker}</p>
        <h2 className="heading-md mt-2.5 mb-[18px]">{t.title}</h2>
        <p className="mx-auto mb-10 max-w-[660px]">{t.text}</p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 text-left">
          {accounts.map((a) => (
            <div key={a.iban} className="rounded-md border border-line bg-ivory p-7">
              <p className="mb-2.5 text-[12px] font-normal tracking-[0.24em] text-moss uppercase">{a.label}</p>
              <p className="m-0 font-normal">{a.holder}</p>
              <p className="mt-1.5 font-mono text-[15px] break-words select-all">{a.iban}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
