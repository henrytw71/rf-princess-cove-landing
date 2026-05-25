"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";
import { CTAButton, WhatsAppIcon } from "@/components/ui/CTAButton";

export function Hero() {
  const { locale } = useLanguage();

  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden">
      <Image
        src={images.hero}
        alt="R&F Princess Cove waterfront"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/20" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
        <span className="mb-4 inline-block rounded-sm bg-accent/90 px-3 py-1 text-xs font-semibold uppercase tracking-caps text-white">
          {t(siteCopy.hero.phase, locale)}
        </span>
        <p className="eyebrow mb-3 text-white/80">
          {t(siteCopy.hero.eyebrow, locale)}
        </p>
        <h1 className="font-serif text-4xl font-medium leading-tight text-white md:text-6xl lg:text-7xl">
          {t(siteCopy.hero.title, locale)}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
          {t(siteCopy.hero.subtitle, locale)}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <CTAButton intent="general">
            <WhatsAppIcon />
            {t(siteCopy.hero.ctaPrimary, locale)}
          </CTAButton>
          <CTAButton variant="outline-light" href="#units">
            {t(siteCopy.hero.ctaSecondary, locale)}
          </CTAButton>
        </div>

        <p className="mt-8 text-xs text-white/60 md:text-sm">
          {t(siteCopy.hero.trust, locale)}
        </p>
      </div>
    </section>
  );
}
