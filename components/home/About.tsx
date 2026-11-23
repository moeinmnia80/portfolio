import { Reveal, SplitText, Stagger } from "@moeinmnia/motion/react";

import { about } from "@/data/site";

const facts = [
  ["2 years", "Professional experience in a Science and Technology Park"],
  ["React · TS", "Core stack, clean and DRY"],
  ["Node · SQL/NoSQL", "Backend that fits the frontend"],
] as const;

export function About() {
  return (
    <section
      id="about"
      data-section="About"
      aria-labelledby="about-title"
      className="wrap py-24 md:py-32"
    >
      <p className="label text-accent">About me</p>
      <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <SplitText
          as="h2"
          id="about-title"
          by="words"
          variant="mask"
          step={45}
          className="h2 text-[clamp(2.25rem,5vw,4.75rem)]"
        >
          Complex ideas, seamless experiences.
        </SplitText>
        <div className="space-y-5 text-lg leading-relaxed text-dim text-justify">
          {about.map((text, i) => (
            <Reveal key={i} as="p" delay={i * 90}>
              {text}
            </Reveal>
          ))}
        </div>
      </div>
      <Stagger
        step={90}
        className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-3"
      >
        {facts.map(([big, small]) => (
          <div key={big} className="bg-ink p-6 md:p-8">
            <p className="h2 text-3xl text-accent md:text-4xl">{big}</p>
            <p className="mt-3 text-sm text-dim">{small}</p>
          </div>
        ))}
      </Stagger>
    </section>
  );
}
