/** Hand-drawn SVG of the HRMS architecture. No client details, just the shape of the system. */
export default function ArchitectureDiagram() {
  const box = "fill-[var(--card)] stroke-[var(--rule)]";
  const label = "fill-[var(--ink)] text-[13px] font-medium";
  const sub = "fill-[var(--soft)] text-[11px] font-mono";
  const arrow = "stroke-[var(--faint)]";

  return (
    <figure className="rounded-2xl border border-rule bg-wash/40 p-4">
      {/* Phones: the same architecture as a simple stacked flow */}
      <ol className="space-y-2 sm:hidden" aria-label="HRMS architecture">
        {[
          ["React SPA", "forms · grids · PDF"],
          ["REST API (Express)", "JWT + refresh rotation · RBAC · Zod"],
          ["Payroll engine", "PF · ESI · PT · TDS · On/Off periods · 86 tests"],
          ["PostgreSQL (Prisma)", "29 tables · isolated DB per client"],
          ["GitHub Actions", "build → deploy over SSH"],
        ].map(([t, d], i) => (
          <li key={t} className="rounded-xl border border-rule bg-card px-4 py-3">
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>{" "}
            <span className="font-medium">{t}</span>
            <span className="mt-0.5 block font-mono text-[0.72rem] text-soft">{d}</span>
          </li>
        ))}
      </ol>
      <svg
        viewBox="0 0 760 300"
        role="img"
        aria-labelledby="arch-title arch-desc"
        className="hidden w-full sm:block"
      >
        <title id="arch-title">HRMS architecture</title>
        <desc id="arch-desc">
          Browser React app talks to an Express REST API with JWT auth and role checks. The API uses a payroll engine
          and Prisma to reach a separate PostgreSQL database per client. GitHub Actions builds and deploys over SSH.
        </desc>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="fill-[var(--faint)]" />
          </marker>
        </defs>

        {/* Client */}
        <rect x="20" y="40" width="170" height="80" rx="12" className={box} />
        <text x="105" y="72" textAnchor="middle" className={label}>React SPA</text>
        <text x="105" y="92" textAnchor="middle" className={sub}>forms · grids · PDF</text>

        {/* API */}
        <rect x="260" y="40" width="200" height="80" rx="12" className={box} />
        <text x="360" y="68" textAnchor="middle" className={label}>REST API (Express)</text>
        <text x="360" y="88" textAnchor="middle" className={sub}>JWT + refresh rotation</text>
        <text x="360" y="104" textAnchor="middle" className={sub}>RBAC · Zod validation</text>

        {/* Payroll engine */}
        <rect x="260" y="180" width="200" height="80" rx="12" className={box} />
        <text x="360" y="208" textAnchor="middle" className={label}>Payroll engine</text>
        <text x="360" y="228" textAnchor="middle" className={sub}>PF · ESI · PT · TDS</text>
        <text x="360" y="244" textAnchor="middle" className={sub}>On/Off periods · 86 tests</text>

        {/* DBs: one per client */}
        <rect x="540" y="40" width="200" height="80" rx="12" className={box} />
        <text x="640" y="68" textAnchor="middle" className={label}>PostgreSQL (Prisma)</text>
        <text x="640" y="88" textAnchor="middle" className={sub}>29 tables</text>
        <text x="640" y="104" textAnchor="middle" className={sub}>isolated DB per client</text>
        <rect x="548" y="128" width="184" height="10" rx="5" className={box} opacity="0.7" />
        <rect x="556" y="142" width="168" height="10" rx="5" className={box} opacity="0.45" />

        {/* CI/CD */}
        <rect x="540" y="190" width="200" height="70" rx="12" className={box} strokeDasharray="5 4" />
        <text x="640" y="218" textAnchor="middle" className={label}>GitHub Actions</text>
        <text x="640" y="238" textAnchor="middle" className={sub}>build → deploy over SSH</text>

        {/* Arrows */}
        <line x1="190" y1="80" x2="256" y2="80" className={arrow} strokeWidth="1.5" markerEnd="url(#arr)" />
        <line x1="460" y1="80" x2="536" y2="80" className={arrow} strokeWidth="1.5" markerEnd="url(#arr)" />
        <line x1="360" y1="120" x2="360" y2="176" className={arrow} strokeWidth="1.5" markerEnd="url(#arr)" />
        <path d="M560 190 C 520 160, 480 140, 452 122" fill="none" className={arrow} strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arr)" />
        <text x="520" y="150" textAnchor="middle" className={sub}>deploys</text>
      </svg>
      <figcaption className="mt-2 text-center font-mono text-[0.7rem] text-faint">
        Silo multi-tenancy: each client gets its own deployment and database.
      </figcaption>
    </figure>
  );
}
