import { Reveal, SplitText } from "@moeinmnia/motion/react";
import Link from "next/link";

import { uiComponentDocs } from "@/data/docs/ui-components";

import { SkinShowcase } from "./SkinShowcase";

const order = ["Actions", "Forms", "Overlays", "Layout", "Navigation", "Feedback"];

/** Live examples of @moeinmnia/ui: the skins side by side, then every component with its own page of running examples. */
export function UiExamples() {
  return (
    <div>
      <Reveal as="p" className="label text-accent">
        Examples
      </Reveal>
      <SplitText as="h1" by="words" variant="mask" step={55} className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]">
        Everything, running.
      </SplitText>
      <Reveal as="p" delay={150} className="mt-4 max-w-2xl text-lg text-dim">
        Every component has its own page with live examples and the code beside them. Switch the skin, theme, direction
        and shape on any example and it applies to all of them.
      </Reveal>

      <section aria-labelledby="skins-h" className="mt-12 border-t border-line py-10">
        <h2 id="skins-h" className="text-3xl font-semibold tracking-tight">
          Skins side by side
        </h2>
        <p className="mt-3 max-w-3xl text-dim">
          The same markup in six looks. Nothing changes but one attribute on a wrapper.
        </p>
        <div className="mt-6 border border-line">
          <SkinShowcase />
        </div>
      </section>

      {order.map((group) => (
        <section key={group} aria-labelledby={`${group}-h`} className="border-t border-line py-10">
          <h2 id={`${group}-h`} className="text-3xl font-semibold tracking-tight">
            {group}
          </h2>
          <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {uiComponentDocs
              .filter((d) => d.group === group)
              .map((d) => (
                <li key={d.slug} className="bg-ink">
                  <Link href={`/ui/docs/${d.slug}`} className="block h-full p-5 transition hover:bg-panel">
                    <span className="block text-lg font-semibold">{d.title}</span>
                    <span className="mt-1 block text-sm text-dim">{d.lead}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
