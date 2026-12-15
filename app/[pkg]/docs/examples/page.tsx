import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPackage, packages } from "@/data/packages";
import { liveExamples } from "@/components/package/examples/registry";
import { UpcomingExamples } from "@/components/package/examples/UpcomingExamples";

export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ pkg: p.slug }));

interface Props {
  params: Promise<{ pkg: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPackage((await params).pkg);
  return p ? { title: `${p.name} examples`, alternates: { canonical: `/${p.slug}/docs/examples` } } : {};
}

/** Examples of a package, inside its docs. Same layout for every package: live ones or the planned list. */
export default async function Examples({ params }: Props) {
  const pkg = getPackage((await params).pkg);
  if (!pkg) notFound();
  const Live = liveExamples[pkg.slug];
  return Live ? <Live /> : <UpcomingExamples pkg={pkg} />;
}
