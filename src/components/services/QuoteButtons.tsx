"use client";

import { useCallback, useState } from "react";
import { useContent } from "@/i18n/LocaleProvider";
import { ContactForm } from "@/components/ContactForm";

const BTN =
  "inline-flex w-full cursor-pointer items-center justify-center rounded-full border px-6 py-[17px] text-[16px] leading-none font-medium transition-colors duration-300 ease-out sm:w-auto";

/** «Запросить цену» открывает форму заявки, вторая кнопка ведёт в WhatsApp. */
export function QuoteButtons({ cta, whatsapp }: { cta: string; whatsapp: string }) {
  const { footer } = useContent();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={`${BTN} border-ink bg-ink text-cream hover:border-accent hover:bg-accent`}>
        {cta}
      </button>
      <a href={footer.whatsapp.href} target="_blank" rel="noopener noreferrer" className={`${BTN} border-ink text-ink hover:bg-ink hover:text-cream`}>
        {whatsapp}
      </a>
      <ContactForm open={open} onClose={close} />
    </div>
  );
}
