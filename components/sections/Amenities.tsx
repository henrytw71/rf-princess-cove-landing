"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { Flaticon } from "@/components/ui/Flaticon";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function Amenities() {
  const { locale } = useLanguage();

  return (
    <section className="relative section-pad overflow-hidden">
      <Image
        src={images.facilities}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
        aria-hidden
      />
      <div className="absolute inset-0 bg-ink/75" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl text-white md:text-4xl">
          {t(siteCopy.amenities.heading, locale)}
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 md:gap-8">
          {siteCopy.amenities.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center rounded-sm border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
            >
              <Flaticon name={item.icon} className="!text-white" size="md" />
              <p className="mt-3 text-sm font-medium text-white/90">
                {t(item.label, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
