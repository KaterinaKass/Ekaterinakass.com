import { pageMeta } from "@/lib/meta";
import { PRICING } from "@/pricing";
import { UI } from "@/services";
import { PricingPage } from "@/components/services/ServicePages";

const p = PRICING.en;
export const metadata = pageMeta(p.title, p.description, UI.en.pricingPath, { locale: "en", alternates: { en: UI.en.pricingPath, fr: UI.fr.pricingPath } });

export default function Page() {
  return <PricingPage locale="en" />;
}
