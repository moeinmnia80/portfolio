import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MotionExamples } from "@/components/motion/MotionExamples";
import { UiExamples } from "@/components/ui-demo/UiExamples";
import { UpcomingExamples } from "@/components/package/examples/UpcomingExamples";
import { getPackage, packages } from "@/data/packages";

export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ pkg: p.slug }));

type Props = { params: Promise<{ pkg: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPackage((await params).pkg);
  return p ? { title: `${p.name} examples`, alternates: { canonical: `/${p.slug}/docs/examples` } } : {};
}

/** Examples of a package, inside its docs. Same layout for every package: live ones or the planned list. */
export default async function Examples({ params }: Props) {
  const pkg = getPackage((await params).pkg);
  if (!pkg) notFound();
  if (pkg.slug === "motion") return <MotionExamples />;
  if (pkg.slug === "ui") return <UiExamples />;
  return <UpcomingExamples pkg={pkg} />;
}
