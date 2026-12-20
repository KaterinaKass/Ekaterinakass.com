import { pageMeta } from "@/lib/meta";
import { UI } from "@/services";
import { ServicesIndex } from "@/components/services/ServicePages";

const ui = UI.en;
export const metadata = pageMeta(ui.index.title, ui.index.description, ui.servicesPath, { locale: "en", alternates: { en: UI.en.servicesPath, fr: UI.fr.servicesPath } });

export default function Page() {
  return <ServicesIndex locale="en" />;
}
