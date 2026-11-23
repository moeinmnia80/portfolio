"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MorphTabs } from "@moeinmnia/motion/react";

import type { Pkg } from "@/data/packages";

const tone: Record<Pkg["status"], string> = {
  Released: "text-accent-2 border-accent-2/40",
  "In development": "text-accent border-accent/40",
  Planned: "text-dim border-line",
};

/** Overview / Docs of one package (examples live inside the docs). The active tab is a sliding block (MorphTabs). */
export function PackageTabs({ pkg }: { pkg: Pick<Pkg, "slug" | "name" | "status" | "repo"> }) {
  const pathname = usePathname();
  const tabs = [
    ["Overview", `/${pkg.slug}`],
    ["Docs", `/${pkg.slug}/docs`],
  ] as const;
  const isActive = (href: string) => (href === `/${pkg.slug}` ? pathname === href : pathname.startsWith(href));

  return (
    <div className="wrap mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
      <div className="flex items-center gap-3">
        <span className="font-mono text-lg">{pkg.name}</span>
        <span className={`label border px-2 py-1 text-[10px] ${tone[pkg.status]}`}>{pkg.status}</span>
      </div>
      <div className="flex items-center gap-2">
        <MorphTabs
          activeSelector='[aria-current="page"]'
          indicatorClassName="!h-full !bg-accent"
          className="label flex items-center border border-line"
          role="presentation"
        >
          <nav aria-label={`${pkg.name} sections`} className="relative z-10 flex">
            {tabs.map(([name, href]) => {
              const on = isActive(href);
              return (
                <Link
                  key={name}
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className={`px-5 py-3 transition-colors duration-300 ${on ? "text-on-accent" : "text-dim hover:text-paper"}`}
                >
                  {name}
                </Link>
              );
            })}
          </nav>
        </MorphTabs>
        <a href={pkg.repo} target="_blank" rel="noopener noreferrer" className="label px-3 py-3 text-dim transition hover:text-paper">
          GitHub ↗
        </a>
      </div>
    </div>
  );
}
