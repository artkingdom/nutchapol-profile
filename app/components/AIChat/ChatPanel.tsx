"use client";

import { useLanguage } from "../LanguageProvider";

type ChatPanelProps = {
  open: boolean;
  onClose: () => void;
};

const chatCopy = {
  en: {
    title: "AI Assistant",
    greeting:
      "Hello, I am Nutchapol's AI assistant. Ask about delivery approach, experience, or technical scope.",
    suggestionsLabel: "Suggested questions",
    suggestions: [
      "Which industries have you delivered systems for?",
      "How do you manage delivery risk and stakeholder alignment?",
      "Can you summarize your preferred stack?",
    ],
    placeholder: "Ask a question...",
  },
  th: {
    title: "ผู้ช่วย AI",
    greeting:
      "สวัสดี ฉันคือผู้ช่วย AI ของ Nutchapol สอบถามได้เกี่ยวกับแนวทางส่งมอบ ประสบการณ์ หรือขอบเขตงานเทคนิค",
    suggestionsLabel: "คำถามแนะนำ",
    suggestions: [
      "คุณเคยส่งมอบระบบให้ธุรกิจประเภทใดบ้าง",
      "คุณบริหารความเสี่ยงและการสื่อสารกับผู้มีส่วนได้ส่วนเสียอย่างไร",
      "ช่วยสรุปเทคโนโลยีที่ถนัดให้หน่อย",
    ],
    placeholder: "พิมพ์คำถามของคุณ...",
  },
};

export default function ChatPanel({ open, onClose }: ChatPanelProps) {
  const { language } = useLanguage();
  const copy = chatCopy[language];

  return (
    <div
      id="ai-assistant-panel"
      className={`pointer-events-none fixed bottom-24 right-6 z-40 w-[320px] origin-bottom-right transition-all sm:right-10 ${
        open
          ? "scale-100 opacity-100"
          : "scale-95 opacity-0 sm:translate-y-4"
      }`}
      aria-hidden={!open}
    >
      <div className="shadow-strong pointer-events-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[var(--text)]">
              {copy.title}
            </p>
            <p className="mt-1 text-xs text-[var(--muted)]">{copy.greeting}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={!open}
            className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
          >
            {language === "en" ? "Close" : "ปิด"}
          </button>
        </div>
        <div className="mt-4 space-y-2">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
            {copy.suggestionsLabel}
          </p>
          <ul className="space-y-2 text-xs text-[var(--muted)]">
            {copy.suggestions.map((question) => (
              <li
                key={question}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2"
              >
                {question}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <input
            type="text"
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            disabled={!open}
            className="w-full rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs text-[var(--text)] placeholder:text-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
          />
        </div>
      </div>
    </div>
  );
}
