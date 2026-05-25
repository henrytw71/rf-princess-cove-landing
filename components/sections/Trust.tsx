"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function Trust() {
  const { locale } = useLanguage();

  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="relative mb-10 aspect-[21/9] overflow-hidden rounded-sm">
          <Image
            src={images.developer}
            alt="R&F Group"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-ink/40" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="text-center">
            <p className="text-xs uppercase tracking-caps text-slate">
              {t(siteCopy.trust.developerLabel, locale)}
            </p>
            <p className="mt-2 font-serif text-2xl text-ink">R&F Group</p>
          </Card>
          <Card className="text-center">
            <p className="text-xs uppercase tracking-caps text-slate">
              {t(siteCopy.trust.soldLabel, locale)}
            </p>
            <p className="mt-2 font-serif text-2xl text-accent">
              {siteCopy.trust.soldValue}
            </p>
          </Card>
          <Card className="flex items-center md:col-span-1">
            <p className="text-sm leading-relaxed text-slate">
              {t(siteCopy.trust.quote, locale)}
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
