import Link from "next/link";
import SectionNav, { MobileNav } from "@/components/SectionNav";
import { Arrow, ButtonLink, Chips, Section } from "@/components/ui";
import { about, education, experience, principles, profile, projects, skills, stats } from "@/content/site";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "approach", label: "How I work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-6xl px-6 lg:flex lg:gap-16 lg:px-12">
      <MobileNav items={sections} name={profile.name} />
      {/* Left: sticky intro */}
      <header id="top" className="scroll-mt-24 pt-10 lg:sticky lg:top-0 lg:h-screen lg:w-[44%] lg:overflow-y-auto lg:py-14 lg:[scrollbar-width:none]">
        <div>
          <p className="font-mono text-sm text-soft">
            <span className="text-accent">~/mansi</span> $ whoami<span className="cursor" />
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-lg text-ink">
            {profile.role} <span className="font-mono text-sm text-faint">· {profile.stack}</span>
          </p>
          <p className="mt-4 max-w-sm text-[1.05rem] text-ink/80">{profile.tagline}</p>

          <ul className="mt-6 flex flex-wrap gap-2 font-mono text-[0.72rem] text-soft">
            {[profile.experience, profile.location, profile.availability, profile.workTypes, profile.education].map((m) => (
              <li key={m} className="rounded-full border border-rule px-3 py-1">
                {m}
              </li>
            ))}
          </ul>

          <Link
            href="/hrms/"
            className="group mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-accent/50 bg-wash/70 py-1.5 pl-3 pr-4 text-sm transition-colors hover:border-accent hover:bg-wash"
          >
            <span className="shrink-0 whitespace-nowrap rounded-full bg-accent px-2 py-0.5 font-mono text-[0.72rem] uppercase tracking-wider text-accent-ink">
              ★ Featured
            </span>
            <span className="truncate text-ink">Case study: HRMS built solo</span>
            <Arrow />
          </Link>

          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={profile.resume} variant="solid" download>
              Download resume ↓
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`}>Email</ButtonLink>
            <ButtonLink href={profile.linkedin}>LinkedIn</ButtonLink>
            <ButtonLink href={profile.github}>GitHub</ButtonLink>
          </div>

          <SectionNav items={sections} />
        </div>

      </header>

      {/* Right: content */}
      <main id="content" className="pb-24 pt-16 lg:w-[56%] lg:py-20">
        <Section id="about" title="About">
          <div className="space-y-5 text-[1.075rem] leading-relaxed text-ink/85">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-rule bg-rule">
            {stats.map((s) => (
              <div key={s.label} className="bg-card p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-serif text-4xl leading-none">{s.value}</span>
                  <span className="mt-2 block text-[0.8rem] leading-snug text-soft">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="space-y-3">
            {experience.map((job) => (
              <li
                key={job.period}
                className="grid gap-1 rounded-xl border border-transparent p-4 transition-colors hover:border-rule hover:bg-card sm:grid-cols-[9.5rem_1fr] sm:gap-6"
              >
                <p className="pt-0.5 font-mono text-xs uppercase tracking-wider text-faint">{job.period}</p>
                <div>
                  <h3 className="font-medium text-ink">
                    {job.title} · {job.company}
                  </h3>
                  {job.companyNote && <p className="text-xs text-faint">{job.companyNote}</p>}
                  <p className="mt-2 text-[0.975rem] leading-relaxed text-ink/80">{job.summary}</p>
                  <Chips items={job.tags} />
                </div>
              </li>
            ))}
          </ol>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink"
          >
            <span className="link-underline">View full resume</span> <Arrow />
          </a>
        </Section>

        <Section id="work" title="Selected work">
          {/* Featured case study */}
          <Link
            href="/hrms/"
            className="group block rounded-2xl border-2 border-accent/40 bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg sm:p-8"
          >
            <p className="kicker !text-accent">★ Featured case study · 2026 · Sole developer</p>
            <h3 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Multi-tenant HRMS <em className="text-accent">&amp;</em> payroll platform
            </h3>
            <p className="mt-3 text-soft">
              For oil &amp; gas manpower contractors that ran HR on pen and paper. Statutory payroll (PF, ESI, PT,
              TDS), On/Off working periods, multi-company employment, RBAC and bulk PDF payslips, built and shipped alone
              in under 5 months. Now live for 3 organizations.
            </p>
            <Chips items={["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "GitHub Actions"]} />
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper transition-colors group-hover:bg-accent group-hover:text-accent-ink">
              Read the full case study <Arrow />
            </span>
          </Link>

          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.title} className={`flex flex-col rounded-2xl border border-rule bg-card p-6 ${p.href ? "sm:col-span-2" : ""}`}>
                <p className="kicker">{p.kicker}</p>
                <h3 className="mt-2 text-lg font-medium">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-soft">{p.body}</p>
                <Chips items={p.tags} />
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2 font-mono text-xs tracking-wide text-paper transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 fill-current">
                      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                    {p.linkLabel} <Arrow />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="approach" title="How I work">
          <ol className="space-y-10">
            {principles.map((p, i) => (
              <li key={p.title} className="grid gap-2 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
                <p className="font-serif text-5xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="font-serif text-3xl leading-tight sm:text-[2.1rem]">{p.title}</h3>
                  <p className="mt-3 text-[1.075rem] leading-relaxed text-ink/85">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="divide-y divide-rule border-y border-rule">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-wider text-faint">{s.group}</dt>
                <dd className="text-sm text-soft">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <ol className="space-y-3">
            {education.map((e) => (
              <li key={e.degree} className="grid gap-1 rounded-xl border border-rule bg-card p-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <p className="pt-0.5 font-mono text-xs uppercase tracking-wider text-faint">{e.period}</p>
                <div>
                  <h3 className="font-medium text-ink">{e.degree}</h3>
                  <p className="text-sm text-soft">
                    {e.school} · {e.score}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <p className="font-serif text-4xl leading-tight sm:text-5xl">
            Hiring for a <em className="text-accent">full-stack</em> or Node.js role?
          </p>
          <p className="mt-4 max-w-md text-[1.05rem] text-ink/80">
            I can join immediately. I’m open to full-time roles, and also to contract and freelance projects.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={`mailto:${profile.email}`} variant="solid">
              {profile.email}
            </ButtonLink>
            <ButtonLink href={profile.resume} download>
              Resume (PDF)
            </ButtonLink>
            <ButtonLink href={profile.linkedin}>LinkedIn</ButtonLink>
            <ButtonLink href={profile.github}>GitHub</ButtonLink>
          </div>
        </Section>

        <footer className="mt-10 border-t border-rule pt-6 font-mono text-[0.7rem] text-faint">
          Built with Next.js, TypeScript and Tailwind CSS · Hosted on GitHub Pages · Layout inspired by{" "}
          <a href="https://v4.brittanychiang.com" target="_blank" rel="noopener noreferrer" className="link-underline">
            Brittany Chiang
          </a>
          .
        </footer>
      </main>
    </div>
  );
}
