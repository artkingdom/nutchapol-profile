import type { Language } from "./types";

export type ExperienceItem = {
  id: string;
  title: string;
  role: string;
  period: string;
  featured?: boolean;
  context: string;
  responsibilities: string[];
  outcomes: string[];
  stack: string[];
};

export const experience: Record<Language, ExperienceItem[]> = {
  en: [
    {
      id: "erp",
      title: "Enterprise Resource Planning System",
      role: "Project Manager & Lead Developer",
      period: "2022-2024",
      featured: true,
      context:
        "Led the development and deployment of a full-featured ERP system serving multiple departments across a mid-sized manufacturing company.",
      responsibilities: [
        "Owned requirements gathering, scope control, and delivery roadmap.",
        "Managed sprint planning, QA coverage, and coordinated releases.",
        "Provided training, onboarding, and post-launch support.",
      ],
      outcomes: [
        "Improved workflow efficiency by 40% and reduced manual data entry significantly.",
      ],
      stack: ["Spring Boot", "React", "PostgreSQL", "Docker", "REST API"],
    },
    {
      id: "crm-portal",
      title: "Customer Portal & CRM Integration",
      role: "Full-Stack Developer",
      period: "2023",
      context:
        "Built a customer-facing portal integrated with internal CRM and ticketing systems.",
      responsibilities: [
        "Enabled clients to track orders, submit requests, and access real-time data.",
        "Partnered with sales and support teams to align features with operational needs.",
      ],
      outcomes: [
        "Reduced support ticket volume by 30% and improved client visibility.",
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Vercel"],
    },
    {
      id: "ai-automation",
      title: "AI-Assisted Workflow Automation",
      role: "Technical Lead",
      period: "2024",
      context:
        "Designed and implemented automated workflows using n8n and AI APIs to streamline repetitive tasks.",
      responsibilities: [
        "Automated data entry validation, document processing, and report generation.",
        "Established monitoring to ensure reliability and clear handoff procedures.",
      ],
      outcomes: [
        "Reduced manual processing time by 50+ hours per week across the operations team.",
      ],
      stack: ["n8n", "OpenAI API", "Python", "Node.js"],
    },
  ],
  th: [
    {
      id: "erp",
      title: "ระบบ Enterprise Resource Planning (ERP)",
      role: "ผู้จัดการโครงการและหัวหน้านักพัฒนา",
      period: "2022-2024",
      featured: true,
      context:
        "นำการพัฒนาและติดตั้งระบบ ERP แบบครบฟังก์ชันให้หลายแผนกในโรงงานขนาดกลาง",
      responsibilities: [
        "ดูแลการเก็บความต้องการ การควบคุมขอบเขต และแผนส่งมอบงาน",
        "บริหารสปรินต์ QA และประสานการปล่อยระบบ",
        "ให้การฝึกอบรม การเริ่มใช้งาน และซัพพอร์ตหลังขึ้นระบบจริง",
      ],
      outcomes: [
        "เพิ่มประสิทธิภาพเวิร์กโฟลว์ 40% และลดการกรอกข้อมูลซ้ำอย่างมีนัยสำคัญ",
      ],
      stack: ["Spring Boot", "React", "PostgreSQL", "Docker", "REST API"],
    },
    {
      id: "crm-portal",
      title: "พอร์ทัลลูกค้าและการเชื่อมต่อ CRM",
      role: "นักพัฒนา Full-Stack",
      period: "2023",
      context:
        "พัฒนาพอร์ทัลลูกค้าที่เชื่อมกับระบบ CRM และระบบทิกเก็ตภายใน",
      responsibilities: [
        "ช่วยให้ลูกค้าติดตามคำสั่งซื้อ ส่งคำขอ และดูข้อมูลแบบเรียลไทม์",
        "ทำงานร่วมกับทีมขายและซัพพอร์ตเพื่อให้ฟีเจอร์ตอบโจทย์งานปฏิบัติการ",
      ],
      outcomes: [
        "ลดจำนวนทิกเก็ตซัพพอร์ตลง 30% และเพิ่มความโปร่งใสให้ลูกค้า",
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Vercel"],
    },
    {
      id: "ai-automation",
      title: "ระบบอัตโนมัติด้วย AI สำหรับเวิร์กโฟลว์",
      role: "หัวหน้าทีมเทคนิค",
      period: "2024",
      context:
        "ออกแบบและพัฒนาเวิร์กโฟลว์อัตโนมัติด้วย n8n และ AI API เพื่อลดงานซ้ำ",
      responsibilities: [
        "ทำให้การตรวจสอบข้อมูล การประมวลผลเอกสาร และการสร้างรายงานเป็นอัตโนมัติ",
        "วางระบบมอนิเตอร์เพื่อความเสถียรและการส่งมอบงานที่ชัดเจน",
      ],
      outcomes: [
        "ลดเวลาการทำงานด้วยมือมากกว่า 50 ชั่วโมงต่อสัปดาห์ของทีมปฏิบัติการ",
      ],
      stack: ["n8n", "OpenAI API", "Python", "Node.js"],
    },
  ],
};
