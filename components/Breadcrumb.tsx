import Link from "next/link";

type Crumb = { label: string; href?: string };

/** Terminal-style breadcrumb, e.g. `~/mansi / work / hrms`. Sticky on every screen size. */
export default function Breadcrumb({ crumbs, action }: { crumbs: Crumb[]; action?: React.ReactNode }) {
  return (
    <div className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-6 py-3">
        <nav aria-label="Breadcrumb" className="min-w-0 overflow-x-auto [scrollbar-width:none]">
          <ol className="flex items-center gap-1 whitespace-nowrap font-mono text-xs">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.label} className="flex items-center gap-1">
                  {i > 0 && <span className="text-faint">/</span>}
                  {c.href && !last ? (
                    <Link
                      href={c.href}
                      className="rounded px-1.5 py-1 text-accent underline decoration-transparent underline-offset-4 transition-colors hover:bg-card hover:decoration-accent"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="px-1.5 py-1 text-ink">
                      {c.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        {action}
      </div>
    </div>
  );
}
