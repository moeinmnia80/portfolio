import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal, SplitText, Spotlight, Stagger } from "@moeinmnia/motion/react";

import { DocCard } from "@/components/package/docs/DocCard";
import { getDocs } from "@/data/docs";
import { getPackage, packages } from "@/data/packages";

export const dynamicParams = false;
export const generateStaticParams = () => packages.map((p) => ({ pkg: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ pkg: string }> }): Promise<Metadata> {
  const p = getPackage((await params).pkg);
  return { title: p ? `${p.name} docs` : "Docs", alternates: { canonical: p ? `/${p.slug}/docs` : undefined } };
}

/** Table of contents of the docs. What the package is and why use it belongs to the overview page, not here. */
export default async function DocsIndex({ params }: { params: Promise<{ pkg: string }> }) {
  const slug = (await params).pkg;
  const pkg = getPackage(slug);
  if (!pkg) notFound();
  const pages = getDocs(slug);

  return (
    <div>
      <Reveal as="p" className="label text-accent">
        Documentation
      </Reveal>
      <SplitText as="h1" by="words" variant="mask" step={55} className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]">
        Contents
      </SplitText>
      <Reveal as="p" delay={150} className="mt-4 max-w-2xl text-lg text-dim">
        Every option and every example of {pkg.name}, page by page.
      </Reveal>
      {pkg.status !== "Released" && (
        <Reveal as="p" delay={250} className="mt-6 max-w-2xl border-l-2 border-accent bg-panel px-4 py-3 text-sm">
          This package is <strong>{pkg.status.toLowerCase()}</strong>. The docs describe what exists and what is planned;
          they grow with the code.
        </Reveal>
      )}

      <Spotlight selector=".doc-card" className="mt-12">
        <Stagger as="ul" step={60} className="grid gap-px bg-line sm:grid-cols-2">
          {pages.map((d, i) => (
            <DocCard key={d.slug} href={`/${slug}/docs/${d.slug}`} index={i} kind={d.group} title={d.title} text={d.lead} />
          ))}
          <DocCard
            href={`/${slug}/docs/examples`}
            index={pages.length}
            kind="Examples"
            title={slug === "motion" || slug === "ui" ? "Live examples" : "Examples"}
            text={slug === "motion" ? "Every effect running, with its code next to it." : slug === "ui" ? "The skins side by side, and every component running." : "What the examples will cover."}
            cta="Open →"
          />
        </Stagger>
      </Spotlight>
    </div>
  );
}
