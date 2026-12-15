import { HoverRoll, Reveal, SplitText, Spotlight, Stagger } from "@moeinmnia/motion/react";

import { contacts } from "@/data/site";
import { CopyChip } from "@/components/CopyChip";

export function Contact() {
  return (
    <section id="contact" data-section="Contact" aria-labelledby="contact-title" className="border-t border-line bg-panel">
      <div className="wrap py-24 md:py-32">
        <p className="label text-accent">Contact</p>
        <SplitText
          as="h2"
          id="contact-title"
          by="words"
          variant="mask"
          step={60}
          className="h2 mt-6 text-[clamp(2.75rem,8vw,7rem)]"
        >
          Let’s build something creative.
        </SplitText>
        <Reveal as="p" className="mt-6 max-w-xl text-lg text-dim">
          Have a project, a question or an idea for a package? Write to me on whichever channel you like.
        </Reveal>

        <Spotlight selector=".contact" className="mt-14">
          <Stagger as="ul" step={70} className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((c) => (
              <li key={c.id} className="contact group relative bg-ink">
                <a
                  href={c.href}
                  rel={c.href.startsWith("http") ? "noopener" : undefined}
                  className="flex min-h-36 flex-col justify-between p-6 md:p-7"
                >
                  <span className="label text-dim">
                    <HoverRoll parent="a" step={12}>
                      {c.label}
                    </HoverRoll>
                  </span>
                  <span className="text-[clamp(1.05rem,1.6vw,1.4rem)] font-semibold tracking-tight [overflow-wrap:anywhere]">{c.value}</span>
                  <span aria-hidden="true" className="absolute bottom-6 right-6 text-accent transition group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
                {"copy" in c && c.copy && <CopyChip text={c.copy} label={c.label} className="absolute right-4 top-4" />}
              </li>
            ))}
          </Stagger>
        </Spotlight>
      </div>
    </section>
  );
}
