"use client";

import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";
import { WhatsAppIcon } from "@/components/ui/CTAButton";

export function StickyWhatsApp() {
  const { locale } = useLanguage();
  const url = buildWhatsAppUrl("general");

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white shadow-lift transition-transform hover:scale-105 active:scale-95 md:hidden"
      aria-label={t(siteCopy.sticky, locale)}
    >
      <WhatsAppIcon />
      {t(siteCopy.sticky, locale)}
    </a>
  );
}
