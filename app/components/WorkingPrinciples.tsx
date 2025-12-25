"use client";

import { principles } from "../data/principles";
import { useLanguage } from "./LanguageProvider";

export default function WorkingPrinciples() {
  const { language } = useLanguage();
  const items = principles[language];

  return (
    <section aria-labelledby="principles-heading" className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--muted)]">
          {language === "en" ? "Approach" : "แนวทางการทำงาน"}
        </p>
        <h2
          id="principles-heading"
          className="mt-3 text-2xl font-semibold text-[var(--text)] sm:text-3xl"
        >
          {language === "en" ? "Working Principles" : "หลักการทำงาน"}
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="card px-6 py-5">
            <h3 className="text-base font-semibold text-[var(--text)]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
