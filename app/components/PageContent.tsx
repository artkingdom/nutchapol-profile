"use client";

import { useState } from "react";
import ChatLauncher from "./AIChat/ChatLauncher";
import Certifications from "./Certifications";
import CoreCapabilities from "./CoreCapabilities";
import Experience from "./Experience";
import Hero from "./Hero";
import LanguageToggle from "./LanguageToggle";
import { LanguageProvider, useLanguage } from "./LanguageProvider";
import ThemeToggle from "./ThemeToggle";
import WorkingPrinciples from "./WorkingPrinciples";

export default function PageContent() {
  return (
    <LanguageProvider>
      <PageBody />
    </LanguageProvider>
  );
}

function PageBody() {
  const [chatOpen, setChatOpen] = useState(false);
  const { language } = useLanguage();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="page-background" />
      <div className="mx-auto flex min-h-screen w-full max-w-[1120px] flex-col px-6 pb-20 pt-10 sm:px-10">
        <header className="flex items-center justify-end gap-3">
          <LanguageToggle />
          <ThemeToggle />
        </header>
        <main className="mt-10 flex flex-col gap-16 sm:mt-14">
          <div className="animate-fade-up">
            <Hero onOpenChat={() => setChatOpen(true)} />
          </div>
          <div className="section-divider" />
          <CoreCapabilities />
          <div className="section-divider" />
          <Experience />
          <div className="section-divider" />
          <WorkingPrinciples />
          <div className="section-divider" />
          <Certifications />
        </main>
        <footer className="mt-16 border-t border-[var(--border)] pt-8 text-center text-xs text-[var(--muted)]">
          <p>
            {language === "en"
              ? "Copyright 2025 Nutchapol Kanokvechayun. Available for consulting and full-time opportunities."
              : "ลิขสิทธิ์ 2025 Nutchapol Kanokvechayun พร้อมรับงานที่ปรึกษาและงานประจำ"}
          </p>
        </footer>
      </div>
      <ChatLauncher open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}
