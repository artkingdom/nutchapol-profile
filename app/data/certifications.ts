import type { Language } from "./types";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  year: string;
  summary: string;
  file: string;
  fileType: "image" | "pdf";
};

export const certifications: Record<Language, Certification[]> = {
  en: [
    {
      id: "psm-1",
      title: "Professional Scrum Master I",
      issuer: "Scrum.org",
      year: "2022",
      summary:
        "Validates practical knowledge of Scrum roles, events, artifacts, and team facilitation.",
      file: "/certifications/psm-1.svg",
      fileType: "image",
    },
  ],
  th: [
    {
      id: "psm-1",
      title: "Professional Scrum Master I",
      issuer: "Scrum.org",
      year: "2022",
      summary:
        "ยืนยันความเข้าใจบทบาท เหตุการณ์ และอาร์ติแฟกต์ของ Scrum รวมถึงการอำนวยความร่วมมือของทีม",
      file: "/certifications/psm-1.svg",
      fileType: "image",
    },
  ],
};
