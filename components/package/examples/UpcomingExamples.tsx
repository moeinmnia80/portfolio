import { Reveal, SplitText } from "@moeinmnia/motion/react";

import type { Pkg } from "@/data/packages";

/** Examples of a package that has no live ones yet: the list of what will be shown. */
export function UpcomingExamples({ pkg }: { pkg: Pkg }) {
  return (
    <div>
      <Reveal as="p" className="label text-accent">
        Examples
      </Reveal>
      <SplitText as="h1" by="words" variant="mask" step={55} className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]">
        Coming with the code.
      </SplitText>
      <Reveal as="p" delay={150} className="mt-4 max-w-2xl text-lg text-dim">
        {pkg.name} has no live examples yet. These are the ones that will live here, each one running and with its
        code.
      </Reveal>
      <ul className="mt-10 grid gap-px bg-line sm:grid-cols-2">
        {(pkg.upcomingExamples ?? []).map((t, i) => (
          <li key={t} className="flex items-center gap-5 bg-ink p-6">
            <span className="h2 text-3xl text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-lg">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
