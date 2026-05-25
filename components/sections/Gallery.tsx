"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function Gallery() {
  const { locale } = useLanguage();

  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="eyebrow">{t(siteCopy.gallery.eyebrow, locale)}</p>
          <h2 className="mt-2 font-serif text-3xl text-ink md:text-4xl">
            {t(siteCopy.gallery.heading, locale)}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate">
            {t(siteCopy.gallery.sub, locale)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {images.gallery.map((src, i) => (
            <div
              key={src}
              className={`relative overflow-hidden rounded-sm bg-ink/5 ${
                i === 0 ? "col-span-2 row-span-2 aspect-[16/10]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={src}
                alt={`R&F Princess Cove ${i + 1}`}
                fill
                className="object-cover transition duration-500 hover:scale-105"
                sizes={i === 0 ? "66vw" : "33vw"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
