import { Reveal, Spotlight, Stagger } from "@moeinmnia/motion/react";

import type { Pkg } from "@/data/packages";
import { StrengthCard } from "./StrengthCard";

/** Why use it: the package's strengths, as cards. */
interface Props {
  pkg: Pkg;
}

export function PackageStrengths({ pkg }: Props) {
  return (
    <section id="strengths" data-section="Strengths" aria-labelledby="strengths-title" className="wrap py-20 md:py-28">
      <p className="label text-accent">Why this package</p>
      <Reveal as="h2" id="strengths-title" className="h2 mt-4 text-[clamp(2rem,4vw,3.5rem)]">
        Strengths.
      </Reveal>
      <Spotlight selector=".strength" className="mt-10">
        <Stagger step={70} className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {pkg.strengths.map(([title, text], i) => (
            <StrengthCard key={title} index={i} title={title} text={text} />
          ))}
        </Stagger>
      </Spotlight>
    </section>
  );
}
