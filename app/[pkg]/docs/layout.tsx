import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { getDocs } from "@/data/docs";
import { examplesOf, getPackage } from "@/data/packages";
import { PackageTabs } from "@/components/package/PackageTabs";
import { DocsSidebar, type SidebarGroup } from "@/components/package/DocsSidebar";

export default async function DocsLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ pkg: string }>;
}) {
  const slug = (await params).pkg;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const groups: SidebarGroup[] = [{ group: "Start", pages: [{ slug: "", title: "Contents" }] }];
  for (const d of getDocs(slug)) {
    let g = groups.find((x) => x.group === d.group);
    if (!g) groups.push((g = { group: d.group, pages: [] }));
    g.pages.push({ slug: d.slug, title: d.title });
  }

  groups.push({ group: "Examples", pages: [{ slug: "examples", title: examplesOf(pkg).nav }] });

  return (
    <>
      {/* package name, status and Overview / Docs / GitHub: only inside the docs, never on the overview page */}
      <PackageTabs pkg={{ slug: pkg.slug, name: pkg.name, status: pkg.status, repo: pkg.repo, gallery: pkg.gallery }} />
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-10 pb-24 pt-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14">
        <DocsSidebar base={`/${slug}/docs`} groups={groups} />
        <div className="min-w-0">{children}</div>
      </div>
    </>
  );
}
