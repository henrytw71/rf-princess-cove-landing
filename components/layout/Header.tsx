"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";
import { CTAButton } from "@/components/ui/CTAButton";

export function Header() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-[4.5rem] md:px-10">
        <a href="#" className="flex items-center gap-3">
          <Image
            src={images.logo}
            alt="R&F Princess Cove"
            width={120}
            height={40}
            className="h-8 w-auto brightness-0 invert md:h-9"
          />
        </a>

        <nav className="hidden items-center gap-8 text-sm text-white/80 md:flex">
          <a href="#units" className="transition hover:text-white">
            {t(siteCopy.nav.units, locale)}
          </a>
          <a href="#location" className="transition hover:text-white">
            {t(siteCopy.nav.location, locale)}
          </a>
          <a href="#contact" className="transition hover:text-white">
            {t(siteCopy.nav.contact, locale)}
          </a>
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
            aria-label="Toggle language"
          >
            {locale === "zh" ? "EN" : "中文"}
          </button>
          <CTAButton
            intent="general"
            className="hidden !px-4 !py-2 text-xs md:inline-flex"
          >
            {t(siteCopy.nav.contact, locale)}
          </CTAButton>
        </div>
      </div>
    </header>
  );
}
