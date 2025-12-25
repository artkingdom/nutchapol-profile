"use client";

import { experience } from "../data/experience";
import { useLanguage } from "./LanguageProvider";

export default function Experience() {
  const { language } = useLanguage();
  const items = experience[language];

  return (
    <section aria-labelledby="experience-heading" className="space-y-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--muted)]">
          {language === "en" ? "Portfolio" : "ผลงาน"}
        </p>
        <h2
          id="experience-heading"
          className="mt-3 text-2xl font-semibold text-[var(--text)] sm:text-3xl"
        >
          {language === "en" ? "Selected Experience" : "ประสบการณ์ที่คัดสรร"}
        </h2>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <article
            key={item.id}
            className="card animate-fade-up px-6 py-6 sm:px-8"
            style={{ animationDelay: `${index * 140}ms` }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {item.role} - {item.period}
                </p>
              </div>
              {item.featured ? (
                <span className="rounded-full border border-[var(--accent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  {language === "en" ? "Featured" : "ไฮไลต์"}
                </span>
              ) : null}
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
              {item.context}
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
                  {language === "en" ? "Responsibilities" : "ความรับผิดชอบ"}
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-[var(--text)]">
                  {item.responsibilities.map((point, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-strong)]" />
                      <span className="text-[var(--muted)]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
                  {language === "en" ? "Outcomes" : "ผลลัพธ์"}
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-[var(--text)]">
                  {item.outcomes.map((point, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      <span className="text-[var(--muted)]">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
