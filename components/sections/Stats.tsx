"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function Stats() {
  const { locale } = useLanguage();

  return (
    <section className="border-y border-ink/5 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-ink/5 md:grid-cols-4">
        {siteCopy.stats.map((stat) => (
          <div key={stat.value} className="px-5 py-10 text-center md:py-12">
            <p className="font-serif text-3xl text-ink md:text-4xl">{stat.value}</p>
            <p className="mt-2 text-xs uppercase tracking-caps text-slate md:text-sm">
              {t(stat.label, locale)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
