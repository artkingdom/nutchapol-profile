"use client";

import { IconChat } from "../Icons";
import { useLanguage } from "../LanguageProvider";
import ChatPanel from "./ChatPanel";

type ChatLauncherProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ChatLauncher({
  open,
  onOpenChange,
}: ChatLauncherProps) {
  const { language } = useLanguage();

  return (
    <>
      <ChatPanel open={open} onClose={() => onOpenChange(false)} />
      <button
        type="button"
        aria-label={
          language === "en" ? "Open AI Assistant" : "เปิดผู้ช่วย AI"
        }
        aria-expanded={open}
        aria-controls="ai-assistant-panel"
        onClick={() => onOpenChange(!open)}
        className="shadow-strong fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--accent)] text-[var(--bg)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] sm:right-10"
      >
        <IconChat className="h-5 w-5" />
      </button>
    </>
  );
}
