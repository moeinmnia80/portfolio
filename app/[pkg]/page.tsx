import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/PageHero";
import { getPackage, packages } from "@/data/packages";
import { PageMarquee } from "@/components/PageMarquee";
import { PackageFacts } from "@/components/package/overview/PackageFacts";
import { PackageStrengths } from "@/components/package/overview/PackageStrengths";
import { PackageCodeSection } from "@/components/package/overview/PackageCodeSection";
import { PackageHeroActions } from "@/components/package/overview/PackageHeroActions";

export const dynamicParams = false;
export const generateStaticParams = () =>
  packages.map((p) => ({ pkg: p.slug }));

interface Props {
  params: Promise<{ pkg: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPackage((await params).pkg);
  return p
    ? {
        title: p.name,
        description: p.summary,
        alternates: { canonical: `/${p.slug}` },
      }
    : {};
}

/**
 * Overview of a package: what it is, how big, why use it, how to install it, how the code reads.
 * Everything else (every option, every example) lives in the docs. Identical for every package;
 * a section appears when the package has the data for it.
 */
export default async function Overview({ params }: Props) {
  const pkg = getPackage((await params).pkg);
  if (!pkg) notFound();

  return (
    <>
      <PageHero
        scene={pkg.scene}
        eyebrow={pkg.hero.eyebrow}
        title={pkg.hero.title}
        text={pkg.hero.text}
      >
        <PackageHeroActions pkg={pkg} />
      </PageHero>
      <PageMarquee items={pkg.marquee} label={`${pkg.name} at a glance`} />
      <PackageFacts pkg={pkg} />
      <PackageStrengths pkg={pkg} />
      {pkg.setup && (
        <PackageCodeSection
          id="install"
          label="Install"
          tinted
          {...pkg.setup}
        />
      )}
      {pkg.syntax && (
        <PackageCodeSection id="syntax" label="Syntax" {...pkg.syntax} />
      )}
    </>
  );
}
