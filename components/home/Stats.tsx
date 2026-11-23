import { CountUp } from "@moeinmnia/motion/react";

import { effectNames } from "./Proof";

const stats = [
  [effectNames.length, "Effects"],
  [12, "Reveal variants"],
  [0, "Dependencies"],
  [1, "Shared observer"],
] as const;

export function Stats() {
  return (
    <section aria-label="Package numbers" className="wrap pb-24 md:pb-32">
      <div className="bg-accent-2 p-6 text-on-accent-2 md:p-14">
        <div className="grid grid-cols-2 border-t border-current/30 md:grid-cols-4">
          {stats.map(([n, label]) => (
            <div key={label} className="border-b border-r border-current/30 p-5 md:p-6">
              <CountUp to={n} className="h2 block text-5xl md:text-8xl" />
              <p className="mt-3">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
