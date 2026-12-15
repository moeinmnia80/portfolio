"use client";

import { usePathname } from "next/navigation";

/** `slug: ""` is the docs index (the package overview inside the docs) */
import { getDocHref } from "@/lib/utils/docs";
import { DocsSidebarLink } from "./DocsSidebarLink";

export type SidebarGroup = {
  group: string;
  pages: { slug: string; title: string }[];
};

interface Props {
  base: string;
  groups: SidebarGroup[];
}

export function DocsSidebar({ base, groups }: Props) {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Documentation"
      className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:self-start lg:overflow-y-auto lg:pr-2"
    >
      {groups.map((g) => (
        <div key={g.group} className="mb-6">
          <h2 className="label mb-2 text-dim">{g.group}</h2>
          <ul className="grid border-l border-line">
            {g.pages.map((p) => {
              const href = getDocHref(base, p.slug);
              return (
                <DocsSidebarLink
                  key={p.slug}
                  href={href}
                  title={p.title}
                  active={pathname === href}
                />
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
