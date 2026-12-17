// All portfolio text lives here, so updating the site means editing one file.
// Every claim matches the resume. Never add client names, private code, or real employee data.

export const profile = {
  name: "Mansi Dhokiya",
  role: "Full Stack Developer",
  stack: "MERN / PERN",
  tagline:
    "I own problems end to end and ship them, from the first client conversation to production.",
  experience: "1.5+ yrs experience",
  location: "Ahmedabad / Rajkot · Remote",
  availability: "Immediate joiner",
  workTypes: "Full-time · Contract · Freelance",
  education: "M.Sc. IT, DA-IICT ’25",
  email: "mansidhokiya9@gmail.com",
  linkedin: "https://www.linkedin.com/in/mansi-dhokiya/",
  github: "https://github.com/dhokiyamansi",
  resume: "https://drive.google.com/file/d/1bIVbvKATNcggUFwikYXzvAVISkY1Oz5K/view?usp=drive_link",
  url: "https://dhokiyamansi.github.io",
};

export const about = [
  "Most recently I was the only developer on a multi-tenant HRMS and payroll platform for oil & gas manpower contractors. I sat with their HR teams in person, mapped how they did everything on pen and paper, and turned it into a product that is now live for 3 companies.",
  "I don’t wait to be an expert before I start. When a project needs something new, I learn the part the work requires and ship it. For the HRMS, that meant teaching myself Indian statutory payroll (PF, ESI, Professional Tax, TDS) and building an engine around it, backed by 86 tests.",
  "I care about the boring, important parts: statutory payroll rules, edge cases, permissions, tests and deployment. I also work AI-native: I keep a structured knowledge base for each project and use AI coding agents to move faster, while still reviewing and testing every change.",
];

export const stats = [
  { value: "3", label: "client organizations live on the HRMS I built" },
  { value: "1,200+", label: "employees on the first client’s payroll" },
  { value: "<5 mo", label: "first commit to production, as the sole developer" },
  { value: "70%+", label: "faster CI/CD builds and deploys across ~10 pipelines" },
];

export type Job = {
  period: string;
  title: string;
  company: string;
  companyNote?: string;
  mode: string;
  summary: string;
  tags: string[];
};

export const experience: Job[] = [
  {
    period: "May – Oct 2026",
    title: "Full Stack Developer (sole developer)",
    company: "Firmeza",
    companyNote: "Hetaank Solutions OPC Pvt. Ltd.",
    mode: "Remote",
    summary:
      "Designed, built and deployed a multi-tenant HRMS and payroll platform alone in under 5 months, now live for 3 client organizations. Gathered requirements from client HR teams, built a statutory payroll engine with an 86-case test suite, and set up hosting and GitHub Actions CI/CD.",
    tags: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "GitHub Actions"],
  },
  {
    period: "Jul 2025 – Mar 2026",
    title: "Full Stack Developer",
    company: "Kaushalam Digital",
    mode: "Remote",
    summary:
      "Built most of the admin panel for a US marine e-commerce platform and helped build its GrapesJS visual CMS page builder. Made CI/CD builds and deploys over 70% faster across ~10 Azure DevOps pipelines, and benchmarked client storefronts against Nike and Patagonia with GTmetrix. Joined full-time through a pre-placement offer.",
    tags: ["Next.js", "React", "TypeScript", "TanStack Query", "Azure DevOps", "Jest"],
  },
  {
    period: "Jan – Jun 2025",
    title: "Software Engineer Intern",
    company: "Kaushalam Digital",
    mode: "On-site",
    summary:
      "Backend workflows and data models for a hospital management system. Converted to full-time through a pre-placement offer.",
    tags: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "MongoDB"],
  },
];

export type Project = {
  kicker: string;
  title: string;
  body: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    kicker: "2026 · AI · Public repo",
    title: "echobloom: voice → keywords, live",
    body: "Speak, and your words bloom around a sound-reactive canvas. On-device voice activity detection (Silero) sends only real speech to Gemini 2.5 Flash, which returns keywords that are spoken back and visualized.",
    tags: ["Next.js", "TypeScript", "Gemini API", "Web Audio", "Canvas"],
    href: "https://github.com/dhokiyamansi/Echobloom",
    linkLabel: "View on GitHub",
  },
  {
    kicker: "2025–26 · Kaushalam Digital",
    title: "E-commerce admin & visual CMS",
    body: "Built most of the admin panel for a US marine e-commerce platform, and helped build its GrapesJS visual CMS page builder.",
    tags: ["Next.js", "GrapesJS", "TanStack Query", "Jest"],
  },
  {
    kicker: "2025–26 · DevOps",
    title: "CI/CD that’s 70%+ faster",
    body: "Zipped build artifacts across ~10 Azure DevOps pipelines: builds ~4 min → under 1 min, deploys 10–12 → 2–3 min.",
    tags: ["Azure DevOps", "YAML", "Linux"],
  },
];

export const principles = [
  {
    title: "Own it, ship it",
    body: "If it’s mine, I take it all the way: requirements, simple wireframes in Figma or Google Stitch signed off by my lead, edge cases, tests, deployment, and fixing it when the client reports a bug after go-live. New tools aren’t a blocker; I learn what the job needs on the way.",
  },
  {
    title: "Edge cases first",
    body: "Before I build, I map the client’s manual process and its edge cases on paper, research the rules behind them, and then test from every angle. That habit is where the 86-case payroll suite came from.",
  },
  {
    title: "Client first",
    body: "I talk to the people who will use the software, write down their real rules (even the strange ones), and confirm them before building.",
  },
  {
    title: "AI-native, not AI-dependent",
    body: "Each project gets a structured knowledge base that I hand to AI coding agents such as Claude Code and Cursor. On the HRMS that meant written rule documents for PF and Professional Tax, architecture notes, and 11 specialised subagents for backend, frontend, database and code review. They speed me up; I still review and test everything.",
  },
  {
    title: "Ship, then harden",
    body: "A CI/CD pipeline that deploys every release, and automated tests wherever money is involved.",
  },
];

export const education = [
  { degree: "M.Sc. Information Technology", school: "Dhirubhai Ambani University (formerly DA-IICT)", period: "2023 – 2025", score: "CGPA 7.2/10" },
  { degree: "B.Sc. Mathematics", school: "Sardar Patel University", period: "2020 – 2023", score: "CGPA 8.9/10" },
];

export const skills = [
  {
    group: "Frontend",
    items: "React, Next.js, TypeScript, Redux Toolkit, TanStack Query, Tailwind CSS, shadcn/ui, React Hook Form, Zod, Vite",
  },
  {
    group: "Backend & data",
    items: "Node.js, Express, REST APIs, Prisma, PostgreSQL, MongoDB, Mongoose, Supabase, JWT, RBAC, multi-tenancy",
  },
  {
    group: "DevOps & testing",
    items: "GitHub Actions, Azure DevOps, CI/CD, Docker, PM2, Linux, Git, Jest, Playwright, Postman, SonarQube",
  },
  {
    group: "Design",
    items: "Figma, Google Stitch (wireframes and simple UI mockups)",
  },
  {
    group: "AI tooling",
    items: "Claude Code (custom subagents and skills), Cursor, context engineering, Gemini API",
  },
];

// Public pages where Firmeza (her former employer) markets the HRMS she built. Linking to them is fine;
// copying their images is not, unless Firmeza gives permission.
export const hrmsPublicLinks = [
  { label: "Product page (Firmeza): Oilfield HRM", href: "https://firmeza.in/oilfield-hrm" },
  { label: "Case study (Firmeza): Vetan Mitra HRM", href: "https://firmeza.in/case-studies/vetan-mitra-hrm" },
];
