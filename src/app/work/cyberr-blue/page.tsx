import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { BlueCase } from "@/components/case/blue/BlueCase";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Cyberr — Blue redesign: website, presentation, LinkedIn", fr: "Cyberr — Refonte bleue : site, présentation, LinkedIn" };

export const metadata: Metadata = pageMeta(TITLES.en, "The calm blue Cyberr redesign: landing page, partnership page, mobile, presentation and LinkedIn banners.", "/work/cyberr-blue");

// Кейс №9: синий редизайн Cyberr. Язык — тот же, что выбран на главной (EN / FR).
export default function CyberrBlue() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <BlueCase />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
