import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { SiteCase } from "@/components/case/site/SiteCase";
import { belval } from "@/components/case/site/sites";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Belval Digital — Digital agency website", fr: "Belval Digital — Site d’agence digitale" };

export const metadata: Metadata = pageMeta(TITLES.en, "The website of Belval Digital, a digital studio in Luxembourg: packages, services, online ordering and studio.", "/work/belval-digital");

// Кейс живого сайта: кнопка на сайт в шапке и в конце. Тексты — sites.ts.
export default function BelvalCase() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <SiteCase data={belval} />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
