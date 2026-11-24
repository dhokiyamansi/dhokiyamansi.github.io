import type { ReactNode } from "react";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-28 py-14 first:pt-0 lg:scroll-mt-12">
      <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.16em] text-ink">
        <span className="text-accent">{"// "}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "ghost",
  download,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  download?: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs tracking-wide transition-colors";
  const style =
    variant === "solid"
      ? "bg-ink text-paper hover:bg-accent hover:text-accent-ink"
      : "border border-rule text-ink hover:border-ink";
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={`${base} ${style}`}
      {...(download ? { download: true } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">
      →
    </span>
  );
}
