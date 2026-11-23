import { Marquee } from "@moeinmnia/motion/react";

export const effectNames = [
  "reveal", "stagger", "splitText", "hoverRoll", "typeLoop", "imageReveal", "scramble", "typewriter",
  "scrollFill", "drawSvg", "parallax", "tilt", "magnetic", "spotlight", "ripple", "cursor", "marquee",
  "scrollRail", "drag", "spring", "gyroCard3d", "carousel3d", "cube3d", "compareSlider", "collapse",
  "morphTabs", "floatingDock", "scrollVelocity", "scrub", "highlight", "scrollSpy", "countUp",
] as const;

export function Proof() {
  return (
    <section aria-label="Effects in @moeinmnia/motion" className="border-y border-line py-8">
      <Marquee speed={40} gap={48}>
        {effectNames.map((name) => (
          <span key={name} className="label whitespace-nowrap text-dim">
            {name}()
          </span>
        ))}
      </Marquee>
    </section>
  );
}
