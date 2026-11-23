import { Stagger } from "@moeinmnia/motion/react";

import type { Pkg } from "@/data/packages";
import { formatCount, getDownloads } from "@/lib/npm";

/** Four numbers about the package (size, dependencies, license...) plus the npm downloads once they exist. */
export async function PackageFacts({ pkg }: { pkg: Pkg }) {
  const downloads = await getDownloads(pkg.npm);
  const facts = [
    ...(pkg.version
      ? [{ value: `v ${pkg.version}`, label: "latest version" }]
      : []),
    ...pkg.facts,
    ...(downloads
      ? [
          {
            value: formatCount(downloads.month),
            label: "npm downloads / month",
          },
        ]
      : []),
  ];

  return (
    <section aria-label={`${pkg.name} facts`} className="border-y border-line">
      <Stagger
        step={80}
        className="wrap grid grid-cols-2 gap-px lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
      >
        {facts.map(({ value, label }) => (
          <div key={label} className="py-8 pr-4">
            <p className="h2 text-2xl text-accent md:text-3xl">{value}</p>
            <p className="mt-2 max-w-[18rem] text-sm text-dim">{label}</p>
          </div>
        ))}
      </Stagger>
    </section>
  );
}
