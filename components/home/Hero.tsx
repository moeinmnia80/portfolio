import {
  HoverRoll,
  Magnetic,
  Reveal,
  SplitText,
  TypeLoop,
} from "@moeinmnia/motion/react";

import { site } from "@/data/site";
import { HeroCanvas } from "@/components/HeroCanvas";

export function Hero() {
  return (
    <section
      id="top"
      data-section="Intro"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-end overflow-hidden pb-14 pt-28 md:pb-16 md:pt-32"
    >
      <HeroCanvas />
      <div className="wrap relative">
        <div className="max-w-4xl">
          <Reveal as="p" className="label text-accent">
            {site.role}
          </Reveal>
          <SplitText
            as="h1"
            id="hero-title"
            by="words"
            variant="mask"
            step={70}
            className="h1 mt-4 text-[clamp(2.75rem,7vw,6.5rem)]"
          >
            Interfaces that feel alive.
          </SplitText>
          <Reveal as="p" delay={300} className="mt-6 max-w-lg text-lg text-dim">
            I am Moein, a fullstack developer. I{" "}
            <TypeLoop
              className="text-paper"
              words={[
                "design interfaces.",
                "build APIs.",
                "ship AI agents.",
                "publish tiny packages.",
              ]}
              speed={60}
              pause={1600}
              delay={900}
            />
          </Reveal>
          <Reveal delay={420} className="mt-6">
            <p className="label text-paper/90">
              {site.stackLine.replace(/\s{2,}/g, " ")}
            </p>
            <ul
              className="label mt-3 flex flex-wrap gap-x-4 gap-y-2 text-dim"
              aria-label="AI engineering focus"
            >
              {site.aiLine.map((item) => (
                <li key={item} className="flex items-center gap-4">
                  {item}
                  <span aria-hidden="true" className="text-accent last:hidden">
                    ·
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            delay={520}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a href="#work" className="btn-accent label">
                <HoverRoll parent="a" step={12}>
                  See my work →
                </HoverRoll>
              </a>
            </Magnetic>
            <a
              href="#contact"
              className="label border border-line px-6 py-4 transition hover:bg-paper hover:text-ink"
            >
              <HoverRoll parent="a" step={12} to="Say hello">
                Contact me
              </HoverRoll>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
