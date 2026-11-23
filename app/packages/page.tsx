import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, SplitText, Spotlight, Stagger } from "@moeinmnia/motion/react";

import { PageMarquee } from "@/components/PageMarquee";
import { Shell } from "@/components/Shell";
import { packages, statusOrder } from "@/data/packages";

export const metadata: Metadata = {
  title: "Packages",
  description: "Every package I build: released, in development and planned. Each has its own page with docs and live examples.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <Shell palette="zar">
      <section id="intro" data-section="Intro" aria-labelledby="pk-title" className="wrap pb-16 pt-16 md:pb-24">
        <p className="label text-accent">Packages</p>
        <SplitText as="h1" id="pk-title" by="words" variant="mask" step={60} className="h1 mt-4 max-w-4xl text-[clamp(2.5rem,7vw,6rem)]">
          Small tools, built to last.
        </SplitText>
        <Reveal as="p" delay={250} className="mt-6 max-w-xl text-lg text-dim">
          Everything I publish, with its status. Each package has its own page with docs and live examples.
        </Reveal>
      </section>
      <PageMarquee items={packages.map((p) => p.name)} label="Package names" speed={30} />

      {statusOrder.map((status) => {
        const list = packages.filter((p) => p.status === status);
        if (!list.length) return null;
        return (
          <section key={status} id={status.toLowerCase().replace(/\s/g, "-")} data-section={status} aria-label={status} className="wrap py-14 md:py-20">
            <h2 className="label text-dim">{status}</h2>
            <Spotlight selector=".pkg" className="mt-6">
              <Stagger step={80} className="grid gap-px bg-line md:grid-cols-2">
                {list.map((p) => (
                  <article
                    key={p.slug}
                    data-palette={p.palette}
                    className="pkg group relative bg-ink p-7 transition-colors hover:bg-panel md:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <span className="label text-dim">{p.tag}</span>
                      <span aria-hidden="true" className="flex gap-1.5">
                        <i className="block size-3 bg-accent" />
                        <i className="block size-3 bg-accent-2" />
                      </span>
                    </div>
                    <h3 className="mt-6 font-mono text-2xl">
                      <Link href={`/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="mt-3 max-w-md text-dim">{p.summary}</p>
                    <span aria-hidden="true" className="label mt-7 block text-accent transition group-hover:translate-x-1">
                      Open →
                    </span>
                  </article>
                ))}
              </Stagger>
            </Spotlight>
          </section>
        );
      })}
    </Shell>
  );
}
