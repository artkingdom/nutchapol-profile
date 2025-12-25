"use client";

import Image from "next/image";
import { IconChat, IconDownload } from "./Icons";
import { useLanguage } from "./LanguageProvider";

const heroCopy = {
  en: {
    name: "Nutchapol Kanokvechayun",
    role: "Senior Full-Stack Developer & Project Manager",
    summary:
      "I take ownership of delivery from requirements to production, bridging technical execution with business goals. Experienced in coordinating cross-functional teams, translating stakeholder needs into scalable solutions, and ensuring systems are maintainable, reliable, and aligned with real-world use cases.",
    ctaChat: "Talk with my AI Assistant",
    ctaCv: "Download CV",
  },
  th: {
    name: "Nutchapol Kanokvechayun",
    role: "นักพัฒนา Full-Stack ระดับอาวุโส และผู้จัดการโครงการ",
    summary:
      "รับผิดชอบการส่งมอบงานตั้งแต่เก็บความต้องการจนถึงขึ้นระบบจริง เชื่อมการทำงานเชิงเทคนิคกับเป้าหมายธุรกิจ มีประสบการณ์ประสานทีมข้ามสายงาน แปลงความต้องการของผู้มีส่วนได้ส่วนเสียให้เป็นโซลูชันที่ขยายตัวได้ และทำให้ระบบดูแลง่าย เชื่อถือได้ และสอดคล้องกับการใช้งานจริง",
    ctaChat: "คุยกับผู้ช่วย AI ของฉัน",
    ctaCv: "ดาวน์โหลด CV",
  },
};

type HeroProps = {
  onOpenChat: () => void;
};

export default function Hero({ onOpenChat }: HeroProps) {
  const { language } = useLanguage();
  const copy = heroCopy[language];

  return (
    <section className="relative flex flex-col items-center text-center">
      <div className="relative mb-6">
        <div className="absolute -inset-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] opacity-60 blur-lg" />
        <Image
          src="/profile.jpg"
          alt="Portrait of Nutchapol Kanokvechayun"
          width={128}
          height={128}
          priority
          className="shadow-soft relative h-28 w-28 rounded-full border border-[var(--border)] object-cover sm:h-32 sm:w-32"
        />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
        {copy.name}
      </h1>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.3em] text-[var(--muted)]">
        {copy.role}
      </p>
      <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
        {copy.summary}
      </p>
      <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onOpenChat}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          <IconChat className="h-4 w-4" />
          {copy.ctaChat}
        </button>
        <a
          href="/cv.pdf"
          download
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          <IconDownload className="h-4 w-4" />
          {copy.ctaCv}
        </a>
      </div>
    </section>
  );
}
