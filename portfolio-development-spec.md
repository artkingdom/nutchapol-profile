# Personal Portfolio Website – Development Specification

## Project Overview
This project is a production-ready personal portfolio website for **Nutchapol Kanokvechayun**, a **Senior Full-Stack Developer & Project Manager**.
The goal is to present real enterprise experience, delivery ownership, and professional maturity in a calm, minimal, executive-grade interface.

The website is intended for:
- Job applications
- Recruiter screening
- Professional introductions to clients or stakeholders

The design prioritizes clarity, credibility, and structure over visual flair.

---

## Core Principles
- Minimal, enterprise-grade UI
- Content over decoration
- Real experience over marketing language
- Clear hierarchy and readability
- Easy to extend and maintain

---

## Technology Stack
- Framework: Next.js (App Router)
- Language: TypeScript
- UI: React
- Styling: Tailwind CSS
- State: Local component state
- Icons: Lightweight SVG icons
- Deployment target: Vercel or equivalent

---

## High-Level Architecture
```
app/
 ├─ layout.tsx
 ├─ page.tsx
 ├─ globals.css
 ├─ components/
 │   ├─ Hero.tsx
 │   ├─ CoreCapabilities.tsx
 │   ├─ Experience.tsx
 │   ├─ WorkingPrinciples.tsx
 │   ├─ Certifications.tsx
 │   ├─ AIChat/
 │   │   ├─ ChatLauncher.tsx
 │   │   └─ ChatPanel.tsx
 │   ├─ ThemeToggle.tsx
 │   └─ LanguageToggle.tsx
 ├─ data/
 │   ├─ experience.ts
 │   ├─ principles.ts
 │   └─ capabilities.ts
 └─ public/
     ├─ profile.jpg
     └─ cv.pdf
```

---

## Layout Specification
- Single-page vertical layout
- Max content width: 1100–1200px
- Centered content
- Generous vertical spacing
- Subtle section dividers

---

## Theme Support
- Dark theme (default)
- Light theme (toggleable)
- Persist theme preference via localStorage
- Neutral grayscale palette with one muted accent color

---

## Language Support
- English and Thai
- Language toggle visible in header
- All content fully localized
- Simple key-value i18n (no heavy library required)

---

## Hero Section
- Circular professional profile photo
- Name as primary heading
- Role subtitle
- Short professional summary
- CTA buttons:
  - Talk with my AI Assistant
  - Download CV

Tone: Senior, factual, delivery-focused

---

## Core Capabilities Section
Three cards:
1. Full-Stack Development (Spring Boot, React, Next.js, PostgreSQL)
2. Project Management & Delivery (Agile, stakeholders, release management)
3. AI & Automation (Prompt engineering, chatbots, n8n)

---

## Selected Experience Section
Each card includes:
- Project/system name
- Role and year
- Context description
- Responsibilities
- Outcomes
- Technology stack (text badges)

Focus on enterprise systems and real delivery responsibility.

---

## Working Principles Section
- Ownership of Delivery
- Systems Thinking
- Cross-Functional Collaboration
- Pragmatic Technology Choices

Two-column layout on desktop, single column on mobile.

---

## Certifications Section
- Supporting evidence only
- Compact cards
- Clickable modal to view image or PDF
- Example: Professional Scrum Master I

---

## AI Assistant (UI Only)
- Floating launcher bottom-right
- Opens compact chat panel
- Professional greeting
- Suggested starter questions
- Input field
- UI stub only (no real AI logic)

---

## Accessibility
- Proper heading hierarchy
- Keyboard navigable
- Visible focus states
- Sufficient contrast in both themes

---

## Performance
- No heavy libraries
- Optimized images
- Minimal client-side JS

---

## Non-Goals
- Blog system
- CMS integration
- Testimonials
- Skill percentage bars
- Decorative illustrations

---

## Definition of Done
- App runs with npm install && npm run dev
- Responsive layout
- Dark/Light theme toggle works
- EN/TH language toggle works
- Clean, maintainable codebase
- Executive-grade UI quality

---

## Future Extensions
- Connect AI Assistant to real LLM API
- Add analytics
- Add downloadable project case PDFs
- Role-specific variants (PM / Dev / Delivery)
