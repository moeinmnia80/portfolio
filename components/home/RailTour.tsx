import Link from "next/link";
import { Rail, Reveal } from "@moeinmnia/motion/react";

const cards = [
  ["SplitText", "Eight entrance variants and four orders, accessible by default."],
  ["HoverRoll", "Letters roll over with a growing delay: the same word or another one."],
  ["ImageReveal", "Slices arrive from alternating sides, then the image scales up."],
  ["Cursor", "Dot, blend, ring, dual and label cursors, themed with CSS variables."],
  ["TypeLoop", "A rotating typewriter that sleeps when it is off-screen."],
  ["Rail", "This section. Pinned, CSS-driven, no scroll listener."],
] as const;

export function RailTour() {
  const overlay = (
    <div className="wrap absolute inset-x-0 bottom-10">
      <div className="h-px bg-line">
        <div className="h-px origin-left bg-accent" style={{ transform: "scaleX(var(--progress, 0))" }} />
      </div>
      <span className="rail-pct label mt-3 block text-dim" />
    </div>
  );
  return (
    <section id="rail" aria-labelledby="rail-title" className="border-t border-line bg-panel">
      <div className="wrap pb-12 pt-24">
        <Reveal as="h2" id="rail-title" className="h2 text-[clamp(2.25rem,5vw,4.5rem)]">
          Everything here runs on my own package.
        </Reveal>
        <Link href="/motion" className="label mt-6 inline-block text-accent underline-offset-4 hover:underline">
          Open the live playground →
        </Link>
      </div>
      <Rail overlay={overlay}>
        {cards.map(([name, line], i) => (
          <article
            key={name}
            className="flex h-[58vh] w-[min(78vw,380px)] shrink-0 flex-col justify-between border border-line bg-ink p-6"
          >
            <span className="label text-accent">0{i + 1}</span>
            <div>
              <h3 className="text-3xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-2 text-dim">{line}</p>
            </div>
          </article>
        ))}
      </Rail>
    </section>
  );
}
