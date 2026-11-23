import Link from "next/link";
import { Reveal, Spotlight, Stagger } from "@moeinmnia/motion/react";

import { packages, type Pkg } from "@/data/packages";

const tone: Record<Pkg["status"], string> = {
  Released: "text-accent-2",
  "In development": "text-accent",
  Planned: "text-dim",
};

export function Packages() {
  return (
    <section id="packages" data-section="Packages" aria-labelledby="packages-title" className="wrap py-24 md:py-32">
      <p className="label text-accent">Packages</p>
      <Reveal as="h2" id="packages-title" className="h2 mt-6 text-[clamp(2.25rem,5vw,4.5rem)]">
        All my packages. One place.
      </Reveal>
      <Spotlight selector=".pkg" className="mt-14">
        <Stagger step={80} className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
          {packages.map((p) => (
            <article
              key={p.slug}
              className="pkg group relative flex min-h-72 flex-col justify-between bg-ink p-7 transition-colors hover:bg-panel md:p-8"
            >
              <div className="label flex items-center justify-between text-dim">
                <span>{p.tag}</span>
                <span className={tone[p.status]}>{p.status}</span>
              </div>
              <div>
                {/* each package previews its own route palette: data-palette scopes the variables */}
                <span data-palette={p.palette} className="mb-5 flex gap-1.5" aria-hidden="true">
                  <i className="block size-3 bg-ink ring-1 ring-paper/30" />
                  <i className="block size-3 bg-accent" />
                  <i className="block size-3 bg-accent-2" />
                </span>
                <h3 className="font-mono text-xl">
                  <Link href={`/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">
                    {p.name}
                  </Link>
                </h3>
                <p className="mt-3 text-dim">{p.summary}</p>
                <span aria-hidden="true" className="label mt-6 block text-accent transition group-hover:translate-x-1">
                  Open →
                </span>
              </div>
            </article>
          ))}
        </Stagger>
      </Spotlight>
    </section>
  );
}
