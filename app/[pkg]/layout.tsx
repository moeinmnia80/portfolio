import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { Shell } from "@/components/Shell";
import { getPackage, packages } from "@/data/packages";

export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ pkg: p.slug }));

export default async function PackageLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ pkg: string }>;
}) {
  const pkg = getPackage((await params).pkg);
  if (!pkg) notFound();
  return (
    <Shell palette={pkg.palette}>
      {children}
    </Shell>
  );
}
