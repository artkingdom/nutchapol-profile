import type { Language } from "./types";

export type Principle = {
  id: string;
  title: string;
  description: string;
};

export const principles: Record<Language, Principle[]> = {
  en: [
    {
      id: "ownership",
      title: "Ownership of Delivery",
      description:
        "I take responsibility for projects from start to finish, ensuring they meet business needs and deliver tangible value, not just completed features.",
    },
    {
      id: "systems",
      title: "Systems Thinking",
      description:
        "I focus on understanding the broader context and how components interact, building solutions that scale and adapt rather than isolated quick fixes.",
    },
    {
      id: "collaboration",
      title: "Cross-Functional Collaboration",
      description:
        "I work closely with developers, QA, business stakeholders, and end users to align goals, clarify requirements, and ensure smooth delivery.",
    },
    {
      id: "pragmatic",
      title: "Pragmatic Technology Choices",
      description:
        "I choose tools and frameworks based on business requirements and team capabilities, prioritizing reliability and maintainability over trends.",
    },
  ],
  th: [
    {
      id: "ownership",
      title: "ความรับผิดชอบต่อการส่งมอบ",
      description:
        "รับผิดชอบงานตั้งแต่ต้นจนจบ เพื่อให้ตอบโจทย์ธุรกิจและสร้างคุณค่าจริง ไม่ใช่แค่ส่งฟีเจอร์ให้ครบ",
    },
    {
      id: "systems",
      title: "การคิดเชิงระบบ",
      description:
        "มองภาพรวมและความเชื่อมโยงขององค์ประกอบต่าง ๆ เพื่อสร้างโซลูชันที่ขยายและปรับตัวได้ ไม่ใช่การแก้ปัญหาเฉพาะจุด",
    },
    {
      id: "collaboration",
      title: "การทำงานร่วมกันข้ามทีม",
      description:
        "ทำงานใกล้ชิดกับทีมพัฒนา QA ผู้มีส่วนได้ส่วนเสีย และผู้ใช้งาน เพื่อให้เป้าหมายตรงกัน ข้อกำหนดชัดเจน และส่งมอบได้ราบรื่น",
    },
    {
      id: "pragmatic",
      title: "การเลือกเทคโนโลยีอย่างมีเหตุผล",
      description:
        "เลือกใช้เทคโนโลยีตามความต้องการของธุรกิจและศักยภาพทีม โดยให้ความสำคัญกับความเสถียรและการดูแลรักษามากกว่าตามกระแส",
    },
  ],
};
