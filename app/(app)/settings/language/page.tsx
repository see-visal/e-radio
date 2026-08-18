"use client";

import { locales } from "@/config/app";
import { stagger } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Switch } from "@/components/ui/Controls";

export default function LanguagePage() {
  const { t, locale, setLocale } = useApp();

  return (
    <div>
      <PageHeader title={t("language")} />

      <Container className="pt-4 lg:pt-8">
        <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-line lg:max-w-2xl">
          {locales.map((entry, index) => (
            <div
              key={entry.id}
              style={{ animationDelay: stagger(index, 60) }}
              className="flex animate-fade-up items-center gap-3 border-b border-line/70 px-4 py-4 last:border-b-0"
            >
              <span className="min-w-0 flex-1 text-[15px] font-medium text-ink">
                {entry.native}
              </span>
              <Switch
                checked={locale === entry.id}
                onChange={() => setLocale(entry.id)}
                label={entry.label}
              />
            </div>
          ))}
        </div>

        <p className="mt-4 text-[12.5px] leading-5 text-ink-faint lg:max-w-2xl">
          Navigation, screen titles and actions are translated. Programme titles
          and categories stay in the language they were published in.
        </p>
      </Container>
    </div>
  );
}
