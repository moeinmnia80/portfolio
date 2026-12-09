"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** `slug: ""` is the docs index (the package overview inside the docs) */
export type SidebarGroup = { group: string; pages: { slug: string; title: string }[] };

export function DocsSidebar({ base, groups }: { base: string; groups: SidebarGroup[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-2">
      {groups.map((g) => (
        <div key={g.group} className="mb-6">
          <h2 className="label mb-2 text-dim">{g.group}</h2>
          <ul className="grid border-l border-line">
            {g.pages.map((p) => {
              const href = p.slug ? `${base}/${p.slug}` : base;
              const on = pathname === href;
              return (
                <li key={p.slug}>
                  <Link
                    href={href}
                    aria-current={on ? "page" : undefined}
                    className={`-ml-px block border-l py-2 pl-4 text-sm transition ${
                      on ? "border-accent text-accent" : "border-transparent text-paper/80 hover:border-paper/40 hover:text-paper"
                    }`}
                  >
                    {p.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
