"use client";

import { useEffect, useState } from "react";
import { certifications, type Certification } from "../data/certifications";
import { IconShield } from "./Icons";
import { useLanguage } from "./LanguageProvider";

export default function Certifications() {
  const { language } = useLanguage();
  const items = certifications[language];
  const [active, setActive] = useState<Certification | null>(null);

  useEffect(() => {
    if (!active) {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  return (
    <>
      <section aria-labelledby="certifications-heading" className="space-y-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[var(--muted)]">
            {language === "en" ? "Credentials" : "คุณวุฒิ"}
          </p>
          <h2
            id="certifications-heading"
            className="mt-3 text-2xl font-semibold text-[var(--text)] sm:text-3xl"
          >
            {language === "en" ? "Certifications" : "ใบรับรอง"}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className="card group flex h-full flex-col items-start gap-3 px-6 py-5 text-left transition hover:-translate-y-1 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent-strong)]">
                <IconShield className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {item.issuer} - {item.year}
                </p>
              </div>
              <p className="text-sm leading-6 text-[var(--muted)]">
                {item.summary}
              </p>
            </button>
          ))}
        </div>
      </section>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActive(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certification-title"
            className="shadow-strong w-full max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3
                  id="certification-title"
                  className="text-lg font-semibold text-[var(--text)]"
                >
                  {active.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                  {active.issuer} - {active.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-full border border-[var(--border)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
              >
                {language === "en" ? "Close" : "ปิด"}
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
              {active.fileType === "pdf" ? (
                <iframe
                  title={active.title}
                  src={active.file}
                  className="h-[60vh] w-full"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={active.file}
                  alt={active.title}
                  className="h-auto w-full"
                />
              )}
            </div>
            <div className="mt-4 flex justify-end">
              <a
                href={active.file}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]"
              >
                {language === "en" ? "Open full view" : "เปิดดูเต็ม"}
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
