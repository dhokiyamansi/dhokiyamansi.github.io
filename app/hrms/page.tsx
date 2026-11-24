import type { Metadata } from "next";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import Breadcrumb from "@/components/Breadcrumb";
import { ButtonLink, Chips } from "@/components/ui";
import { hrmsPublicLinks, profile } from "@/content/site";

const caseTitle = `HRMS & payroll platform: case study · ${profile.name}`;
const caseDescription =
  "How I single-handedly built and shipped a multi-tenant HRMS and payroll platform for oil & gas manpower contractors in under 5 months.";

export const metadata: Metadata = {
  title: caseTitle,
  description: caseDescription,
  alternates: { canonical: "/hrms/" },
  openGraph: { title: caseTitle, description: caseDescription, url: "/hrms/", type: "article", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: caseTitle, description: caseDescription, images: ["/og.png"] },
};

const facts = [
  { k: "Role", v: "Sole developer: requirements, UI/UX wireframes, frontend, backend, hosting, CI/CD, post-launch fixes" },
  { k: "Timeline", v: "May – Oct 2026 · first commit to production in under 5 months" },
  { k: "Clients", v: "3 oil & gas manpower organizations · the first with 1,200+ employees" },
  { k: "Codebase", v: "~37k lines of TypeScript · 29 tables · 12 API routers" },
];

const modules = [
  ["Companies & org structure", "Multiple companies, departments and sub-departments under one login."],
  ["Employees", "A 7-step onboarding wizard with draft save, documents, and one person employed across several companies."],
  ["Attendance", "A month grid with batch save, holidays, and a monthly lock once payroll is final."],
  ["On/Off working periods", "Oilfield rotations: working and off periods, monthly working days, and carry-forward of unused days."],
  ["Loans", "Flexible repayments: the EMI amount and start month can change every month, tracked on a ledger and recovered through payroll."],
  ["Payroll", "Statutory PF, ESI, Professional Tax and TDS, with minimum-wage rates and rule changes by date."],
  ["Documents & PDFs", "Salary slips, department salary sheets and wage registers, generated in bulk as PDFs."],
  ["Roles & permissions", "Database-driven roles, View / Create / Edit / Delete per module, enforced on every API route."],
];

const hard = [
  {
    t: "Getting statutory payroll exactly right",
    b: "PF, ESI, PT and TDS each have their own ceilings, slabs and dates, and a PF wage-ceiling change landed mid-project. I wrote the rules down from the regulations, encoded them, and locked them in with an 86-case automated test suite so later changes couldn’t silently break a payslip.",
  },
  {
    t: "One worker, many employments",
    b: "The same person can work for several of the client’s companies and sites in a month. Each deduction still has to be charged exactly once, on the right slip, so the data model and payroll logic were designed around that from the start.",
  },
  {
    t: "Loans that don’t follow a schedule",
    b: "Workers repay loans whenever they can: ₹3,000 one month, nothing the next, ₹4,000 after that, starting whenever they choose. Instead of a fixed EMI table, each loan runs on a ledger, so payroll recovers exactly what was agreed for that month and the balance always adds up.",
  },
  {
    t: "Importing 1,000+ employees safely",
    b: "Excel imports run in chunks with a dry-run validation pass first. Duplicate checks are batched into a few queries per chunk instead of one query per row (no N+1), and HR gets a clear result for every row before anything is committed.",
  },
  {
    t: "Security without friction",
    b: "Short-lived JWT access tokens, plus rotating refresh tokens stored as HttpOnly cookies with reuse detection. Every route checks the role and permission, and sign-in is rate-limited.",
  },
];

const testing = [
  "Sat with the HR teams to see exactly how they did each task on paper, including their exceptions.",
  "Turned each requirement into a simple wireframe in Figma or Google Stitch, got it approved by my lead, then built it.",
  "Mapped the edge cases with pen and paper before writing code: multiple employments, On/Off periods and carry-forward days, flexible loan repayments, statutory rule changes by date.",
  "Researched the statutory rules behind each calculation instead of copying spreadsheet formulas.",
  "Encoded the payroll cases as an 86-case automated suite, with Playwright end-to-end tests on the frontend.",
  "Tested every flow from every angle before release: wrong inputs, partial data, permissions, bulk operations.",
];

const results = [
  ["Pen and paper → one system", "Attendance, employment, loans, documents and onboarding moved off paper and Excel."],
  ["Payroll in one run", "Bulk salary slips and registers generated as PDFs instead of slip by slip."],
  ["Live for 3 organizations", "Each runs on its own isolated deployment and database."],
  ["Shipped by one developer", "Requirements to production in under 5 months, with CI/CD on every release."],
];

export default function HrmsCaseStudy() {
  return (
    <>
    <Breadcrumb
      crumbs={[
        { label: "~/mansi", href: "/" },
        { label: "work", href: "/#work" },
        { label: "hrms" },
      ]}
      action={
        <a
          href={`mailto:${profile.email}`}
          className="shrink-0 rounded-full bg-ink px-3 py-1 font-mono text-[0.7rem] text-paper transition-colors hover:bg-accent hover:text-accent-ink"
        >
          Contact →
        </a>
      }
    />
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-10">
      <main id="content">
      <header>
        <p className="kicker">Case study · HR tech · 2026</p>
        <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          A payroll platform for people who work in <em className="text-accent">rotations</em>.
        </h1>
        <p className="mt-5 text-lg text-soft">
          Oil &amp; gas manpower contractors deploy workers to rigs on On/Off rotations, across several of their companies
          at once. Their HR teams ran all of it, including statutory payroll, on pen and paper and in Excel. I was the only
          developer who turned that into a multi-tenant HRMS and payroll platform.
        </p>
      </header>

      <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
        {facts.map((f) => (
          <div key={f.k} className="bg-card p-5">
            <dt className="kicker">{f.k}</dt>
            <dd className="mt-1 text-sm text-ink">{f.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 rounded-xl border border-dashed border-rule p-5 text-sm text-soft">
        <p>
          The product is marketed publicly by my former employer, Firmeza. Client names and code are confidential, so this page
          describes the work without showing either. I’m happy to walk through the design in an interview.
        </p>
        <ul className="mt-3 space-y-1">
          {hrmsPublicLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Block title="What I built">
        <ul className="grid gap-3 sm:grid-cols-2">
          {modules.map(([t, b]) => (
            <li key={t} className="rounded-xl border border-rule bg-card p-4">
              <h3 className="font-medium">{t}</h3>
              <p className="mt-1 text-sm text-soft">{b}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Architecture">
        <ArchitectureDiagram />
        <Chips
          items={[
            "React 19",
            "TypeScript",
            "Vite",
            "Tailwind",
            "shadcn/ui",
            "TanStack Query",
            "Node.js",
            "Express",
            "Prisma",
            "PostgreSQL",
            "Zod",
            "pdfmake",
            "Playwright",
            "GitHub Actions",
          ]}
        />
      </Block>

      <Block title="The hard parts">
        <div className="space-y-8">
          {hard.map((h, i) => (
            <div key={h.t} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h3 className="font-serif text-2xl">{h.t}</h3>
                <p className="mt-2 text-[1.05rem] leading-relaxed text-ink/85">{h.b}</p>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block title="How I designed and tested it">
        <p className="text-soft">
          Payroll mistakes cost real people real money, so I spent a large share of the project on testing.
        </p>
        <ol className="mt-5 space-y-3">
          {testing.map((t, i) => (
            <li key={t} className="flex gap-4">
              <span className="font-mono text-xs text-faint pt-1">{`[${i + 1}]`}</span>
              <span className="text-[1.05rem] leading-relaxed text-ink/85">{t}</span>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Results">
        <ul className="grid gap-3 sm:grid-cols-2">
          {results.map(([t, b]) => (
            <li key={t} className="rounded-xl border border-rule p-4">
              <h3 className="font-serif text-xl">{t}</h3>
              <p className="mt-1 text-sm text-soft">{b}</p>
            </li>
          ))}
        </ul>
        <figure className="mt-8 border-l-2 border-accent pl-5">
          <blockquote className="font-serif text-2xl leading-snug sm:text-3xl">
            “If you build software like this, our HR jobs will be in danger.”
          </blockquote>
          <figcaption className="mt-2 font-mono text-xs uppercase tracking-wider text-faint">
            A client HR team member, joking, during the requirement sessions
          </figcaption>
        </figure>
      </Block>

      <div className="mt-16 flex flex-wrap gap-2 border-t border-rule pt-8">
        <ButtonLink href={`mailto:${profile.email}`} variant="solid">
          Talk to me about it
        </ButtonLink>
        <ButtonLink href={profile.resume} download>
          Resume (PDF)
        </ButtonLink>
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
      </main>
    </div>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <h2 className="mb-6 font-mono text-xs uppercase tracking-[0.16em] text-ink">
        <span className="text-accent">{"// "}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
