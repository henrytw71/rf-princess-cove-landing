"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function Location() {
  const { locale } = useLanguage();

  return (
    <section id="location" className="scroll-mt-24 section-pad">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
          {t(siteCopy.location.heading, locale)}
        </h2>

        <div className="mt-10 overflow-hidden rounded-sm shadow-soft">
          <div className="relative aspect-[16/9]">
            <Image
              src={images.location}
              alt={t(siteCopy.location.mapCaption, locale)}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 960px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <p className="absolute bottom-5 left-5 text-sm font-medium text-white md:text-base">
              {t(siteCopy.location.mapCaption, locale)}
            </p>
          </div>
        </div>

        <Card className="mt-6 divide-y divide-ink/5 p-0">
          {siteCopy.location.commute.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between px-6 py-4 md:px-8 md:py-5"
            >
              <span className="font-medium text-ink">
                {t(item.destination, locale)}
              </span>
              <span className="text-sm font-semibold text-accent">
                {t(item.duration, locale)}
              </span>
            </div>
          ))}
        </Card>
      </div>
    </section>
  );
}
