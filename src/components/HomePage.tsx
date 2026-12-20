import { SmoothScroll } from "@/components/SmoothScroll";
import { Hero } from "@/components/Hero";
import { Portrait } from "@/components/Portrait";
import { Statement } from "@/components/Statement";
// Projects временно скрыт (не удалён): вернуть — раскомментировать импорт и строку в разметке
import { Services } from "@/components/Services";
import { ShippedWork } from "@/components/ShippedWork";
import { ProcessSection } from "@/components/ProcessSection";
// import { Projects } from "@/components/Projects";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { FrameLines, MenuPill } from "@/components/Chrome";
import { JsonLd } from "@/components/JsonLd";
import { homeGraph } from "@/lib/schema";
import { LocaleProvider, RemountOnLocale } from "@/i18n/LocaleProvider";

/** Главная. «/» — английская, язык переключается на месте; «/fr» — та же страница сразу на французском, для поиска. */
export function HomePage({ fr = false }: { fr?: boolean }) {
  return (
    // язык переключается на месте (EN / FR у кнопки меню); блоки с выезжающими по скроллу буквами
    // пересоздаются при смене языка, чтобы появление шло уже с новым текстом
    <LocaleProvider fixed={fr ? { locale: "fr", alternate: "/" } : undefined}>
      <main>
        <JsonLd data={homeGraph(fr ? "fr" : "en")} />
        <SmoothScroll />
        <Hero />
        <Portrait />
        <Statement />
        <ShippedWork />
        <RemountOnLocale>
          <ProcessSection />
        </RemountOnLocale>
        <RemountOnLocale>
          <Services />
        </RemountOnLocale>
        {/* <Projects /> */}
        <RemountOnLocale>
          <Testimonials />
          <Footer />
        </RemountOnLocale>
        <FrameLines />
        <MenuPill />
      </main>
    </LocaleProvider>
  );
}
