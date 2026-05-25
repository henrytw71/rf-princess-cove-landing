"use client";

import { Card } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";

export function WhyChoose() {
  const { locale } = useLanguage();

  return (
    <section className="section-pad bg-white">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
          {t(siteCopy.why.heading, locale)}
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {siteCopy.why.items.map((point, index) => (
            <Card key={point.id} className="border-t-2 border-accent">
              <span className="text-sm font-semibold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl text-ink">
                {t(point.title, locale)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {t(point.description, locale)}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
