import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, SplitText } from "@moeinmnia/motion/react";
import { notFound } from "next/navigation";

import { DocSections, inline } from "@/components/package/DocRenderer";
import { getDocs } from "@/data/docs";
import { getPackage, packages } from "@/data/packages";

export const dynamicParams = false;
export const generateStaticParams = () =>
  packages.flatMap((p) => getDocs(p.slug).map((d) => ({ pkg: p.slug, slug: d.slug })));

type Props = { params: Promise<{ pkg: string; slug: string }> };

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
      <nav aria-label="Previous and next page" className="mt-6 grid gap-px bg-line sm:grid-cols-2">
        {prev ? (
          <Link href={`/${pkgSlug}/docs/${prev.slug}`} className="bg-ink p-5 transition hover:bg-panel">
            <span className="label text-dim">← Previous</span>
            <span className="mt-1 block text-lg font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span className="hidden bg-ink sm:block" />
        )}
        {next && (
          <Link href={`/${pkgSlug}/docs/${next.slug}`} className="bg-ink p-5 text-right transition hover:bg-panel">
            <span className="label text-dim">Next →</span>
            <span className="mt-1 block text-lg font-semibold">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
