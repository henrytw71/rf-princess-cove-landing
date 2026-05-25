"use client";

import { useState } from "react";
import Image from "next/image";
import { unitTypes, formatPriceMYR } from "@/data/units";
import type { UnitTypeId } from "@/data/units";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteCopy, t } from "@/lib/i18n/translations";
import { CTAButton, WhatsAppIcon } from "@/components/ui/CTAButton";
import { Card } from "@/components/ui/Card";

export function UnitTabs() {
  const { locale } = useLanguage();
  const [activeId, setActiveId] = useState<UnitTypeId>("1br");
  const active = unitTypes.find((u) => u.id === activeId)!;

  return (
    <section id="units" className="scroll-mt-24 section-pad bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="eyebrow">{t(siteCopy.units.heading, locale)}</p>
          <h2 className="mt-2 font-serif text-3xl text-ink md:text-4xl">
            {t(siteCopy.units.heading, locale)}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate">
            {t(siteCopy.units.sub, locale)}
          </p>
        </div>

        <div
          role="tablist"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
        >
          {unitTypes.map((unit) => (
            <button
              key={unit.id}
              role="tab"
              aria-selected={activeId === unit.id}
              onClick={() => setActiveId(unit.id)}
              className={`shrink-0 rounded-sm px-5 py-2.5 text-sm font-semibold transition-all ${
                activeId === unit.id
                  ? "bg-ink text-white"
                  : "bg-cream text-slate hover:bg-ink/5"
              }`}
            >
              {t(unit.tabLabel, locale)}
            </button>
          ))}
        </div>

        <Card className="mt-6 overflow-hidden p-0" key={activeId}>
          <div role="tabpanel" className="animate-fade-in">
            <div className="relative aspect-[16/10] bg-cream">
              <Image
                src={active.image}
                alt={t(active.displayName, locale)}
                fill
                className="object-contain p-4 md:p-8"
                sizes="(max-width: 768px) 100vw, 900px"
              />
            </div>
            <div className="space-y-5 border-t border-ink/5 p-6 md:p-10">
              <h3 className="font-serif text-2xl text-ink">
                {t(active.displayName, locale)}
              </h3>
              <div className="flex flex-wrap gap-10 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-caps text-slate">
                    {t(siteCopy.units.sqft, locale)}
                  </p>
                  <p className="mt-1 font-semibold text-ink">{active.sqftRange}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-caps text-slate">
                    {t(siteCopy.units.price, locale)}
                  </p>
                  <p className="mt-1 font-semibold text-accent">
                    {formatPriceMYR(active.priceFrom, true)}
                    {active.priceTo
                      ? ` – ${formatPriceMYR(active.priceTo, true)}`
                      : ""}
                  </p>
                </div>
              </div>
              <CTAButton
                intent="unit"
                detail={t(active.displayName, locale)}
                className="md:w-auto"
              >
                <WhatsAppIcon />
                {t(siteCopy.units.cta, locale)}
              </CTAButton>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
