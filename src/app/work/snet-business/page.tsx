import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Footer } from "@/components/Footer";
import { MenuPill } from "@/components/Chrome";
import { SnetCase } from "@/components/case/snet/SnetCase";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

const TITLES = { en: "S-Net Business: design concept", fr: "S-Net Business : concept de design" };

export const metadata: Metadata = pageMeta(TITLES.en, "A personal concept for S-Net Business by Spuerkeess: signing company payments on one screen, with 3D visuals and icons.", "/work/snet-business");

// Концепт S-Net Business: тёмная сетка плиток. Текст кейса только на английском. 3D и экраны собираются в design/snet-business.
export default function SnetBusiness() {
  return (
    <LocaleProvider titles={TITLES}>
      <main>
        <SmoothScroll />
        <SnetCase />
        <RemountOnLocale>
          <Footer />
        </RemountOnLocale>
        <MenuPill linkBase="/" />
      </main>
    </LocaleProvider>
  );
}
