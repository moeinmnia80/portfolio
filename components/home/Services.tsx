import { Reveal, SplitText, Spotlight, Stagger } from "@moeinmnia/motion/react";

import { services } from "@/data/site";

export function Services() {
  return (
    <section id="services" data-section="Services" aria-labelledby="services-title" className="border-t border-line bg-panel">
      <div className="wrap py-24 md:py-32">
        <p className="label text-accent">Services</p>
        <SplitText
          as="h2"
          id="services-title"
          by="words"
          variant="mask"
          step={45}
          className="h2 mt-6 text-[clamp(2.25rem,5vw,4.5rem)]"
        >
          What I can build with you.
        </SplitText>
        <Reveal as="p" className="mt-6 max-w-xl text-lg text-dim">
          From the first pixel to the production API, with performance and accessibility treated as features.
        </Reveal>
        <Spotlight selector=".service" className="mt-14">
          <Stagger step={80} className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <article key={s.title} className="service flex min-h-72 flex-col justify-between bg-ink p-7 md:p-8">
                <div>
                  <span className="label text-accent">0{i + 1}</span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 text-dim">{s.text}</p>
                </div>
                <ul className="label mt-8 flex flex-wrap gap-2 text-paper/80" aria-label={`${s.title} tools`}>
                  {s.tags.map((t) => (
                    <li key={t} className="border border-line px-2.5 py-1.5">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Stagger>
        </Spotlight>
      </div>
    </section>
  );
}
