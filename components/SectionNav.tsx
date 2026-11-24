"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Item = { id: string; label: string };

function useActiveSection(items: Item[]) {
  const [active, setActive] = useState<string | undefined>(undefined);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);
  return active;
}

/** Desktop: vertical numbered nav in the sticky left column. */
export default function SectionNav({ items }: { items: Item[] }) {
  const active = useActiveSection(items);
  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="mt-8 space-y-0.5">
        {items.map(({ id, label }, i) => {
          const on = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? "true" : undefined}
                className="group -mx-3 flex items-center gap-4 rounded-lg px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:bg-card"
              >
                <span className={on ? "text-accent" : "text-faint group-hover:text-accent"}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`h-px transition-all duration-300 ${
                    on ? "w-16 bg-ink" : "w-8 bg-faint group-hover:w-16 group-hover:bg-accent"
                  }`}
                />
                <span className={on ? "text-ink" : "text-soft group-hover:text-ink"}>{label}</span>
                <span
                  aria-hidden
                  className="text-accent opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                >
                  →
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Mobile/tablet: sticky top bar with swipeable section links and a case-study pill. */
export function MobileNav({ items, name }: { items: Item[]; name: string }) {
  const active = useActiveSection(items);
  return (
    <div className="sticky top-0 z-30 -mx-6 border-b border-rule bg-paper/90 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between px-6 pt-3">
        <a href="#top" className="font-serif text-lg leading-none">
          {name}
        </a>
        <Link
          href="/hrms/"
          className="rounded-full bg-ink px-3 py-1 font-mono text-[0.7rem] text-paper active:bg-accent"
        >
          ★ Case study →
        </Link>
      </div>
      <nav aria-label="Sections" className="overflow-x-auto px-6 pb-2 pt-2 [scrollbar-width:none]">
        <ul className="flex gap-1.5 whitespace-nowrap">
          {items.map(({ id, label }) => {
            const on = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={on ? "true" : undefined}
                  className={`inline-block rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider transition-colors ${
                    on ? "border-ink bg-ink text-paper" : "border-rule text-soft active:border-ink"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
