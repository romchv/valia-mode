import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SiteNav } from "@/components/SiteNav";
import { LanguagePopup } from "@/components/LanguagePopup";
import { Hero } from "@/components/sections/Hero";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { WeddingDay } from "@/components/sections/WeddingDay";
import { AboutDay } from "@/components/sections/AboutDay";
import { Location } from "@/components/sections/Location";
import { Travel } from "@/components/sections/Travel";
import { DressCode } from "@/components/sections/DressCode";
import { Rsvp } from "@/components/sections/Rsvp";
import { Playlist } from "@/components/sections/Playlist";
import { Gifts } from "@/components/sections/Gifts";
import { Faq } from "@/components/sections/Faq";
import { Closing } from "@/components/sections/Closing";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="overflow-x-clip">
      <SiteNav locale={lang} nav={dict.nav} menu={dict.mobileMenu} />
      <main>
        <Hero t={dict.hero} />
        <CountdownSection t={dict.countdown} />
        <WeddingDay t={dict.day} />
        <AboutDay t={dict.about} />
        <Location t={dict.location} />
        <Travel t={dict.travel} />
        <DressCode t={dict.dress} />
        <Rsvp t={dict.rsvp} locale={lang} />
        <Playlist t={dict.music} />
        <Gifts t={dict.gifts} />
        <Faq t={dict.faq} />
      </main>
      <Closing t={dict.footer} />
      <LanguagePopup current={lang} />
    </div>
  );
}
