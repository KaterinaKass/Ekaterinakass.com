import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { RevolutCase } from "@/components/case/revolut/RevolutCase";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "Revolut custom card — Concept case study", fr: "Carte personnalisée Revolut — Étude de cas concept" };

export const metadata: Metadata = pageMeta(
  TITLES.en,
  "A self-initiated redesign of ordering a Revolut card with your own design: editor, AI options, live print checks and a 3D preview of both sides.",
  "/work/revolut-custom-card",
);

// Концепт-кейс «Revolut: custom card». Язык — тот же, что выбран на главной (EN / FR).
export default function RevolutCustomCard() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <RevolutCase />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
