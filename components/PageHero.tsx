import { HoverRoll, Reveal, SplitText } from "@moeinmnia/motion/react";
import type { ReactNode } from "react";

import { ThreeStage, type SceneName } from "@/components/three/ThreeStage";

/** the sphere reads best to the right of the text; the wave, the sea and the warp field use the full width */
const stageClass: Record<SceneName, string> = {
  sphere: "lg:left-[36%]",
  wave: "",
  warp: "",
  sea: "",
  grain: "",
  silk: "",
  terrain: "",
  ripple: "",
  mesh: "",
};

/** Hero of a package route: three.js stage behind, title, copy, actions. */
export function PageHero({
  eyebrow,
  title,
  text,
  scene,
  children,
}: {
  eyebrow: string;
  title: string;
  text: string;
  scene: SceneName;
  children?: ReactNode;
}) {
  return (
    <section
      id="intro"
      data-section="Intro"
      aria-labelledby="page-title"
      className="relative flex min-h-[60svh] items-end overflow-hidden pb-14 pt-16 md:pb-16"
    >
      <ThreeStage
        scene={scene}
        className={`opacity-80 sm:opacity-100 ${stageClass[scene]}`}
      />
      <div className="wrap relative">
        <Reveal as="p" className="label text-accent">
          {eyebrow}
        </Reveal>
        <SplitText
          as="h1"
          id="page-title"
          by="words"
          variant="mask"
          step={70}
          className="h1 mt-4 max-w-4xl text-[clamp(2.5rem,7vw,6rem)]"
        >
          {title}
        </SplitText>
        <Reveal as="p" delay={300} className="mt-6 max-w-xl text-lg text-dim">
          {text}
        </Reveal>
        <Reveal delay={450} className="mt-8 flex flex-wrap items-center gap-4">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export const HeroLink = ({
  href,
  children,
  solid = false,
  external = false,
}: {
  href: string;
  children: string;
  solid?: boolean;
  /** opens another site (the package repo) in a new tab */
  external?: boolean;
}) => (
  <a
    href={href}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    className={`label px-6 py-4 transition ${
      solid
        ? "btn-accent"
        : "border border-line hover:bg-accent hover:text-on-accent"
    }`}
  >
    <HoverRoll parent="a" step={12}>
      {children}
    </HoverRoll>
  </a>
);
