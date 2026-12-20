import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { SiteCase } from "@/components/case/site/SiteCase";
import { centrobill } from "@/components/case/site/sites";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Centrobill website", fr: "Site de Centrobill" };

export const metadata: Metadata = pageMeta(TITLES.en, "The website of Centrobill, payment infrastructure for complex commerce.", "/work/centrobill");

// Кейс живого сайта: кнопка на сайт в шапке и в конце. Тексты — sites.ts.
export default function CentrobillSite() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <SiteCase data={centrobill} />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
