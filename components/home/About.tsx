import { SplitText } from "@moeinmnia/motion/react";

import { about, site } from "@/data/site";
import { AboutFacts } from "./about/AboutFacts";
import { AboutFocus } from "./about/AboutFocus";
import { AboutStory } from "./about/AboutStory";
import { AboutPortrait } from "./about/AboutPortrait";
import { ABOUT_FACTS, ABOUT_FOCUS_LABEL } from "@/constants/about";

export function About() {
  return (
    <section
      id="about"
      data-section="About"
      aria-labelledby="about-title"
      className="wrap py-24 md:py-32"
    >
      <p className="label text-accent">About me</p>
      <SplitText
        as="h2"
        id="about-title"
        by="words"
        variant="mask"
        step={45}
        className="h2 mt-6 max-w-4xl text-[clamp(2.25rem,5vw,4.75rem)]"
      >
        Complex ideas, seamless experiences.
      </SplitText>

      <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12">
        <AboutPortrait className="lg:col-span-5 lg:row-span-3" />
        <AboutStory paragraphs={about} className="lg:col-span-7" />
        <AboutFacts facts={ABOUT_FACTS} className="lg:col-span-7" />
        <AboutFocus
          label={ABOUT_FOCUS_LABEL}
          items={site.aiLine}
          className="lg:col-span-7"
        />
      </div>
    </section>
  );
}
