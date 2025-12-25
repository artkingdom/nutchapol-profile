import type { Language } from "./types";

export type Capability = {
  id: string;
  title: string;
  description: string;
  icon: "fullstack" | "delivery" | "automation";
};

export const capabilities: Record<Language, Capability[]> = {
  en: [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      description:
        "Building production systems with Spring Boot, React, Next.js, and PostgreSQL. Experienced in creating maintainable architectures that scale with business growth and serve real operational needs.",
      icon: "fullstack",
    },
    {
      id: "delivery",
      title: "Project Management & Delivery",
      description:
        "Leading end-to-end project delivery in Agile environments. Coordinating developers, QA, and stakeholders to ensure smooth releases, clear communication, and ongoing post-implementation support.",
      icon: "delivery",
    },
    {
      id: "automation",
      title: "AI & Automation",
      description:
        "Implementing practical AI solutions using prompt engineering, chatbot workflows, and automation tools like n8n. Focused on reducing manual work and improving operational efficiency with measurable results.",
      icon: "automation",
    },
  ],
  th: [
    {
      id: "fullstack",
      title: "การพัฒนา Full-Stack",
      description:
        "สร้างระบบใช้งานจริงด้วย Spring Boot, React, Next.js และ PostgreSQL มีประสบการณ์ออกแบบสถาปัตยกรรมที่ดูแลง่าย ขยายตามการเติบโตของธุรกิจ และตอบโจทย์งานปฏิบัติการจริง",
      icon: "fullstack",
    },
    {
      id: "delivery",
      title: "การบริหารโครงการและการส่งมอบ",
      description:
        "นำการส่งมอบงานแบบครบวงจรในสภาพแวดล้อม Agile ประสานงานทีมพัฒนา QA และผู้มีส่วนได้ส่วนเสีย เพื่อให้การปล่อยระบบราบรื่น การสื่อสารชัดเจน และมีการสนับสนุนหลังใช้งาน",
      icon: "delivery",
    },
    {
      id: "automation",
      title: "AI และระบบอัตโนมัติ",
      description:
        "นำ AI ไปใช้เชิงปฏิบัติด้วย prompt engineering, chatbot workflows และเครื่องมืออัตโนมัติอย่าง n8n มุ่งลดงานซ้ำและเพิ่มประสิทธิภาพการดำเนินงานให้วัดผลได้",
      icon: "automation",
    },
  ],
};
