"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";
import { CTAButton, WhatsAppIcon } from "@/components/ui/CTAButton";

export function FinalCTA() {
  const { locale } = useLanguage();

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 section-pad overflow-hidden"
    >
      <Image
        src={images.contact}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 bg-ink/80" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-3xl text-white md:text-5xl">
          {t(siteCopy.finalCta.heading, locale)}
        </h2>
        <p className="mt-4 text-sm text-white/70">
          {t(siteCopy.finalCta.sub, locale)}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <CTAButton intent="general">
            <WhatsAppIcon />
            {t(siteCopy.finalCta.primary, locale)}
          </CTAButton>
          <CTAButton variant="outline-light" intent="price-list">
            {t(siteCopy.finalCta.secondary, locale)}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
