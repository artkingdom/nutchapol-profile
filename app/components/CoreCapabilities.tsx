"use client";

import { capabilities } from "../data/capabilities";
import { IconCode, IconLayers, IconSpark } from "./Icons";
import { useLanguage } from "./LanguageProvider";

const iconMap = {
  fullstack: IconCode,
  delivery: IconLayers,
  automation: IconSpark,
};

export default function CoreCapabilities() {
  const { language } = useLanguage();
  const items = capabilities[language];

  return (
    <section aria-labelledby="capabilities-heading" className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--muted)]">
          {language === "en" ? "Expertise" : "ความเชี่ยวชาญ"}
        </p>
        <h2
          id="capabilities-heading"
          className="mt-3 text-2xl font-semibold text-[var(--text)] sm:text-3xl"
        >
          {language === "en" ? "Core Capabilities" : "ความสามารถหลัก"}
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <div
              key={item.id}
              className="card animate-fade-up group flex h-full flex-col gap-4 px-6 py-6 text-left transition hover:-translate-y-1 hover:border-[var(--accent)]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex items-center gap-3 text-[var(--accent-strong)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)]">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-6 text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
