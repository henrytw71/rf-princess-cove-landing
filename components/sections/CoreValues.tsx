"use client";

import { Flaticon } from "@/components/ui/Flaticon";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function CoreValues() {
  const { locale } = useLanguage();

  return (
    <section className="section-pad">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-12">
          {siteCopy.values.map((item) => (
            <div key={item.id} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-soft">
                <Flaticon name={item.icon} size="md" />
              </div>
              <p className="text-sm font-medium leading-snug text-ink md:text-base">
                {t(item.label, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
