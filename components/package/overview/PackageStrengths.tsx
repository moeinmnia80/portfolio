import { Reveal, Spotlight, Stagger } from "@moeinmnia/motion/react";

import type { Pkg } from "@/data/packages";

/** Why use it: the package's strengths, as cards. */
export function PackageStrengths({ pkg }: { pkg: Pkg }) {
  return (
    <section id="strengths" data-section="Strengths" aria-labelledby="strengths-title" className="wrap py-20 md:py-28">
      <p className="label text-accent">Why this package</p>
      <Reveal as="h2" id="strengths-title" className="h2 mt-4 text-[clamp(2rem,4vw,3.5rem)]">
        Strengths.
      </Reveal>
      <Spotlight selector=".strength" className="mt-10">
        <Stagger step={70} className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {pkg.strengths.map(([title, text], i) => (
            <article key={title} className="strength bg-ink p-6 md:p-7">
              <span className="label text-accent">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm text-dim">{text}</p>
            </article>
          ))}
        </Stagger>
      </Spotlight>
    </section>
  );
}
