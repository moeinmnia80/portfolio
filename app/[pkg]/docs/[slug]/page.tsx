import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal, SplitText } from "@moeinmnia/motion/react";

import { getDocs } from "@/data/docs";
import { getPackage, packages } from "@/data/packages";
import { DocPager } from "@/components/package/DocPager";
import { DocSections, inline } from "@/components/package/DocRenderer";

export const dynamicParams = false;
export const generateStaticParams = () =>
  packages.flatMap((p) => getDocs(p.slug).map((d) => ({ pkg: p.slug, slug: d.slug })));

interface Props {
  params: Promise<{ pkg: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pkg, slug } = await params;
  const doc = getDocs(pkg).find((d) => d.slug === slug);
  return doc
    ? { title: `${doc.title} · ${pkg} docs`, description: doc.lead, alternates: { canonical: `/${pkg}/docs/${slug}` } }
    : {};
}

export default async function DocPage({ params }: Props) {
  const { pkg: pkgSlug, slug } = await params;
  const pkg = getPackage(pkgSlug);
  const pages = getDocs(pkgSlug);
  const i = pages.findIndex((d) => d.slug === slug);
  if (!pkg || i < 0) notFound();
  const doc = pages[i]!;
  const prev = pages[i - 1];
  const next = pages[i + 1];

  return (
    <article>
      <Reveal as="p" className="label text-accent">
        {doc.group}
      </Reveal>
      <SplitText as="h1" by="words" variant="mask" step={55} className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]">
        {doc.title}
      </SplitText>
      <Reveal as="p" delay={200} className="mt-4 max-w-2xl text-lg text-dim">
        {inline(doc.lead)}
      </Reveal>
      <div className="mt-8">
        <DocSections sections={doc.sections} />
      </div>
      <DocPager base={`/${pkgSlug}/docs`} prev={prev} next={next} />
    </article>
  );
}
