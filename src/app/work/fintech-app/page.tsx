import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { FintechCase } from "@/components/case/fintech/FintechCase";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Fintech App Design — Case Study", fr: "Fintech App Design — Étude de cas" };

export const metadata: Metadata = pageMeta(TITLES.en, "Extra Pay: a mobile finance app for multi-currency balances, cards and transfers.", "/work/fintech-app");

// Кейс «Fintech App Design». Язык — тот же, что выбран на главной (EN / FR).
export default function FintechApp() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <FintechCase />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
