import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { BrandCase } from "@/components/case/brand/BrandCase";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Cyberr brand — Pitch deck, presentations, business cards", fr: "Marque Cyberr — Pitch deck, présentations, cartes de visite" };

export const metadata: Metadata = pageMeta(TITLES.en, "Brand collateral for Cyberr: investor pitch deck, sales decks, brochure and business cards.", "/work/cyberr-brand");

// Кейс №8: брендинг Cyberr. Язык — тот же, что выбран на главной (EN / FR).
export default function CyberrBrand() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <BrandCase />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
