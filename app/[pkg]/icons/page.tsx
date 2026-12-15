import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal, SplitText } from "@moeinmnia/motion/react";

import { getPackage } from "@/data/packages";
import { compactCatalog } from "@/lib/icon-catalog";
import { PackageTabs } from "@/components/package/PackageTabs";
import { iconStats } from "@/data/packages/icon-stats.generated";
import { IconGallery } from "@/components/icon-demo/IconGallery";

export const dynamicParams = false;
// only the icon package has a gallery
export const generateStaticParams = () => [{ pkg: "icon" }];

interface Props {
  params: Promise<{ pkg: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPackage((await params).pkg);
  if (!p?.gallery) return {};
  return {
    title: `${p.name} icon gallery`,
    description: `All ${iconStats.icons} icons of ${p.name} by name. Copy the raw SVG or download it.`,
    alternates: { canonical: `/${p.slug}/icons` },
  };
}

/** Every icon with its name, to look at, copy as raw SVG or download. No install needed. */
export default async function Icons({ params }: Props) {
  const pkg = getPackage((await params).pkg);
  if (!pkg?.gallery) notFound();

  return (
    <>
      <PackageTabs
        pkg={{
          slug: pkg.slug,
          name: pkg.name,
          status: pkg.status,
          repo: pkg.repo,
          gallery: pkg.gallery,
        }}
      />
      <div className="wrap pb-24 pt-10">
        <Reveal as="p" className="label text-accent">
          Icon gallery · v{iconStats.version}
        </Reveal>
        <SplitText
          as="h1"
          by="words"
          variant="mask"
          step={55}
          className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]"
        >
          All icons, by name.
        </SplitText>
        <Reveal
          as="p"
          delay={150}
          className="mt-4 mb-10 max-w-2xl text-lg text-dim"
        >
          {iconStats.icons} icons. Find one, then copy its raw SVG or download
          the file. No package needed.
        </Reveal>
        <IconGallery catalog={compactCatalog} />
      </div>
    </>
  );
}
