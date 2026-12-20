import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { SiteCase } from "@/components/case/site/SiteCase";
import { cyberr } from "@/components/case/site/sites";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Cyberr platform — Lovable + Claude", fr: "Plateforme Cyberr — Lovable + Claude" };

export const metadata: Metadata = pageMeta(TITLES.en, "The Cyberr marketing website and launch video, made with Lovable and Claude.", "/work/cyberr-site");

// Кейс живого сайта: кнопка на сайт в шапке и в конце. Тексты — sites.ts.
export default function CyberrSite() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <SiteCase data={cyberr} />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
