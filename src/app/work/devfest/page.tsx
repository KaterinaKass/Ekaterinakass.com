import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { SiteCase } from "@/components/case/site/SiteCase";
import { devfest } from "@/components/case/site/sites";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "DevFest Luxembourg — Event website", fr: "DevFest Luxembourg — Event website" };

export const metadata: Metadata = pageMeta(TITLES.en, "The website of DevFest Luxembourg 2027: schedule, speakers, tickets and partners.", "/work/devfest");

// Кейс живого сайта: кнопка на сайт в шапке и в конце. Тексты — sites.ts.
export default function DevfestCase() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <SiteCase data={devfest} />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
