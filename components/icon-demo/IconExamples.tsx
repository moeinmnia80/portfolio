import { Reveal, SplitText } from "@moeinmnia/motion/react";

import { iconStats } from "@/data/packages/icon-stats.generated";
import { compactCatalog } from "@/lib/icon-catalog";

import { IconBrowser } from "./IconBrowser";

/** The examples page of @moeinmnia/icon: the whole set, searchable, in every style. */
export function IconExamples() {
  return (
    <div>
      <Reveal as="p" className="label text-accent">
        Examples
      </Reveal>
      <SplitText as="h1" by="words" variant="mask" step={55} className="h1 mt-3 text-[clamp(2.25rem,5vw,4rem)]">
        Every icon, live.
      </SplitText>
      <Reveal as="p" delay={150} className="mt-4 max-w-2xl text-lg text-dim">
        {iconStats.icons} icon{iconStats.icons === 1 ? "" : "s"}, each in six styles. Search, switch the style, tune the size and
        the stroke, then copy the import, the command that copies the icon into your repo, or the SVG itself.
      </Reveal>
      <section aria-labelledby="browser-h" className="mt-12 border-t border-line py-10">
        <h2 id="browser-h" className="text-3xl font-semibold tracking-tight">
          Icon browser
        </h2>
        <p className="mt-3 mb-6 max-w-3xl text-dim">
          Each style loads on demand, so only the one you look at is downloaded. Icons follow the text color of the
          page, like they do in your app.
        </p>
        <IconBrowser catalog={compactCatalog} />
      </section>
    </div>
  );
}
