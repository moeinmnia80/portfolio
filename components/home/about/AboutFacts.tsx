import { CountUp, Stagger } from "@moeinmnia/motion/react";

import type { AboutFact } from "@/constants/about";

interface AboutFactsProps {
  facts: readonly AboutFact[];
  className?: string;
}

/** The first fact is filled with the second accent so the eye lands on the numbers. */
export function AboutFacts({ facts, className = "" }: AboutFactsProps) {
  return (
    <Stagger
      as="ul"
      step={90}
      variant="up"
      aria-label="Quick facts"
      className={`grid gap-4 sm:grid-cols-2 ${className}`}
    >
      {facts.map((fact, i) => (
        <li
          key={fact.id}
          className={`flex flex-col justify-between gap-6 p-6 md:p-7 ${
            i === 0
              ? "bg-accent-2 text-on-accent-2"
              : "border border-line bg-panel"
          }`}
        >
          <p className="h2 flex items-baseline gap-2 text-3xl md:text-4xl">
            {fact.kind === "count" ? (
              <>
                <CountUp to={fact.to} />
                <span className="text-lg tracking-normal">{fact.unit}</span>
              </>
            ) : (
              <span className={i === 0 ? "" : "text-accent"}>{fact.big}</span>
            )}
          </p>
          <p className={`text-sm ${i === 0 ? "" : "text-dim"}`}>{fact.text}</p>
        </li>
      ))}
    </Stagger>
  );
}
