"use client";

import { IconGlobe } from "./Icons";
import { useLanguage } from "./LanguageProvider";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
      <IconGlobe className="h-4 w-4 text-[var(--accent-strong)]" />
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setLanguage("en")}
          aria-pressed={language === "en"}
          aria-label="Switch to English"
          className={`rounded-full px-2 py-0.5 text-[10px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] ${
            language === "en"
              ? "bg-[var(--accent)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:text-[var(--text)]"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLanguage("th")}
          aria-pressed={language === "th"}
          aria-label="Switch to Thai"
          className={`rounded-full px-2 py-0.5 text-[10px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] ${
            language === "th"
              ? "bg-[var(--accent)] text-[var(--bg)]"
              : "text-[var(--muted)] hover:text-[var(--text)]"
          }`}
        >
          TH
        </button>
      </div>
    </div>
  );
}
